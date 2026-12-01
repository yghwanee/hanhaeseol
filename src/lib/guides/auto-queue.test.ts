import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import yaml from "js-yaml";
import {
  AUTO_QUEUE_FROM,
  isAutoQueueIssue,
  formatQueueLine,
  insertIntoMainQueue,
  isoWeekday,
  parseRecommendations,
  planAutoQueue,
} from "./auto-queue";

// 실제 이슈 본문 형식 그대로(#85·#95·#99·#100 에서 발췌). 루틴이 주마다 표기를 조금씩 바꾼다.
const BODY = `## 📅 예정 발행 일정 (날짜순)
- 2026-12-08 (화) — 이미 잡힌 글 (slug: already-scheduled)

## ✅ 추천 5개 (이대로 괜찮으면 승인만)

1. **2026-12-14 (월, 수동)** — 월요일 글 (slug: monday-post) — 이제 자동
2. 🔴 **2026-12-15 (화)** — 맨유는 어떻게 된 건가 (slug: \`man-utd-collapse\`) — 근거 12/13 기사 4건
- 2026-12-16 (수) — 🔴 탬파베이, 돈 없는 팀 — 머니볼의 반란 (slug: rays-moneyball) — WS 진행 중
4. 2026-12-17 (목) — 구글이 KBO와 손잡았다 (고정) (slug: google-kbo) — 해설·중계 레인
5. **2026-12-19 (토)** — 토요일 글 (slug: saturday-post) — 슬롯 없음

## 💡 이번 주 새 글감 10개
1. 2026-12-18 (금) — 추천 섹션 밖 (slug: not-a-recommendation)
`;

test("추천 섹션만 읽는다 — 예정 일정·새 글감 목록의 날짜 줄은 무시", () => {
  const slugs = parseRecommendations(BODY).map((r) => r.slug);
  assert.deepEqual(slugs, ["monday-post", "man-utd-collapse", "rays-moneyball", "google-kbo", "saturday-post"]);
});

test("🔴 월요일도 자동 — `(월, 수동)` 표시가 있어도 올리고, 제목에서 🔴·굵게·(고정) 을 걷어낸다", () => {
  const recs = parseRecommendations(BODY).slice(1);
  assert.equal(parseRecommendations(BODY)[0].title, "월요일 글");
  assert.equal(recs[0].title, "맨유는 어떻게 된 건가");
  assert.equal(recs[1].title, "탬파베이, 돈 없는 팀 — 머니볼의 반란");
  assert.equal(recs[2].title, "구글이 KBO와 손잡았다");
  assert.equal(recs[0].note, "근거 12/13 기사 4건");
});

test("🔴 새 루틴 이슈만 자동 등록 — 옛 루틴(승인만 헤더)은 무시", () => {
  assert.equal(isAutoQueueIssue("## ✅ 추천 5개 (자동으로 큐에 등록·발행됨)"), true);
  assert.equal(isAutoQueueIssue("## ✅ 추천 5개 (이대로 괜찮으면 승인만)"), false);
  const prompt = fs.readFileSync("docs/routine-prompts/weekly-ideas.md", "utf8");
  assert.ok(isAutoQueueIssue(prompt), "새 루틴 프롬프트의 추천 헤더에 표시 문구가 있어야 한다");
});

test("요일은 본문이 아니라 날짜로 계산한다", () => {
  assert.equal(isoWeekday("2026-12-14"), 1);
  assert.equal(isoWeekday("2026-12-18"), 5);
  assert.equal(isoWeekday("2026-12-20"), 7);
});

test("월~금·시작일 이후·미발행·미큐 항목만 올린다", () => {
  const recs = parseRecommendations(BODY);
  const plan = "## ★ 메인 큐\n- [x] 옛 글 (slug: google-kbo)\n\n## 예비\n";
  const { add, skipped } = planAutoQueue({ recs, today: "2026-12-14", plan, published: new Set(["rays-moneyball"]) });
  assert.deepEqual(add.map((r) => r.slug), ["monday-post", "man-utd-collapse"]);
  const why = Object.fromEntries(skipped.map((s) => [s.rec.slug, s.reason]));
  assert.match(why["rays-moneyball"], /발행/);
  assert.match(why["google-kbo"], /큐/);
  assert.match(why["saturday-post"], /주말/);
});

test("🔴 잠금 해제 전 날짜와 지난 날짜는 올리지 않는다", () => {
  assert.equal(AUTO_QUEUE_FROM, "2026-12-14");
  const recs = [
    { date: "2026-12-11", title: "잠금 중", slug: "locked", note: "" },
    { date: "2026-12-16", title: "지남", slug: "past", note: "" },
  ];
  const { add } = planAutoQueue({ recs, today: "2026-12-17", plan: "", published: new Set() });
  assert.equal(add.length, 0);
});

test("같은 날 고정 글이 이미 있으면 그날엔 안 넣는다", () => {
  const recs = [{ date: "2026-12-15", title: "새 글", slug: "new-post", note: "" }];
  const plan = "- [ ] 사람이 박은 글 (slug: human) (고정: 2026-12-15)";
  assert.equal(planAutoQueue({ recs, today: "2026-12-14", plan, published: new Set() }).add.length, 0);
});

test("큐 줄은 루틴·발행 워크플로가 읽는 형식이다 — (slug: x)·(고정: 날짜)", () => {
  const line = formatQueueLine({ date: "2026-12-15", title: "제목", slug: "a-b", note: "근거" }, "101");
  assert.match(line, /^- \[ \] 제목 \(slug: a-b\) \(고정: 2026-12-15\) — 자동 승인\(이슈 #101\)\. 근거$/);
});

test("메인 큐 섹션 끝(다음 헤더 앞 빈 줄 전)에 끼운다", () => {
  const plan = "# 큐\n\n## ★ 메인 큐\n\n- [x] a (slug: a)\n\n## 라운드\n- [x] r\n";
  const out = insertIntoMainQueue(plan, ["- [ ] b (slug: b)"]);
  assert.equal(out, "# 큐\n\n## ★ 메인 큐\n\n- [x] a (slug: a)\n- [ ] b (slug: b)\n\n## 라운드\n- [x] r\n");
  assert.throws(() => insertIntoMainQueue("# 없음\n", ["x"]));
});

test("실제 content-plan.md 에 메인 큐 섹션이 있다", () => {
  const plan = fs.readFileSync("docs/content-plan.md", "utf8");
  assert.doesNotThrow(() => insertIntoMainQueue(plan, ["- [ ] t (slug: t)"]));
});

test("🔴 notify-ideas 워크플로가 자동 큐를 돌리고 push 실패를 삼키지 않는다", () => {
  const raw = fs.readFileSync(".github/workflows/notify-ideas.yml", "utf8");
  const wf = yaml.load(raw) as { jobs: Record<string, { permissions?: Record<string, string>; steps: { run?: string }[] }> };
  const job = Object.values(wf.jobs)[0];
  assert.equal(job.permissions?.contents, "write", "큐를 커밋하려면 contents: write 가 필요하다");
  const runs = job.steps.map((s) => s.run ?? "").join("\n");
  assert.match(runs, /ideas:auto-queue/);
  assert.match(runs, /git push/);
});
