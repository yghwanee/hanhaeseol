/**
 * 주간 글감 이슈의 추천을 메인 큐에 자동으로 올린다(규칙은 `src/lib/guides/auto-queue.ts`).
 *
 * 사용:
 *   ISSUE_BODY="$(gh issue view 100 --json body -q .body)" ISSUE_NUMBER=100 npm run ideas:auto-queue
 *   ... -- --dry   (파일을 안 고치고 무엇을 올릴지만 출력)
 *
 * GITHUB_OUTPUT 이 있으면 `added`(개수)와 `summary`(텔레그램용 한 줄씩)를 넘긴다.
 */
import fs from "node:fs";
import path from "node:path";
import {
  formatQueueLine,
  insertIntoMainQueue,
  isAutoQueueIssue,
  parseRecommendations,
  planAutoQueue,
} from "../lib/guides/auto-queue";
import { getTodayString } from "../lib/schedule-utils";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "docs", "content-plan.md");
const GUIDES_DIR = path.join(ROOT, "src", "content", "guides");

function main() {
  const body = process.env.ISSUE_BODY ?? "";
  const issue = process.env.ISSUE_NUMBER ?? "?";
  const dry = process.argv.includes("--dry");
  if (!body.trim()) throw new Error("ISSUE_BODY 가 비었다");

  const plan = fs.readFileSync(PLAN_PATH, "utf8");
  const published = new Set(
    fs.existsSync(GUIDES_DIR)
      ? fs.readdirSync(GUIDES_DIR).filter((f) => f.endsWith(".md")).map((f) => f.replace(/\.md$/, ""))
      : [],
  );
  const recs = isAutoQueueIssue(body) ? parseRecommendations(body) : [];
  if (recs.length === 0 && !isAutoQueueIssue(body)) console.log("옛 글감 루틴 이슈(자동 등록 표시 없음) — 큐에 올리지 않는다");
  const { add, skipped } = planAutoQueue({ recs, today: getTodayString(), plan, published });

  console.log(`추천 ${recs.length}개 → 큐에 올림 ${add.length}개`);
  for (const r of add) console.log(`  + ${r.date} ${r.slug}`);
  for (const s of skipped) console.log(`  - ${s.rec.date} ${s.rec.slug}: ${s.reason}`);

  if (!dry && add.length > 0) {
    fs.writeFileSync(PLAN_PATH, insertIntoMainQueue(plan, add.map((r) => formatQueueLine(r, issue))));
  }

  const out = process.env.GITHUB_OUTPUT;
  if (out) {
    const summary = add.map((r) => `${r.date} ${r.title}`).join("\n");
    fs.appendFileSync(out, `added=${add.length}\nsummary<<__EOF__\n${summary}\n__EOF__\n`);
  }
}

main();
