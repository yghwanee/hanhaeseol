import { createCanvas, loadImage, GlobalFonts, type SKRSContext2D, type Image } from "@napi-rs/canvas";
import fs from "fs";
import path from "path";
import type { Schedule, ScheduleData, Sport } from "@/types/schedule";
import { getTeamLogo } from "@/data/team-logos";
import { flagUrl } from "@/lib/country-flags";

async function loadFromUrl(url: string): Promise<Image | null> {
  try {
    if (url.startsWith("http")) {
      const res = await fetch(url);
      if (!res.ok) return null;
      const buf = Buffer.from(await res.arrayBuffer());
      return await loadImage(buf);
    }
    const localPath = path.resolve("public", url.replace(/^\//, ""));
    return await loadImage(localPath);
  } catch {
    return null;
  }
}

/**
 * 국기는 가로형(보통 4:3)이라 호출부의 정사각 draw에 그대로 넣으면 가로로 찌그러진다.
 * 정사각 캔버스 중앙에 비율 유지로 레터박스해서 반환 → 모든 카드의 정사각 슬롯에서 정상 표시.
 */
async function squarePad(img: Image): Promise<Image> {
  const side = Math.max(img.width, img.height);
  const canvas = createCanvas(side, side);
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, (side - img.width) / 2, (side - img.height) / 2, img.width, img.height);
  return await loadImage(canvas.toBuffer("image/png"));
}

export async function fetchTeamLogoImage(name: string): Promise<Image | null> {
  const url = getTeamLogo(name);
  if (url) {
    const img = await loadFromUrl(url);
    if (img) return img;
  }
  // 월드컵 국가대표팀은 team-logos.ts에 매핑이 없다 → 국기로 대체(클럽·KBO는 미스되어 영향 없음).
  // 카드는 국기를 220~324px 로 그린다. 기본 160px 을 올리면 흐려진다.
  const flag = flagUrl(name, 640);
  if (flag) {
    const img = await loadFromUrl(flag);
    if (img) return await squarePad(img);
  }
  return null;
}

export const LAYOUT = {
  startX: 85,
  startY: 540,
  blockHeight: 130,
  lineGap: 50,
  lineFontSize: 36,
  highlightColor: "#8fff3d",
  textColor: "#ffffff",
  matchesPerCard: 5,
};

export const MAIN_CARD_SIZE = { width: 1080, height: 1350 };

// hero 매치 선정 로직은 src/lib/hero-pick.ts로 분리 (RSC에서 canvas/fs 의존 없이 import 가능하도록).
// 본문에서도 사용하므로 import + 외부 호환 위한 re-export 둘 다 필요.
import { findKoreanPlayerOnMatch, pickHeroMatch, pickHeroMatchesTop, eventWord } from "./hero-pick";
export { findKoreanPlayerOnMatch, pickHeroMatch, pickHeroMatchesTop };

export const SPORT_META: Record<Sport, { emoji: string; template: string; filePrefix: string }> = {
  축구: { emoji: "⚽", template: "soccer-base.png", filePrefix: "soccer" },
  야구: { emoji: "⚾", template: "baseball-base.png", filePrefix: "baseball" },
  농구: { emoji: "🏀", template: "basketball-base.png", filePrefix: "basketball" },
  배구: { emoji: "🏐", template: "volleyball-base.png", filePrefix: "volleyball" },
};

export const SPORT_ARG_MAP: Record<string, Sport> = {
  soccer: "축구",
  baseball: "야구",
  basketball: "농구",
  volleyball: "배구",
};

export const SPORTS_ORDER: Sport[] = ["축구", "야구", "농구", "배구"];

export function registerFonts() {
  GlobalFonts.registerFromPath(path.resolve("templates/fonts/Anton-Regular.ttf"), "Anton");
  GlobalFonts.registerFromPath(path.resolve("templates/fonts/Pretendard-Bold.otf"), "Pretendard");
  GlobalFonts.registerFromPath(path.resolve("templates/fonts/Pretendard-Medium.otf"), "Pretendard");
  GlobalFonts.registerFromPath(path.resolve("templates/fonts/Pretendard-Regular.otf"), "Pretendard");
}

/** KST 로 환산한 현재 시각(또는 주입된 시각). */
export function kstNow(now: Date = new Date()): Date {
  return new Date(now.toLocaleString("en-US", { timeZone: "Asia/Seoul" }));
}

/**
 * 저녁 게시 사이클의 시작 시각(KST). 저녁 cron 은 KST 16:18 이라 여유가 크다.
 *
 * 🔴 이 값보다 이른 시각에 도는 저녁 실행은 "오늘 저녁분"이 아니라
 * **전날 저녁분이 자정을 넘겨 밀린 것**으로 본다. 아래 anchor 보정의 기준.
 */
export const EVENING_CYCLE_START_HOUR = 12;

/**
 * 게시할 컨텐츠의 대상 날짜를 KST 기준으로 반환.
 *
 * offsetDays:
 *  - 1 (기본) → 내일 — 저녁 게시 시 "내일 새벽/낮 경기" 미리보기
 *  - 0        → 당일 — 오전 게시 시 "오늘 저녁/밤 경기" 안내
 *
 * 인자 안 주면 env `KST_OFFSET_DAYS`를 읽음 (워크플로우별 분기). 둘 다 없으면 1(내일).
 *
 * 🔴 사이클 보정 (2026-08-28) — 대상 날짜는 "실행 시각"이 아니라
 * **그 실행이 속한 게시 사이클**로 정한다.
 *
 * 2026-08-27 저녁 워크플로가 GH Actions cron 지연으로 **11시간** 밀려
 * UTC 18:18(= KST 8/28 03:18)에 발화했다. 종전 코드는 실행 시각 그대로
 * `KST 오늘(8/28) + 1` 을 잡아 **8/29 경기**를 5채널 전부에 올렸다
 * (로그의 `main-0829.png`). 8/28 게시는 하루 통째로 비었다.
 *
 * 평소 지연은 29~48분이라 안 걸리던 자리인데, 지연이 자정을 넘기는 순간
 * 하루가 통째로 밀린다. 그래서 저녁 실행이 KST 정오 이전이면
 * 기준일을 하루 물려(= 전날 저녁분으로) 계산한다.
 */
export function getKstToday(offsetDays?: number, now: Date = new Date()) {
  const offset =
    offsetDays !== undefined ? offsetDays : readKstOffsetFromEnv();
  const d = kstNow(now);

  // 저녁 사이클(offset >= 1)이 자정을 넘겨 돈 경우 기준일을 전날로 물린다.
  // 아침 사이클(offset 0)은 보정하지 않는다 — 12시간 밀려도 날짜가 그대로 맞고,
  // 24시간 밀리는 경우는 GH Actions 가 실행 자체를 스킵한다.
  if (offset >= 1 && d.getHours() < EVENING_CYCLE_START_HOUR) {
    d.setDate(d.getDate() - 1);
  }

  d.setDate(d.getDate() + offset);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return { today: `${yyyy}-${mm}-${dd}`, mm, dd };
}

function readKstOffsetFromEnv(): number {
  const raw = process.env.KST_OFFSET_DAYS;
  if (raw === undefined || raw === "") return 1;
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) ? n : 1;
}

/**
 * today(YYYY-MM-DD)가 KST 기준 당일이면 "오늘", 그 외엔 "내일".
 * 카드/캡션의 "오늘" 표현을 데이터 옵셋에 맞춰 분기할 때 사용.
 * (offset이 2 이상이어도 일단 "내일"로 처리 — 운영상 0/1만 사용)
 */
export function inferDayLabel(today: string, now: Date = new Date()): "오늘" | "내일" {
  const d = kstNow(now);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const todayStr = `${yyyy}-${mm}-${dd}`;
  return today === todayStr ? "오늘" : "내일";
}

export function loadTodayMatches(sport: Sport, today: string): Schedule[] {
  const data = loadMergedSchedules();
  return data.schedules
    .filter((s) => s.date === today && s.sport === sport && s.koreanCommentary === true)
    .sort((a, b) => a.time.localeCompare(b.time));
}

export function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

function drawMatchBlock(ctx: SKRSContext2D, match: Schedule, yTop: number) {
  const { startX, lineGap, lineFontSize, highlightColor, textColor } = LAYOUT;

  const line1 = `${match.time} ${match.league}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.font = `700 ${lineFontSize}px Pretendard`;
  ctx.fillStyle = highlightColor;
  ctx.fillText(line1, startX, yTop);

  const y2 = yTop + lineGap;
  let x = startX;
  const platformText = `${match.platform} | `;
  const homeText = match.homeTeam;
  const vsText = " VS ";
  const awayText = match.awayTeam;

  ctx.font = `500 ${lineFontSize}px Pretendard`;
  ctx.fillStyle = textColor;
  ctx.fillText(platformText, x, y2);
  x += ctx.measureText(platformText).width;

  ctx.fillText(homeText, x, y2);
  x += ctx.measureText(homeText).width;

  ctx.font = `700 ${lineFontSize}px Pretendard`;
  ctx.fillText(vsText, x, y2);
  x += ctx.measureText(vsText).width;

  ctx.font = `500 ${lineFontSize}px Pretendard`;
  ctx.fillText(awayText, x, y2);
}

function loadMergedSchedules(): ScheduleData {
  const data: ScheduleData = JSON.parse(
    fs.readFileSync(path.resolve("public/schedule.json"), "utf-8"),
  );
  try {
    const wc: ScheduleData = JSON.parse(
      fs.readFileSync(path.resolve("public/worldcup.json"), "utf-8"),
    );
    data.schedules = [...data.schedules, ...wc.schedules];
  } catch {
    // worldcup.json 없으면 무시
  }
  return data;
}

export function loadKoreanMatchesAll(today: string): Schedule[] {
  try {
    const data = loadMergedSchedules();
    return data.schedules
      .filter((s) => s.date === today && s.koreanCommentary === true)
      .sort((a, b) => a.time.localeCompare(b.time));
  } catch {
    return [];
  }
}

export function loadAllMatchesForDate(today: string): Schedule[] {
  try {
    const data = loadMergedSchedules();
    return data.schedules
      .filter((s) => s.date === today)
      .sort((a, b) => a.time.localeCompare(b.time));
  } catch {
    return [];
  }
}

/** YYYY-MM-DD 를 days 만큼 민다. */
function shiftYmd(ymd: string, days: number): string {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

// 582KB 라 매번 파싱하지 않는다. 스크립트 1회 실행 동안 파일이 바뀌지 않는다.
let archiveCache: Schedule[] | null = null;

/**
 * 아카이브에서 특정 날짜의 한국어 해설 경기를 읽는다.
 * schedule.json 은 오늘부터 7일치라 어제가 없다 — 과거는 여기서만 나온다.
 */
function archivedKoreanMatches(date: string): Schedule[] {
  if (archiveCache === null) {
    try {
      const data: ScheduleData = JSON.parse(
        fs.readFileSync(path.resolve("public/schedule-archive.json"), "utf-8"),
      );
      archiveCache = data.schedules ?? [];
    } catch {
      archiveCache = [];
    }
  }
  return archiveCache.filter((s) => s.date === date && s.koreanCommentary === true);
}

/**
 * 직전 2일 히어로에 등장한 팀(공백 제거 표기).
 * 같은 팀이 사흘 내리 주인공이 되는 것을 막는다.
 *
 * 여기서 뽑을 때는 감점을 걸지 않는다 — 또 과거를 보면 재귀가 끝나지 않는다.
 */
export function recentHeroTeams(today: string): Set<string> {
  const teams = new Set<string>();
  for (let back = 1; back <= 2; back++) {
    const hero = pickHeroMatch(archivedKoreanMatches(shiftYmd(today, -back)));
    if (!hero) continue;
    teams.add(hero.homeTeam.replace(/\s+/g, ""));
    if (hero.awayTeam) teams.add(hero.awayTeam.replace(/\s+/g, ""));
  }
  return teams;
}

/**
 * 그날 히어로 매치 — **한국어 해설 경기에서만** 고른다(카드 렌더러 공용).
 * 🔴 2026-11-20 화니 지시: 한국어 해설은 기본 조건이다. 종전엔 한국어 해설 경기가 0 이면
 * 현지 해설 경기로 폴백했다. 이제 그날은 null → 제목·캡션이 편성 정리 폴백 문구로 나간다.
 */
export function pickHeroForDate(today: string): Schedule | null {
  return pickHeroMatch(loadKoreanMatchesAll(today), recentHeroTeams(today));
}

export function fitText(
  ctx: SKRSContext2D,
  text: string,
  maxWidth: number,
  baseSize: number,
  weight: string,
  fontFamily: string,
  minSize: number,
): number {
  let size = baseSize;
  ctx.font = `${weight} ${size}px ${fontFamily}`;
  while (ctx.measureText(text).width > maxWidth && size > minSize) {
    size -= 4;
    ctx.font = `${weight} ${size}px ${fontFamily}`;
  }
  return size;
}

/** 이미지를 박스에 cover 로 채운다. 세로가 남으면 focusY(0~1) 위치를 잘라 쓴다. */
export function drawCover(
  ctx: SKRSContext2D,
  img: Image,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  focusY = 0.4,
) {
  const targetRatio = dw / dh;
  const srcRatio = img.width / img.height;
  let sx = 0, sy = 0, sw = img.width, sh = img.height;
  if (srcRatio > targetRatio) {
    sw = img.height * targetRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / targetRatio;
    sy = (img.height - sh) * focusY;
  }
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

const KST_DOW = ["일", "월", "화", "수", "목", "금", "토"];

export function dayOfWeekKr(today: string): string {
  const [y, m, d] = today.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return KST_DOW[dt.getUTCDay()];
}

export async function renderMainCard(
  mm: string,
  dd: string,
  today: string,
): Promise<Buffer> {
  const W = MAIN_CARD_SIZE.width;
  const H = MAIN_CARD_SIZE.height;
  const PAD = 80;
  const ACCENT = "#8fff3d";
  const TEXT_PRIMARY = "#ffffff";
  const TEXT_DIM = "#9e9eb3";
  const TEXT_SUBTLE = "#5e5e74";

  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d");

  // 1. 배경 — 깊은 다크 그라데이션
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#08080d");
  bg.addColorStop(0.6, "#11111e");
  bg.addColorStop(1, "#1a1a2e");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // 2. 우상단 형광 그라데이션 글로우 (방사형)
  const glow = ctx.createRadialGradient(W * 0.85, H * 0.15, 0, W * 0.85, H * 0.15, 600);
  glow.addColorStop(0, "rgba(143, 255, 61, 0.18)");
  glow.addColorStop(1, "rgba(143, 255, 61, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // 3. 상단 형광 라인 + 라벨
  ctx.fillStyle = ACCENT;
  ctx.fillRect(0, 0, W, 6);

  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";

  // 형광 막대 액센트
  ctx.fillStyle = ACCENT;
  ctx.fillRect(PAD, 70, 6, 32);

  ctx.fillStyle = ACCENT;
  ctx.font = "800 30px Pretendard";
  ctx.fillText("HAESEOL", PAD + 22, 95);
  const haeseolWidth = ctx.measureText("HAESEOL").width;

  ctx.fillStyle = TEXT_DIM;
  ctx.font = "500 28px Pretendard";
  const dayLabel = inferDayLabel(today);
  ctx.fillText(`   ${dayLabel}의 한국어 중계 편성표`, PAD + 22 + haeseolWidth, 95);

  // 4. 거대한 날짜 (MM / DD) + 요일 옆에
  const DATE_BASELINE = 510;

  ctx.fillStyle = TEXT_PRIMARY;
  ctx.font = "320px Anton";
  ctx.fillText(mm, PAD, DATE_BASELINE);
  const mmWidth = ctx.measureText(mm).width;

  ctx.fillStyle = ACCENT;
  ctx.font = "320px Anton";
  ctx.fillText("/", PAD + mmWidth + 20, DATE_BASELINE);
  const slashWidth = ctx.measureText("/").width;

  ctx.fillStyle = TEXT_PRIMARY;
  ctx.font = "320px Anton";
  ctx.fillText(dd, PAD + mmWidth + 20 + slashWidth + 20, DATE_BASELINE);
  const ddWidth = ctx.measureText(dd).width;
  const dateEndX = PAD + mmWidth + 20 + slashWidth + 20 + ddWidth;

  // 요일 — 날짜 옆 (날짜 베이스라인과 정렬)
  const dow = dayOfWeekKr(today);
  ctx.fillStyle = TEXT_DIM;
  const dowSize = fitText(
    ctx,
    `${dow}요일`,
    W - PAD - dateEndX - 40,
    78,
    "700",
    "Pretendard",
    48,
  );
  ctx.font = `700 ${dowSize}px Pretendard`;
  ctx.fillText(`${dow}요일`, dateEndX + 32, DATE_BASELINE);

  // 5. 가로 디바이더
  ctx.fillStyle = TEXT_SUBTLE;
  ctx.fillRect(PAD, 605, W - PAD * 2, 2);

  // 6. 빅매치 섹션 (라벨은 dayLabel)
  // 한국어 해설 경기 중에서 우선 픽 → 없으면 그날 전체 경기 중에서 폴백
  const koreanMatches = loadKoreanMatchesAll(today);
  let hero = pickHeroMatch(koreanMatches);
  if (!hero) {
    const allMatches = loadAllMatchesForDate(today);
    hero = pickHeroMatch(allMatches);
  }
  const matches = koreanMatches;

  let yCursor = 680;

  // 형광 막대 액센트
  ctx.fillStyle = ACCENT;
  ctx.fillRect(PAD, yCursor - 28, 6, 32);

  ctx.fillStyle = ACCENT;
  ctx.font = "800 34px Pretendard";
  ctx.fillText(`${dayLabel}의 ${eventWord(hero)}`, PAD + 22, yCursor);

  if (hero) {
    yCursor += 70;

    // 리그 + 시간/플랫폼 (한 줄)
    ctx.fillStyle = TEXT_DIM;
    ctx.font = "600 36px Pretendard";
    const leagueText = hero.league.toUpperCase();
    ctx.fillText(leagueText, PAD, yCursor);
    const leagueW = ctx.measureText(leagueText).width;

    ctx.fillStyle = TEXT_DIM;
    ctx.font = "500 30px Pretendard";
    const timePlatform = `${hero.time}  ·  ${hero.platform}`;
    ctx.fillText(timePlatform, PAD + leagueW + 28, yCursor);

    yCursor += 100;

    // 팀 로고 사전 로드
    const [homeLogo, awayLogo] = await Promise.all([
      fetchTeamLogoImage(hero.homeTeam),
      hero.awayTeam ? fetchTeamLogoImage(hero.awayTeam) : Promise.resolve(null),
    ]);

    // 팀 매치업 (HOME vs AWAY) — 3등분으로 나눠 그려서 각 팀 위치를 추적
    if (hero.awayTeam) {
      const homeText = hero.homeTeam;
      const vsText = "  vs  ";
      const awayText = hero.awayTeam;
      const fullText = homeText + vsText + awayText;

      const matchSize = fitText(ctx, fullText, W - PAD * 2, 90, "800", "Pretendard", 56);
      ctx.font = `800 ${matchSize}px Pretendard`;
      const homeW = ctx.measureText(homeText).width;
      const vsW = ctx.measureText(vsText).width;
      const awayW = ctx.measureText(awayText).width;

      ctx.fillStyle = TEXT_PRIMARY;
      ctx.fillText(homeText, PAD, yCursor);
      ctx.fillStyle = TEXT_DIM;
      ctx.fillText(vsText, PAD + homeW, yCursor);
      ctx.fillStyle = TEXT_PRIMARY;
      ctx.fillText(awayText, PAD + homeW + vsW, yCursor);

      // 각 팀 이름 밑에 로고 그리기
      const logoSize = 100;
      const logoY = yCursor + 30;
      const homeCenterX = PAD + homeW / 2;
      const awayCenterX = PAD + homeW + vsW + awayW / 2;

      if (homeLogo) {
        ctx.drawImage(homeLogo, homeCenterX - logoSize / 2, logoY, logoSize, logoSize);
      }
      if (awayLogo) {
        ctx.drawImage(awayLogo, awayCenterX - logoSize / 2, logoY, logoSize, logoSize);
      }

      yCursor += 30 + logoSize;
    } else {
      const matchSize = fitText(ctx, hero.homeTeam, W - PAD * 2, 90, "800", "Pretendard", 56);
      ctx.fillStyle = TEXT_PRIMARY;
      ctx.font = `800 ${matchSize}px Pretendard`;
      ctx.fillText(hero.homeTeam, PAD, yCursor);

      // 단일 팀 로고
      if (homeLogo) {
        const logoSize = 100;
        const logoY = yCursor + 30;
        const homeCenterX = PAD + ctx.measureText(hero.homeTeam).width / 2;
        ctx.drawImage(homeLogo, homeCenterX - logoSize / 2, logoY, logoSize, logoSize);
        yCursor += 30 + logoSize;
      } else {
        yCursor += 30;
      }
    }
  } else {
    yCursor += 70;
    ctx.fillStyle = TEXT_DIM;
    ctx.font = "500 38px Pretendard";
    ctx.fillText("이날 한국어 해설 경기가 없어요", PAD, yCursor);
  }

  // 7. 추가 경기 카운트 (한국어 해설 기준)
  const heroIsKorean = hero ? matches.some((m) => m.id === hero.id) : false;
  const remainingKorean = heroIsKorean ? matches.length - 1 : matches.length;

  if (remainingKorean > 0) {
    yCursor += 90;
    ctx.fillStyle = ACCENT;
    ctx.font = "700 38px Pretendard";
    ctx.fillText(`+ ${remainingKorean}`, PAD, yCursor);
    const plusWidth = ctx.measureText(`+ ${remainingKorean}`).width;

    ctx.fillStyle = TEXT_DIM;
    ctx.font = "500 36px Pretendard";
    ctx.fillText("  경기 더보기", PAD + plusWidth, yCursor);
  }

  // 8. 하단 CTA 영역
  const bottomBlockY = H - 200;
  ctx.fillStyle = TEXT_SUBTLE;
  ctx.fillRect(PAD, bottomBlockY, W - PAD * 2, 2);

  // 종목 행: 작은 점 + 텍스트
  ctx.fillStyle = TEXT_DIM;
  ctx.font = "600 28px Pretendard";
  const sportLabels = ["축구", "야구", "농구", "배구"];
  let sx = PAD;
  for (let i = 0; i < sportLabels.length; i++) {
    // 작은 형광 점
    ctx.fillStyle = ACCENT;
    ctx.beginPath();
    ctx.arc(sx + 8, bottomBlockY + 56, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = TEXT_DIM;
    ctx.fillText(sportLabels[i], sx + 22, bottomBlockY + 65);
    sx += ctx.measureText(sportLabels[i]).width + 70;
  }

  // haeseol.com  →
  ctx.fillStyle = ACCENT;
  ctx.font = "800 56px Pretendard";
  ctx.fillText("haeseol.com", PAD, bottomBlockY + 145);
  const cta = ctx.measureText("haeseol.com").width;

  ctx.fillStyle = TEXT_PRIMARY;
  ctx.font = "800 56px Pretendard";
  ctx.fillText("  →", PAD + cta, bottomBlockY + 145);

  return canvas.toBuffer("image/png");
}

export async function renderSportCard(
  sport: Sport,
  matches: Schedule[],
  index: number,
  total: number,
): Promise<Buffer> {
  const meta = SPORT_META[sport];
  const templatePath = path.resolve("templates/instagram", meta.template);
  const template = await loadImage(templatePath);
  const canvas = createCanvas(template.width, template.height);
  const ctx = canvas.getContext("2d");
  ctx.drawImage(template, 0, 0);

  matches.forEach((m, i) => {
    drawMatchBlock(ctx, m, LAYOUT.startY + i * LAYOUT.blockHeight);
  });

  if (total > 1) {
    ctx.font = "600 32px Pretendard";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "right";
    ctx.fillText(`${index + 1} / ${total}`, template.width - 60, 60);
    ctx.textAlign = "left";
  }

  return canvas.toBuffer("image/png");
}

export async function renderOutroCard(
  opts: { noUrl?: boolean } = {},
): Promise<Buffer> {
  const noUrl = opts.noUrl ?? false;
  const W = MAIN_CARD_SIZE.width;
  const H = MAIN_CARD_SIZE.height;
  const PAD = 80;
  const ACCENT = "#8fff3d";
  const TEXT_PRIMARY = "#ffffff";
  const TEXT_DIM = "#9e9eb3";
  const TEXT_SUBTLE = "#5e5e74";

  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d");

  // 1. 배경 다크 그라데이션 (메인 카드와 동일)
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#08080d");
  bg.addColorStop(0.6, "#11111e");
  bg.addColorStop(1, "#1a1a2e");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // 2. 우상단 형광 글로우
  const glow = ctx.createRadialGradient(W * 0.85, H * 0.15, 0, W * 0.85, H * 0.15, 600);
  glow.addColorStop(0, "rgba(143, 255, 61, 0.18)");
  glow.addColorStop(1, "rgba(143, 255, 61, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // 3. 상단 형광 라인 + 라벨
  ctx.fillStyle = ACCENT;
  ctx.fillRect(0, 0, W, 6);

  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";

  ctx.fillStyle = ACCENT;
  ctx.fillRect(PAD, 70, 6, 32);

  ctx.fillStyle = ACCENT;
  ctx.font = "800 30px Pretendard";
  ctx.fillText("HAESEOL", PAD + 22, 95);
  const haeseolWidth = ctx.measureText("HAESEOL").width;

  ctx.fillStyle = TEXT_DIM;
  ctx.font = "500 28px Pretendard";
  ctx.fillText("   한국어 해설 편성표", PAD + 22 + haeseolWidth, 95);

  // 4. 거대 브랜드 영역 (중앙)
  ctx.textAlign = "center";

  ctx.fillStyle = TEXT_PRIMARY;
  ctx.font = "900 220px Pretendard";
  ctx.fillText("한해설", W / 2, 360);

  ctx.fillStyle = ACCENT;
  ctx.fillRect(W / 2 - 80, 400, 160, 4);

  ctx.fillStyle = TEXT_DIM;
  ctx.font = "600 38px Pretendard";
  ctx.fillText("한국어 해설 편성표", W / 2, 470);

  ctx.fillStyle = TEXT_SUBTLE;
  ctx.font = "500 28px Pretendard";
  ctx.fillText("축구 · 야구 · 농구 · 배구  /  10개 플랫폼 통합", W / 2, 520);

  ctx.textAlign = "left";

  // 5. 플랫폼 2열 리스트
  ctx.fillStyle = TEXT_DIM;
  ctx.font = "700 28px Pretendard";
  ctx.fillText("OTT", PAD + 60, 620);
  ctx.fillText("TV 채널", W / 2 + 60, 620);

  ctx.fillStyle = TEXT_PRIMARY;
  ctx.font = "600 32px Pretendard";

  const ottList = ["SPOTV NOW", "쿠팡플레이", "티빙", "Apple TV+"];
  const tvList = [
    "SPOTV / SPOTV2",
    "tvN SPORTS",
    "KBS N SPORTS",
    "MBC SPORTS+",
    "SBS Sports",
  ];

  ottList.forEach((p, i) => {
    const y = 680 + i * 50;
    ctx.fillStyle = ACCENT;
    ctx.beginPath();
    ctx.arc(PAD + 60 + 5, y - 12, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = TEXT_PRIMARY;
    ctx.fillText(p, PAD + 60 + 22, y);
  });

  tvList.forEach((p, i) => {
    const y = 680 + i * 50;
    ctx.fillStyle = ACCENT;
    ctx.beginPath();
    ctx.arc(W / 2 + 60 + 5, y - 12, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = TEXT_PRIMARY;
    ctx.fillText(p, W / 2 + 60 + 22, y);
  });

  // 6. 하단 CTA 박스
  const ctaY = H - 280;
  const ctaBoxH = 130;

  // 박스 (형광 테두리)
  ctx.strokeStyle = ACCENT;
  ctx.lineWidth = 3;
  ctx.strokeRect(PAD, ctaY, W - PAD * 2, ctaBoxH);

  ctx.textAlign = "center";

  ctx.fillStyle = ACCENT;
  ctx.font = "900 64px Pretendard";
  // 틱톡(noUrl)은 URL 대신 브랜드 검색 유도 — URL 워터마크 회피.
  ctx.fillText(noUrl ? "한해설 검색  →" : "haeseol.com  →", W / 2, ctaY + ctaBoxH / 2 + 22);

  ctx.textAlign = "left";

  // 7. 하단 footer
  ctx.fillStyle = TEXT_SUBTLE;
  ctx.fillRect(PAD, H - 110, W - PAD * 2, 2);

  ctx.fillStyle = TEXT_DIM;
  ctx.font = "500 26px Pretendard";
  ctx.textAlign = "center";
  ctx.fillText("매일 자동 업데이트  ·  한국어 해설 여부 표시", W / 2, H - 60);
  ctx.textAlign = "left";

  return canvas.toBuffer("image/png");
}

export async function sendTelegramDocument(
  buf: Buffer,
  filename: string,
  caption?: string,
) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) throw new Error("TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID 가 .env 에 없습니다");

  const form = new FormData();
  form.append("chat_id", chatId);
  if (caption) form.append("caption", caption);
  form.append("document", new Blob([new Uint8Array(buf)]), filename);

  const res = await fetch(`https://api.telegram.org/bot${token}/sendDocument`, {
    method: "POST",
    body: form,
  });
  if (!res.ok) throw new Error(`Telegram Document 전송 실패: ${res.status} ${await res.text()}`);
}

export async function sendTelegramPhoto(buf: Buffer, caption: string, filename: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) throw new Error("TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID 가 .env 에 없습니다");

  const form = new FormData();
  form.append("chat_id", chatId);
  form.append("caption", caption);
  form.append("photo", new Blob([new Uint8Array(buf)], { type: "image/png" }), filename);

  const res = await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, {
    method: "POST",
    body: form,
  });
  if (!res.ok) throw new Error(`Telegram 전송 실패: ${res.status} ${await res.text()}`);
}

export interface MediaItem {
  buf: Buffer;
  filename: string;
  caption?: string;
}

/** 최대 10장씩 앨범(미디어 그룹)으로 전송. 첫 미디어에 caption 있으면 앨범 전체 caption이 됨. */
export async function sendTelegramMediaGroup(items: MediaItem[]) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) throw new Error("TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID 가 .env 에 없습니다");

  const batches = chunk(items, 10);
  for (const batch of batches) {
    const form = new FormData();
    form.append("chat_id", chatId);

    const media = batch.map((it, i) => {
      const entry: { type: string; media: string; caption?: string } = {
        type: "photo",
        media: `attach://file${i}`,
      };
      if (it.caption) entry.caption = it.caption;
      return entry;
    });
    form.append("media", JSON.stringify(media));

    batch.forEach((it, i) => {
      form.append(`file${i}`, new Blob([new Uint8Array(it.buf)], { type: "image/png" }), it.filename);
    });

    const res = await fetch(`https://api.telegram.org/bot${token}/sendMediaGroup`, {
      method: "POST",
      body: form,
    });
    if (!res.ok) throw new Error(`Telegram MediaGroup 전송 실패: ${res.status} ${await res.text()}`);
  }
}
