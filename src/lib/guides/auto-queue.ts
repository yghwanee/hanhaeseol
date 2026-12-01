/**
 * 주간 글감 이슈의 「✅ 추천 5개」를 사람 승인 없이 메인 큐에 `(고정: 날짜)` 로 올린다.
 *
 * 🔴 왜 있나 (2026-12-01, 작업142): 글감 루틴은 매주 정상으로 이슈를 냈는데 **사람 승인
 * (큐 세팅)이 빠지면** 아침 초안 루틴이 고를 게 없어 발행이 0 이 된다. 11/06 뒤로 3주 넘게
 * 그랬다. Topic 은 뉴스형이라 미리 써 둘 수가 없고(지난 이슈는 가치가 없다), 그 주의 글감이
 * 그 주에 바로 큐로 들어가야 한다. 그래서 승인 단계를 기계로 바꿨다.
 *
 * 규칙
 * - **월~금만** 올린다. 아침 초안 루틴(claude.ai)이 월~금 06:30 KST 에 돈다. 월요일도
 *   2026-12-01 부터 자동이다(화니 결정) — 그래서 글감 루틴을 일요일 저녁으로 당겼다.
 *   이슈가 `(월, 수동)` 이라고 적어도 무시하고 올린다.
 * - 요일은 이슈 본문을 믿지 않고 날짜로 직접 계산한다(이슈가 요일을 틀린 사고: #25).
 * - `AUTO_QUEUE_FROM` 이전 날짜는 버린다 — Vercel 계정이 2026-12-14(월) 04:27 KST 까지 잠겨
 *   배포가 안 된다(이슈 #96). 그날 06:30 초안부터는 배포가 된다. 그 전에 쓴 뉴스형 글은 뜨기도 전에 낡는다.
 * - 이미 큐(content-plan.md)에 있거나 발행된(src/content/guides) slug 는 건너뛴다.
 * - 날짜가 지난 항목은 버린다(이슈가 늦게 열렸을 때).
 * - 빼고 싶으면 사람이 content-plan.md 에서 그 줄을 지우면 된다 — 루틴은 큐만 본다.
 */

export const AUTO_QUEUE_FROM = "2026-12-14";

/**
 * 새 글감 루틴(이목 기준·월~금, `docs/routine-prompts/weekly-ideas.md`)이 낸 이슈만 큐에 올린다.
 * 🔴 옛 루틴(claude.ai 에서 사람이 만든 것, 에이전트가 수정·정지 불가)이 월요일 아침에 계속
 * 이슈를 낼 수 있다 — 그 추천은 이목 기준이 없고 초안 루틴보다 늦게 열려서 올리면 안 된다.
 * 새 프롬프트의 추천 헤더에만 이 문구가 있다.
 */
export const AUTO_QUEUE_MARKER = "자동으로 큐에 등록";

export function isAutoQueueIssue(body: string): boolean {
  return body.includes(AUTO_QUEUE_MARKER);
}

export interface Recommendation {
  date: string;
  title: string;
  slug: string;
  note: string;
}

const DATE_RE = /(\d{4}-\d{2}-\d{2})/;
const SLUG_RE = /\(slug:\s*`?([a-z0-9][a-z0-9-]*)`?\s*\)/;

/** 「추천」 헤더(`## ...추천...`)부터 다음 `## ` 헤더 전까지. 없으면 빈 문자열. */
export function recommendationSection(body: string): string {
  const lines = body.split(/\r?\n/);
  const start = lines.findIndex((l) => /^#{2,3}\s.*추천/.test(l));
  if (start === -1) return "";
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => /^#{2,3}\s/.test(l));
  return (end === -1 ? rest : rest.slice(0, end)).join("\n");
}

/** 추천 줄 하나 → 항목. 날짜·slug 가 없으면 null. */
export function parseRecommendationLine(line: string): Recommendation | null {
  const dateM = DATE_RE.exec(line);
  const slugM = SLUG_RE.exec(line);
  if (!dateM || !slugM || slugM.index < dateM.index) return null;

  // 날짜 뒤 ~ slug 앞이 제목. 앞에 붙는 `(화)`·`(월, 수동)`·`**`·`—`·`→` 를 걷어낸다.
  let head = line.slice(dateM.index + dateM[1].length, slugM.index);
  const label = /^\s*\(([^)]*)\)/.exec(head);
  if (label) head = head.slice(label[0].length);
  const title = head
    .replace(/^[\s*—\-→:]+/, "")
    .replace(/\*\*/g, "")
    .replace(/🔴\s*/g, "")
    .replace(/\(고정\)/g, "")
    .replace(/\s+$/, "")
    .trim();
  if (!title) return null;

  const note = line
    .slice(slugM.index + slugM[0].length)
    .replace(/^[\s—\-]+/, "")
    .trim();
  return { date: dateM[1], title, slug: slugM[1], note };
}

export function parseRecommendations(body: string): Recommendation[] {
  return recommendationSection(body)
    .split(/\r?\n/)
    .map(parseRecommendationLine)
    .filter((r): r is Recommendation => r !== null);
}

/** 1=월 … 7=일. 날짜 문자열만 보고 계산한다(시간대 무관). */
export function isoWeekday(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return dow === 0 ? 7 : dow;
}

export interface PlanInput {
  recs: Recommendation[];
  /** 오늘 KST "YYYY-MM-DD". 이보다 이른 날짜는 버린다. */
  today: string;
  /** content-plan.md 전문. 이미 있는 slug 를 거른다. */
  plan: string;
  /** 발행된 가이드 slug 들. */
  published: ReadonlySet<string>;
  from?: string;
}

export interface Planned {
  add: Recommendation[];
  skipped: { rec: Recommendation; reason: string }[];
}

export function planAutoQueue({ recs, today, plan, published, from = AUTO_QUEUE_FROM }: PlanInput): Planned {
  const add: Recommendation[] = [];
  const skipped: Planned["skipped"] = [];
  const takenDates = new Set<string>();
  for (const rec of recs) {
    const wd = isoWeekday(rec.date);
    let reason = "";
    if (rec.date < from) reason = `${from} 이전(배포 잠금 중)`;
    else if (rec.date < today) reason = "날짜가 지났다";
    else if (wd > 5) reason = "주말이다(자동 슬롯 없음)";
    else if (plan.includes(`(slug: ${rec.slug})`)) reason = "이미 큐에 있다";
    else if (published.has(rec.slug)) reason = "이미 발행됐다";
    else if (plan.includes(`(고정: ${rec.date})`) || takenDates.has(rec.date)) reason = "그날 고정 글이 이미 있다";
    if (reason) skipped.push({ rec, reason });
    else {
      add.push(rec);
      takenDates.add(rec.date);
    }
  }
  return { add, skipped };
}

export function formatQueueLine(rec: Recommendation, issueNumber: string): string {
  const note = rec.note ? ` ${rec.note}` : "";
  return `- [ ] ${rec.title} (slug: ${rec.slug}) (고정: ${rec.date}) — 자동 승인(이슈 #${issueNumber}).${note}`;
}

/** 메인 큐 섹션 끝(다음 `## ` 헤더 바로 앞)에 줄을 끼운다. 섹션이 없으면 throw. */
export function insertIntoMainQueue(plan: string, lines: string[]): string {
  if (lines.length === 0) return plan;
  const all = plan.split("\n");
  const start = all.findIndex((l) => /^## ★ 메인 큐/.test(l));
  if (start === -1) throw new Error("content-plan.md 에 '## ★ 메인 큐' 섹션이 없다");
  let end = all.findIndex((l, i) => i > start && /^## /.test(l));
  if (end === -1) end = all.length;
  // 섹션 끝의 빈 줄 앞에 붙인다.
  let at = end;
  while (at > start + 1 && all[at - 1].trim() === "") at--;
  return [...all.slice(0, at), ...lines, ...all.slice(at)].join("\n");
}
