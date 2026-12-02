# 한해설 작업 로그 (완료된 작업 1~106)

> 🔴 **이 파일은 `CLAUDE.md` 에서 분리해 나왔다 (2026-09-02).**
>
> 옮긴 이유가 이 파일의 존재 이유다. 완료 기록이 135,182자까지 불어나면서
> `CLAUDE.md`(153,800자)가 **세션을 시작하자마자 컨텍스트를 다 먹었다.**
> claude.ai 클라우드 루틴 두 개(자동초안 `trig_01BDiRqe` · 주간 글감 `trig_01M1GZxh`)가
> 그 때문에 죽었다 — 툴 호출 한 번 만에 autocompact 가 연속 3회 발생해
> `Autocompact is thrashing` 으로 중단됐다. **2026-08-20 ~ 09-02, 2주간 발행 0건.**
> 시점이 정확히 맞는다: 08-18 CLAUDE.md 195,648바이트 = 마지막 성공 PR,
> 08-19 217,065바이트부터 전부 실패.
>
> **그래서 `CLAUDE.md` 에는 "지금 유효한 것"만 둔다.** 끝난 작업의 서술은 여기 쌓는다.
> 새 작업을 끝냈으면 여기 맨 아래에 붙이고, CLAUDE.md 에는 앞으로의 규칙·주의점만 남긴다.
> 크기 회귀는 `npm run test:claude-md-size` 가 막는다.

읽는 법: 대부분의 항목이 "무엇을 고쳤나"보다 **"어떤 함정에 빠졌나"**를 적어 두었다.
🔴 표시가 붙은 줄은 실제로 사고가 났던 자리다. 같은 영역을 건드리기 전에 검색해 볼 것.

---

1. 프로젝트 초기 설정 (Next.js 14 + TypeScript + Tailwind CSS)
2. 타입 정의 (Sport, Platform, Schedule, ScheduleData)
3. 메인 페이지 UI (필터링, 경기 카드, 다크모드, 반응형)
4. 크롤러 9개 구현 (SPOTV NOW, SPOTV/SPOTV2, MBC SPORTS+, tvN SPORTS, SBS Sports, KBS N SPORTS, Apple TV+, 쿠팡플레이, 티빙)
5. 리그명/팀명 파싱 정규화
6. 경기 종료 표시 (종목별 예상 시간)
7. GitHub Actions 자동화 설정
8. hydration 버그 수정
9. GitHub Actions 워크플로우 수정 (push 권한, actions v6 업그레이드, pull --rebase 추가)
10. 헤더 UI 개선 (한해설 + 한국어 해설 편성표 한 줄 배치, 텍스트 크기 확대, 여백 조정)
11. 날짜 탭 UI 개선 (grid 균등 분할, 라운드 테두리, 토/일 색상 점 표시)
12. 필터 UI 리팩토링 (필터 → 날짜 탭 순서 변경, 종목/플랫폼/해설 라벨 가시성 개선)
13. 플랫폼 필터 펼침/접힘 방식으로 변경 (PC/모바일 분리 구현)
14. 해설 필터 3분할 (전체 / 한국어 해설 / 현지 해설)
15. 종목별 아이콘 표시 및 경기 수 오른쪽 정렬
16. 반응형 레이아웃 적용 (모바일: 가로 스크롤 날짜 탭, 축소된 폰트/패딩, 플랫폼 flex-wrap)
17. 로고/아이콘/파비콘 추가 (public/logo.png, icon.png)
18. 안내 모달 추가 (i 버튼 → 편성표 출처 안내)
19. SBS Sports 크롤러 구현 (정적 JSON API: static.cloud.sbs.co.kr)
20. AFC 대회명 파싱 개선 (parsers.ts)
21. GitHub Actions 크론 정각 회피 (00분 → 07분)
22. KBS N SPORTS 크롤러 구현 (HTML 파싱: kbsn.co.kr/schedule)
23. Apple TV+ 크롤러 구현 (UTS API: tv.apple.com, JWT 토큰 자동 추출)
24. 쿠팡플레이 크롤러 구현 (api-discover API, CT_LSID 기반 P_AT 토큰 자동 갱신)
25. 종목별 아이콘 동적 표시 (필터링된 경기에 포함된 종목만 표시)
26. 티빙 크롤러 구현 (BFF API: gw.tving.com, KBO+KBL, 인증 불필요)
27. GitHub Actions 스케줄러 수정 (KST 08:18 하루 1회)
28. 텔레그램 알림 연동 (편성표 업데이트 시 자동 알림)
29. AI 관전 포인트 (Match Insights) 인프라 구축 — Gemini 2.0 Flash 무료 티어 + GitHub Actions 자동화. /match/[slug]에 인사이트 섹션 + Article JSON-LD. `NEXT_PUBLIC_INSIGHTS_ENABLED` 환경변수로 점진 롤아웃. Phase 1 = 운영자 검수 단계.
30. 북중미 월드컵 연동 — 편성/순위 분리 관리(`worldcup.json`/`worldcup-standings.json`), `/worldcup` 조별 순위 페이지 + 메인 월드컵 뷰(오늘 날짜 자동 포커싱). 순위 시간별 갱신 + 진행중 경기 라이브 오염 가드(승+무+패!=경기수 조는 직전 스냅샷 유지). 과거 스코어는 archive 머지로 표시.
31. 축구 득점자·득점시간 표시 — 네이버 `game.scorers`(상세 호출) 수집해 `MatchResult.goals`에 저장. 카드 하단·매치페이지에 홈/원정 2열 표시(축구 종료+라이브). 모든 축구 카테고리 적용. 지난 월드컵 백필(`npm run backfill:worldcup-goals`).
32. 한해설 Topic 에디토리얼 섹션 — `/guide`(목록)+`/guide/[slug]`(본문, NewsArticle JSON-LD). 글 = `src/content/guides/*.md`(marked + @tailwindcss/typography). 메인 헤더·전역 푸터에 "한해설 Topic" 진입 버튼. AdSense 4차 거절 후 "자동집계 사이트에 사람이 쓴 고유 콘텐츠가 없다" 문제 대응(트래픽·AdSense 공통 레버). 톤 규칙은 `docs/guide-style.md`.
33. 평일 자동 초안 파이프라인 — 클라우드 루틴(claude.ai routine `trig_01BDiRqeDKktbJ8WhrbUqrKM`)이 `docs/content-plan.md` 큐 + `docs/guide-style.md` 톤으로 초안 작성 → `draft/*` PR. **2026-06-29 ON. cron `30 21 * * 1-4`=화~금 6:30 KST**(월요일 제외 — 월은 글감 받아 사람+클로드가 1편 즉시 발행=수동, 화~금 4편 자동 = 주 5편). 매 실행 step0에서 content-plan.md "자동 휴무일"이면 스킵. **2026-07-15: 섹션명 `★ 월드컵 우선` → `★ 메인 큐`로 일반화**(월드컵 종료 7/20 후 루틴이 고를 섹션이 사라지는 문제 선제거, "월드컵 이후"→"예비"로 개칭). 루틴은 `★ 메인 큐`만 선택하고 "라운드 편성글"·"예비" 섹션은 안 건드림. 큐 줄 끝 시의성 메모("지났으면 건너뛸 것")면 스킵. **루틴 프롬프트에 섹션명이 하드코딩돼 있으니 content-plan.md 섹션명 바꾸면 `RemoteTrigger` update로 프롬프트도 같이 고쳐야 함.**
   - **무성 실패 대비(7/15 추가):** 7/15 아침 루틴이 정상 발화(`last_fired_at` 확인)했는데 PR 없이 빈손 종료. 로그가 안 남아 원인 불명 → 프롬프트에 **"초안 없이 끝내면 이유를 반드시 한 줄 출력"** + "팩트 확인 안 돼도 포기 말고 '확인 필요' 표기로 완성" 규칙 추가. 수동 재실행(`RemoteTrigger` action:run) 하니 정상 PR 생성 → 일회성 실패였음. **레포/워크플로가 멀쩡한데 초안이 없으면 `RemoteTrigger` action:list 로 `last_fired_at` 부터 확인할 것.**
34. 주간 글감 제안 루틴 (2026-06-25, 7-15 갱신) — 클라우드 루틴 2번째(`trig_01M1GZxhpUmur3nkQv6nkj5R`, 매주 월 6:30 KST)가 글감 10개를 `[글감]` 이슈로 생성 → `.github/workflows/notify-ideas.yml`(issues 다리)가 텔레그램. 사람이 5개 골라 큐 세팅(목표 주 5개 발행). 결과/대진글(한국전 결과 등)은 자동 아닌 사람 수동. 두 텔레그램 다리(PR·이슈) end-to-end 검증 완료. **7/15: 이 루틴도 `★ 메인 큐` 섹션명으로 동기화**(작업33 참조). 그리고 **이 루틴이 내는 글감은 시의성 검증이 필요함** — 7/12 이슈 #16이 "MLB 올스타전 어디서 보나"(7/14 종료)와 "4강 2연전"(라운드글과 중복 + 프랑스vs스페인은 발행일 새벽에 이미 끝남)을 냈음. 프롬프트에 "이번 주 안에 끝나버리는 이벤트 금지"·"월드컵 라운드는 worldcup.json 교차확인" 추가했지만 **큐에 넣기 전 사람/세션이 날짜를 다시 확인할 것.**
35. 소셜 자동 게시 3채널 — 인스타(캐러셀+릴스+스토리)·유튜브 쇼츠는 하루 2회(오전 `instagram-morning.yml` KST 06~07시 당일경기 legacy / 저녁 `instagram.yml` KST 21시대 내일경기 v2). 카드/릴스/스토리 생성 → `insta-media` orphan 브랜치 푸시(raw CDN) → 게시. 토큰 자동 회전(YT/TikTok refresh + 회전 시 `GH_PAT_SECRETS_WRITE`로 Secret 갱신). **틱톡은 2026-06-25 Direct Post audit 승인 후 활성화**(privacy=`PUBLIC_TO_EVERYONE`, `post:tiktok`). 텔레그램 성공/실패 알림.
36. 틱톡 도달 개선 (2026-06-29) — @hanhaeseol 0조회수(게시는 정상, 배포 억제) 대응. **틱톡 한정**: ①해시태그 스포츠 발견태그(`post-tiktok.ts`) ②틱톡은 **저녁 1회만**(아침 워크플로우에서 제외 — 도배 신호 완화) ③틱톡 전용 릴스 변형 `HHS_TIKTOK_VARIANT=1 npm run reel:make:v2`→`reel-v2-tiktok.mp4`로 title/outro/CTA `haeseol.com` URL→한글("한해설"/"한해설 검색") 교체(워터마크 제거+유튜브판과 차별=중복 회피), `manifest.reelTiktok` 우선 사용. IG/YT 경로(reel-v2.mp4/manifest.reel)는 옵션 noUrl 기본 false라 무변경. AI 실사컷→비-AI(레버3)는 보류. 남은 건 계정 warmup(사람 몫).
37. 라이브 스코어 무새로고침 갱신 (2026-06-29) — kicktalk.xyz(한국어 월드컵 컴패니언) 벤치마크 후 "살아있는 느낌" 도입. **`/api/live`**(동적 함수, `crawlLiveResults` 경량 병렬크롤=진행중·종료만, `s-maxage=30` 엣지캐시) + 클라(`ScheduleClient`) 폴링: 진행중(킥오프~예상종료+여유) 경기 있고 탭 보일 때만 45초 간격 fetch→빌드 results 위에 byKey 머지. 라이브 없으면 폴링 자체 중단. 비용 $0(캐시로 원본부하 상수화). **스케줄러(GH 30분 크롤)는 그대로 필요** — 정적HTML·SEO·영구아카이브·폴백 담당이고 `/api/live`는 그 위 휘발성 오버레이(둘은 보완관계, 대체 아님). `naverGet`에 8초 타임아웃 추가(hang 방지).
38-1. PWA 앱 설치 (2026-06-29) — 홈 화면 설치형 앱. `src/app/manifest.ts`(자동생성 `/manifest.webmanifest`, display=standalone, 색 `#0a0a0a`), `public/sw.js`(install/activate/fetch=설치조건+오프라인 폴백 `/offline`), `ServiceWorkerRegister`. **설치배너 `InstallPrompt`**=핵심설계: `beforeinstallprompt` 이벤트 의존 X(이미설치/막지운직후 이벤트 안와 배너 영영 안뜨는 문제) → **standalone 아니면(=설치안됨) 무조건 노출**. 이벤트 있으면 [설치]버튼(안드/PC 원클릭), 없으면 플랫폼별 수동안내(아이폰=공유→홈추가, 안드=메뉴⋮, PC=주소창아이콘). 닫기=sessionStorage(탭당). 문구=친근·혜택톤 기기별(설치버튼/아이폰사파리/아이폰기타/안드수동/PC). 글래스=`.liquid-glass`(완전투명 backdrop-blur). **설치형 전용**: `PullToRefresh`(맨위 당겨서 reload — 배민식 공/햅틱/콘텐츠밀어내림 시도했다 사용자 선호로 **원래 심플 인디케이터(화살표→스피너)로 복원**), `FocusRefresh`(5분이상 떠났다 복귀시 reload). **새로고침 시 인트로/ripple 스킵**: PullToRefresh가 reload 전 `sessionStorage hhs-skip-intro-once` 세팅 → head 인라인스크립트가 React보다 먼저 읽어 `html.skip-intro` 달고 CSS로 인트로 오버레이 첫페인트부터 display:none(IntroAnimation도 effect서 스킵). **흰 번쩍(검정→흰번쩍→인트로) 대응**(WebKit 재현으로 진단=HTML 로드前 웹뷰 기본 흰캔버스): ①폰트 FOUT 제거(인트로 타이틀 Pretendard→Geist, CDN Pretendard 전면제거) ②`PageTransition` pageEnter 첫로드 미적용 ③html/body/인트로 인라인 검정 ④~~`sw.js` v2 SWR(루트"/" 캐시 즉시반환)~~ **→ 2026-07-15 폐기(작업51). 재도입 금지** ⑤`color-scheme:dark`+meta ⑥`public/splash/` 아이폰11종 **단색 검정** 스플래시(로고 넣으니 2번보여 제거). 잔여 깜빡은 iOS 런치스크린→웹뷰 핸드오프(OS레벨, 웹제어 불가). 앱아이콘=로고 75%축소. 비용 $0. **iOS는 매니페스트/스플래시/아이콘·SW가 설치·갱신시점 캐싱→재설치 또는 닫았다열기 반복해야 반영.** 상세 [[project_live_lineup_features]].
38. 선발 라인업 표시 (2026-06-29) — 매치페이지에 라인업. **축구**=`/api/lineup`(네이버 `/lineup`, 포메이션+선발XI, 원정 미러링 보정으로 GK-first 통일), **야구(KBO·MLB)**=`/api/lineup-baseball`(네이버 `/preview`, KBO `fullLineUp`·MLB `batter/pitcher` 구조 달라 파서 각각→타순1~9+선발투수 공통정규화). 둘 다 클라 아일랜드 fetch(페이지 열 때 최신, 초단위 틱 X — 라인업은 경기전 확정), 데이터 없으면 섹션 숨김. `MatchResult.gameId` 추가(크롤서 수집)로 매치↔네이버 연결. 농구·배구는 미지원. 선수평점은 네이버에 없어 제외(Sofascore/Fotmob 별도소스 필요). 비용 $0.
39. 토픽 화~금 완전 자동발행 (2026-06-30) — 작업33의 검수 머지 게이트 제거(사용자 요청). `.github/workflows/auto-publish-draft.yml`: draft/* PR → `npm run build` 통과 → `gh pr ready`(루틴이 GitHub Draft로 PR 열어 머지거부 → ready 전환 필수) → squash 자동머지 → Vercel 배포. 텔레그램 성공/빌드실패 알림. 빌드게이트로 잘못된 초안이 배포(시간별 크롤 포함) 얼리는 것 방지. `notify-draft-pr.yml` 제거(대체). PR #6로 end-to-end 검증.
   - **🔴 2026-07-01 수정(작업43): `opened` 트리거가 무인 실행에서 안 먹었음.** 루틴(자동화)이 연 PR의 `pull_request:opened` 이벤트는 다른 워크플로를 트리거 못 함(GitHub 사양). 6/29 PR #6 "성공"은 그때 수동/synchronize로 돌린 거라 무인 경로가 실제 검증된 적 없었고, 7/1 첫 무인 실행(PR #7)에서 자동발행이 트리거조차 안 돼 DRAFT로 방치됨. → **`schedule` 폴링(화~금 06:40·07:10 KST) + workflow_dispatch**로 전환, 열린 `draft/*` PR 전부를 빌드게이트→ready→머지 처리. **발행 시 `content-plan.md` 큐 줄을 `[x]` 자동 처리**(중복 주제 재작성 방지 — PR #7이 이미 발행된 글 중복이었음). `pull_request` 트리거는 사람이 손댈 때용 보조로 유지.
40. 승부차기 표시 (2026-06-30) — 정규+연장 무승부 PK 경기(예: 독일 1-1 파라과이, PK 3-4)가 "1-1"로만 보이던 문제. `MatchResult.{winner,homePtScore,awayPtScore}` 추가, 네이버 detail에서 수집(목록 winner + 상세 hasPtScore/homePtScore/awayPtScore, 0-0 후 PK도 잡도록 동점+승자존재면 detail 조회). 카드·매치페이지·대진표에 "승부차기 H-A" + 승자 강조.
41. 월드컵 토너먼트 탭 (2026-06-30) — 조별리그 종료 대응. `/worldcup`에 [토너먼트]/[조별 순위] 탭(`WorldcupTabs`, 둘 다 DOM 렌더=SEO유지, 기본=토너먼트). 대진표(`TournamentBracket`)=별도 API 없이 `worldcup.json` 라운드 편성+결과 조립(32강~결승, 미정 경기 표시). 월드컵 배너 텍스트 "조별 순위"→"토너먼트".
42. 라이브 오버레이 득점자 소실 버그 수정 (2026-07-01) — 종료 경기 점수는 뜨는데 득점자가 사라지던 문제. 원인: `crawlLiveResults`가 종료(비-PK) 축구 경기를 골 없이 byKey에 담고, 클라(`ScheduleClient`) 머지가 `{...build, ...live}`로 **키 단위 통째 덮어쓰기**를 해 빌드 데이터의 goals를 지움(라이브 폴링 도는 동안만 발생=헷갈림). 수정: ①`crawlLiveResults`가 골 있는 축구 경기는 **종료 경기도** 상세 조회 ②클라 머지를 **키 단위 필드 병합**(라이브에 없는 골·승부차기 필드는 빌드 값 보존). 데이터는 정상이었고 표시 로직 문제였음.
43. 토픽 자동발행 트리거 수정 (2026-07-01) — 작업39 참조(schedule 폴링 전환 + 큐 [x] 자동). 6:35 "클로드 알림"은 claude.ai 루틴 자체 완료 알림이라 레포로 못 끔(claude.ai 루틴 설정에서 꺼야 함).
45. 월드컵 토너먼트 라운드별 편성글 자동 생성·발행 (2026-07-03) — 그동안 "결과·대진 반영"이라 사람 수동으로 뺐던 라운드글(16강·8강·4강·3·4위전·결승)을 데이터 기반 자동화. **LLM 미사용**, `worldcup.json`으로 사람 톤(guide-style) 템플릿 채움=**표+문장 둘 다**. 순수로직 `src/lib/guides/worldcup-round.ts`(`selectTargetRounds`=발행 창[첫경기 D-2~마지막경기] 열린 라운드 **전부**, 32강 제외 / `buildArticle` / `refreshArticle`=마커 `<!-- wc:data -->` 구간만 갱신·도입/마무리 보존) + 유닛테스트 13개 + 스크립트 `gen:worldcup-round` + 워크플로 `worldcup-round-article.yml`(매일 08:20 KST, 빌드게이트→main 직접커밋→텔레그램). **미정 대진은 "미정 vs 스페인, 상대는 32강 결과로 확정" 식 정직 처리**(팀명 추측 X), 앞 라운드 결과 나오는 대로 표만 자동 갱신. `selectTargetRounds`가 창 열린 라운드를 다 처리하는 이유=단일경기 결승(7/20 04:00)이 3·4위전(7/19)에 밀려 경기 뒤에 뜨던 버그 수정→각 라운드 제 D-2 발행(16강 7/3·8강 7/8·4강 7/13·3·4위전 7/17·결승 7/18). 오늘 16강 첫 발행. **content-plan '일정 고정' 섹션=이제 수동 아닌 자동**, '자동 휴무일'을 실제 라운드글 화~금 발행일(7/8·7/17)에 재정렬(에버그린 루틴과 이중발행/빈날 방지). 상세 [[project_content_engine]].
44. 성능·접근성·버그 개선 배치 (2026-07-01) — 코드 감사 후 안전·고가치 항목 처리. **성능**: 인트로 엠블럼 PNG→WebP(298→117KB, preload 메인 한정), `/api/live` 상세 pLimit 병렬화, 홈 teamRecords를 표시 리그로 prune, 크롤러 매핑 중복제거+병렬화(`mapGameToResult`/`fillDetails`, crawlAll·Live 공용 — `crawl:results` 실측 검증). **버그**: `getTodayString`/`getUpcomingDates` KST 고정(서버UTC↔클라KST 어긋나 기본날짜 오선택+hydration mismatch 나던 것), emblem·standings naverGet 8초 타임아웃, 크롤 워크플로 push 재시도+crawl.yml concurrency. **접근성/UX**: 핀치줌 차단 해제(maximumScale 제거), 전역 :focus-visible 포커스링 복원, 안내모달 role/aria/Escape, archive 로드실패 에러상태+재시도, 검색 aria-label, 터치타겟·색대비 상향. **의도적 미실행(이득<위험)**: A3(match 번들, 저트래픽·배포트레이스 위험) · A6(쿠팡 JSON 지연) · C3(크롤러 fetch헬퍼/SPORT_MAP 통합, 순수 코드정리). **남은 유일 고가치 = D8 매치별 동적 OG 이미지**(공유 CTR↑=유입 병목에 직접 작용, 위험 낮음·작업량 L).

46. 매치 동적 OG + SEO 마감 (2026-07-04) — **매치별 동적 OG 이미지**(작업목록 D8 완료): `src/app/match/[slug]/opengraph-image.tsx`(next/og). 팀명·리그·일시·플랫폼 + 한국어/현지 해설 뱃지 카드로 og-default 고정 대체 → 공유 CTR. **폰트/로고는 public에서 HTTPS fetch**(fs+outputFileTracingIncludes는 Vercel 서버리스 번들에 파일 누락으로 500 나서 폐기), satori는 `radial-gradient(circle at ...)` 문법만 됨. match generateMetadata의 정적 og-default images 제거 → 파일 컨벤션이 og:image 주입. **주의: next/og OG는 이 Windows+Node24 로컬에서 렌더 불가(@vercel/og 기본폰트 경로 버그) → 배포 후 라이브로 검증**([[vercel-og-live-verify]]). 부수: `league/[slug]`·`platform/[slug]`에 BreadcrumbList 추가(공용 `buildBreadcrumbLd`). **guide-style.md 휴머나이저 심화 규칙**(글마다 찍어낸 틀 반복 제거 — 구조/오프너/클로저 변주, 출고 전 셀프체크) → 향후 자동초안 반영([[topic-humanizer-followup]]). 커밋 c0e4ff5·ada9e19·ac99bb8.

47. 주간 글감 루틴 뉴스화 + 고정 발행일 + 휴머나이저 표준 (2026-07-06) — **①주간 글감 루틴 전면 개편**(claude.ai `trig_01M1GZxhpUmur3nkQv6nkj5R`): 기존 "밍밍한 에버그린"이 클릭 안 돼서 **뉴스 역산** 방식으로 전환(WebSearch 도구 추가, 매주 이적·빅매치·중계권·코리안리거 뉴스 검색→"언제/어디서/한국어해설/무료" 앵글). 월드컵 끝나도 영구 원칙. 이슈 = 📅예정 발행일정(날짜순) + 💡글감10(🔴만, 근거텍스트 없음). **②고정 발행일 메커니즘**: content-plan.md 큐 줄에 `(고정: YYYY-MM-DD)` → 평일 자동초안 루틴(`trig_01BDiRqe`)이 오늘 고정 항목을 섹션·순서 무관 최우선 작성, 없으면 순차. 고정은 안 밀리고 순차 글이 밀림. 주간 루프=월 이슈→사용자가 며칠 고정/뒤로 지정→내가 content-plan 편집. **③발행글 표준**: 전부 `humanizer` 스킬 통과 + 블로그형 + 900~1400자(guide-style.md 분량 상향). 내 세션 직접 발행글은 스킬 실제 로드. **주의: 루틴이 대진 라운드 라벨 틀릴 수 있음**(포르투갈vs스페인을 8강이라 했으나 실제 16강 — worldcup.json으로 재확인). 첫 발행: `/guide/worldcup-r16-portugal-spain`(7/7 16강). 상세 [[project-content-engine]]·[[feedback-guide-writing]].

48. 하이라이트 유튜브 자동연결 가동 (2026-07-07) — `YOUTUBE_API_KEY` 등록으로 파이프라인 실가동. **리그→공식채널 고정 매핑**(`src/lib/highlights/youtube.ts`): KBO→TVING SPORTS `UC8JtQf77wqhVpOQ8Cze8JjA` / 월드컵→JTBC Sports `UCTdZyOFVzontd9MZOJDg8Qw` / MLB→SPOTV `UCtm_QoN2SIxwCE-59shX7Qg`. 대상 축구 전체+KBO+MLB. **오매칭 방지 규칙(실측 기반, 완화 금지)**: ①채널 스코프+두 팀 모두 제목 언급(한 팀만 요구 시 2019 핸드볼이 잡힘) ②`publishedAfter`=경기일-1일 ③SPOTV 제목 `(MM.DD)`=KST 경기일 필수 일치(MLB 연전 전날 영상 방지) ④첫 결과 폴백 금지 — 업로드 전엔 null, 매시 크롤 재시도가 의도된 동작 ⑤런당 검색 25건 캡(쿼터). SPOTV는 주요 경기만 업로드 → 다수 경기 빈 게 정상. 테스트 10건(`npm run test:highlights`). 7/6 경기 수동 검증 5건 반영. **카드 UI 개편 동반**: 플랫폼 뱃지 상단(상태뱃지 왼쪽), 하이라이트는 하단 중앙 흰 버튼(유튜브 로고+2배 폭), 카드 상하 여백 2배. **남은 확인**: KBO(티빙) 첫 실전, 채움율 낮으면 maxResults 5→10. 별건 발견: SPOTV(TV) 행 팀명 축약("미네소타")으로 스코어 자체가 안 붙는 alias 이슈.
49. 성능·CI 소배치 (2026-07-07) — 홈 클라 직렬화 results prune(과거 비월드컵 제거+디버그 배열 비움, HTML 530→504KB, 아카이브 누적 증가 차단), 홈 JSON-LD competitor 제거(performer와 중복), 매치 OG의 schedule-archive(366KB) 정적 import → 못 찾은 과거 경기만 public HTTPS fetch, `auto-publish-draft`·`worldcup-round-article` 워크플로 `fetch-depth: 0→1`(팩 620MB 풀클론 제거).
50. fadeby 전자책 프로모 배너 (2026-07-14) — 자매 프로젝트 fadeby 시집 『현재가 없는 사람들에게』 홍보 배너를 메인 상단(월드컵 배너 자리)에 게시. `src/app/_components/EbookBanner.tsx`: 표지 유화 `public/ebook-banner.jpg`(세로 900×1351)를 배너 전체 full-bleed 배경(`object-cover`, `objectPosition:center 55%`)으로 깔고 좌측 어둠 베일 + **볼드 Pretendard 인용구** 오버레이 + 크림 알약 CTA "지금 읽어 보기"(데스크톱 우측 하단 `absolute bottom-6 right-8`, 모바일 하단 인라인). 링크 `https://fadeby.vercel.app` 새 탭. **폰트=Pretendard**: `layout.tsx` localFont로 `public/fonts/Pretendard-{Regular,Bold}.otf` 로드(`--font-pretendard`, `preload:false`+`display:swap` — 배너 한 곳만 써 전 페이지 블로킹/인트로 흰번쩍 무관). **인용구 매일 순환**: `fadeby/generated/ebook/book.json`(정본 119편)에서 **3줄·각 줄 16자 이내**로 추린 **72편**을 `src/data/ebook-quotes.json` 스냅샷 → KST 날짜 인덱스(`floor((now+9h)/86400000) % length`)로 매일 하나. SSR 0번 고정 후 `useEffect` 교체(hydration mismatch 없음, 리빌드 불필요). 시 `\n`은 `whitespace-pre-line` + `line-clamp-3` 안전망. **🔴 필터 핵심 = 줄 수만이 아니라 각 줄 길이 ≤16자**(배너 폭 고정이라 긴 줄이 가로 wrap돼 4줄로 넘치면 CTA 잘림 — 초기 "총 44자" 필터로 깨졌던 것 수정). **메인 슬롯 `ScheduleClient.tsx`의 WorldCupBanner→EbookBanner 대체**(월드컵 배너는 `/worldcup`·WorldCupView엔 유지). **주의: quotes는 book.json 스냅샷 — fadeby 시가 바뀌면 자동 동기화 X, 재추출 필요**(상세 [[project-ebook-banner]]). 커밋 ea93981 외 디자인 반복(1a84efd 등).

51. SW 루트 캐시 폐기 + 홈 정적화 + 인트로 로드 동기화 (2026-07-15) — 사용자 신고 2건("첫 진입에 인트로 없이 배너가 확대돼 나옴", "옛 월드컵 배너가 나오고 새로고침해야 바뀜")이 **한 결함에서 나옴**: 작업38-1의 `sw.js` v2 루트 SWR이 `cached ||`로 캐시본을 무조건 우선 반환 → HTML은 빌드마다 바뀌는 `/_next/static/<buildId>/`를 참조하므로 배포 직후 첫 로드에 ①옛 배너·옛 편성표 ②옛 청크 404 시 CSS/JS 통째 누락 → Tailwind 클래스에 의존하는 인트로(`fixed inset-0`)가 화면을 못 덮고 `next/image fill` 배너가 전면 확대. 7/14 배너 교체가 그 조건이었음. **홈은 매시 크롤로 리빌드돼 HTML 캐시는 항상 stale이 된다.**
    - **`sw.js` v3**: 캐시를 오프라인 폴백 전용으로 환원(HTML 캐시 0), `activate`가 v2 캐시 삭제, 등록에 `updateViaCache:"none"`. **기존 방문자는 옛 SW가 살아있어 다음 접속 1회는 옛 화면 → 그때 v3 교체 → 이후 정상**(SW 특성, 우회 불가).
    - **흰 번쩍 근본 원인은 따로 있었음**: 홈이 `searchParams`를 서버에서 읽어 App Router 규칙상 **동적 렌더로 강등** → `private, no-cache, no-store` + `X-Vercel-Cache: MISS` = CDN 캐시 완전 꺼짐, 매 요청 함수 실행 → TTFB가 첫 페인트 지연. SWR은 그 증상을 덮으려던 것. **해결 = `searchParams` 제거 + `export const revalidate = 60`**, 딥링크(`?sport=`·`?platform=`·`?comm=`)는 `ScheduleClient`가 마운트 후 `location.search`로 적용(내부 이동 링크 전용·sitemap에 없어 색인 영향 0). `?date=`는 middleware가 301로 떼어내 서버에 도달 못 하던 죽은 코드라 제거. **데이터는 배포 번들 안에 있어 동적 렌더의 신선도 이득은 0이었음.** 검증: `X-Vercel-Cache: HIT`+`Age` 증가, SSR 출력(인트로1·카드91·SportsEvent 100) 유지.
    - **인트로**: 7×3 고정 그리드 시도 → 사용자가 별로라 해서 **3열 티커로 복귀**. 대신 팝인만 제거 — 21개 `decode()` 완료 후 한 번에 페이드인, `animationPlayState`로 준비 전엔 0지점 정지(숨기기만 하면 그 사이 애니메이션이 흘러가 중간부터 시작). 1200ms 상한. 로고는 이미 로컬 WebP 117KB(개당 5.6KB)라 **용량은 병목이 아니었음**.
    - 커밋 `2e0a07d`·`d7c34b7`·`20edc08`·`7beb93a`. 상세 [[project_live_lineup_features]].
52. 🔴 `/api/live`가 하루 종일 옛 스냅샷을 내보내던 버그 (2026-07-15, 커밋 `e2f8d61`) — 끝난 경기(프랑스 0-2 스페인, 04:00 KST)가 11시 넘도록 "후반 2분 0-1 진행중"으로 표시. **데이터는 다 정상이었고 `/api/live`만 틀렸음**: 네이버 원본=`RESULT`/0-2, `results.json`(매시 GH Actions 크롤)=finished 0-2, 배포된 정적 HTML=종료로 정상 렌더. 클라가 `/api/live`를 빌드 데이터 위에 머지하므로 정확한 종료 데이터가 옛 진행중 상태로 덮인 것.
    - **원인**: `naverGet`의 `fetch`에 `cache` 옵션이 없어 **Next.js Data Cache**가 응답을 붙잡음. `dateRange()`의 from/to가 `toYmd`(KST)라 **URL이 KST 하루 내내 고정**(`fromDate=2026-07-14&toDate=2026-07-16`) → 그날 첫 폴링(04:50 KST, 경기 진행중) 응답이 캐시돼 하루 종일 재생. 라우트의 `dynamic="force-dynamic"`은 **라이브러리 내부 fetch까지 막지 못함**. `period`가 `"후반 2'"`(=`g.statusInfo`)인 것도 그 시각 스냅샷과 일치.
    - **피해 양방향**: 끝난 경기가 진행중으로 남는 것 + 그 시점 이후 시작한 경기가 라이브에 아예 안 뜨는 것(수정 후 MLB 올스타전 `live 0-3 6회말`이 새로 나타남). 구조상 **한 번 캐시되면 그날 통째로 얼어붙음**. 매일 그랬는지는 미확인(캐시 축출 편차).
    - **수정**: `naverGet`에 `cache: "no-store"`(핵심). `/api/lineup`·`/api/lineup-baseball`도 같은 부류라 선제 차단(미발표 상태 고정 방지). `/api/emblem`은 immutable 로고라 제외. `src/lib/crawlers/*`는 GH Actions(tsx) 전용이라 Next 캐시 무관.
    - **교훈: Vercel(Next 런타임)에서 도는 fetch는 `cache` 옵션을 반드시 명시할 것.** `force-dynamic`을 믿지 말 것. 신선도는 응답의 `s-maxage`(엣지 캐시)로만 제어.
    - **재발 방지 = 문서가 아니라 가드(커밋 `a89e33a`).** `src/lib/fetch-cache-guard.test.ts`(`npm run test:fetch-cache`)가 **src/app에서 전이적으로 도달 가능한 서버 파일의 GET fetch에 `cache`/`next` 옵션이 없으면 실패**시킴. "use client"·비-GET은 제외, 예외는 fetch 위 5줄 안에 `fetch-cache-ok: <이유>` 주석. **옵션은 호출부에 인라인해야 함**(정적 스캐너라 변수 참조는 못 봄). 스캐너 자체가 깨지는 회귀도 잡음(도달 파일 수·핵심 파일 존재 검증 + 위반 픽스처). 오늘 버그를 되돌려 `fail 1` 나는 것 실증함.
    - **가드가 즉시 더 잡은 것**: `opengraph-image`의 폰트2+로고(→`next.revalidate=86400`. Data Cache는 배포 간 유지라 `force-cache`면 로고 교체가 영구히 안 먹음), `schedule-archive.json`(→`revalidate=3600`), `/api/emblem`(→`no-store`. 라우트가 이미 1년 immutable로 CDN 캐시하니 이미지 바이트 이중 적재 불필요).
    - **CI 신설(`.github/workflows/test.yml`)** — 그동안 **코드 푸시에 도는 CI가 아예 없었음**(Vercel은 빌드만, `auto-publish-draft`의 빌드 게이트는 마크다운 초안 경로 전용). 이제 코드 변경 push/PR에서 `tsc` + 테스트 68건(fetch-cache 2·worldcup-round 13·starters 17·highlights 10·tiktok-caption 5·idea-dupes 11·naver-news 10). 매시 크롤이 `src/data`만 바꾸는 커밋엔 `paths` 필터로 안 걸림.

53. 인스타 저녁 게시 전멸 → Meta 일시 장애 내성 강화 (2026-07-19, 커밋 `8a901981`) — 7/19 저녁 워크플로우에서 캐러셀·릴스·스토리 3종 전부 실패(유튜브·틱톡은 성공). **원인 = 우리 버그 아님**: Meta API 쪽 일시 장애(`code=2, is_transient:true`)가 ~5분 지속됐는데 재시도 예산이 고정 15s×5(~75s)뿐이라 못 버팀. 캐러셀은 컨테이너 5개 다 멀쩡했는데 **상태 조회 호출 자체**가 code=2만 돌려줘 60s 폴링 예산 소진으로 사망. **수정**: ①`postMedia` 재시도 8회+지수 백오프(최대 120s, 총 ~10분 커버) ②`waitForFinished`가 is_transient 조회 실패를 폴링 예산과 별도 카운터(30회×10s)로 대기 ③`publish`도 is_transient 재시도 ④**댓글 실패 비치명화**(게시 완료 후 댓글에서 exit 1 → 재실행 시 중복 게시되는 경로 차단) ⑤워크플로 `instagram_only` 입력 신설(아침·저녁 둘 다) — **부분 실패 시 전체 재실행하면 유튜브·틱톡이 중복 게시된다.** (🔴 `instagram_only`·`skip_instagram` 은 2026-08-02 작업76에서 **제거**됐다. 지금은 채널을 직접 고른다: `gh workflow run instagram.yml -f only=carousel,reel,story`) 당일 7/20(결승 전야) 게시분은 이 방법으로 재게시 완료(3종 Media ID 확인).
54. 틱톡 0조회수 대응 — 캡션 스팸 신호 제거 (2026-07-19) — @hanhaeseol 몇 주째 조회수 0. 진단: 업로드·privacy는 정상(`PUBLIC_TO_EVERYONE` 허용목록 확인, 심사 통과 상태) → **틱톡 "비독창적/저품질 → FYP 추천 부적격" 분류가 유력**(정확히 0 = 추천 배포 자체가 안 됨). 코드로 잡을 수 있는 스팸 신호 3종 제거: ①캡션 내 생 URL(클릭 불가+홍보 신호) ②해시태그 13개 도배(#fyp #추천 포함) ③매일 동일 템플릿 문장. **새 `src/lib/tiktok-caption.ts`**: IG 캡션 재사용 중단, 첫 줄 후킹 5종 날짜 순환(viral-hooks 원칙) + 매치 라인 + CTA "'한해설' 검색"(URL 없음) + 매치 기반 태그 5개만. `is_aigc: true`는 유지(미표기 적발 시 -73% 도달 페널티가 더 큼, 선제 라벨은 페널티 없음 — 조사 결과). 가드 테스트 `test:tiktok-caption` 5건(URL 금지·태그 ≤8·도배 태그 금지) CI 편입. **코드로 안 되는 남은 것(사람 몫)**: 앱에서 설정→계정 상태 + 영상별 "추천 부적격" 표시 확인 → 있으면 이의신청, 계정 warmup(실사용). 다음 코드 레버 = 영상 독창성(보이스오버/TTS, AI컷→실사) — 캡션 개선 후 1~2주 추이 보고 판단.

55. 글감 파이프라인 뉴스화 + 중복 가드 (2026-07-20) — 주간 글감 루틴의 두 결함을 코드로 막음. **①글감 근거를 네이버 뉴스 API로 교체**: 루틴이 WebSearch로 글감을 뽑아 발행일을 모른 채 이미 끝난 이벤트를 냄(7/12 이슈 #16 = 끝난 MLB 올스타전). `src/lib/news/naver-news.ts` + `gen-news-digest.ts` → `docs/news-digest.md`, 워크플로 `news-digest.yml`(매일 06:00 KST, 월요일 루틴 06:30 직전). 엔드포인트 `https://naverapihub.apigw.ntruss.com/search/v1/news`(NAVER Cloud **API HUB** — 구 developers.naver.com/openapi.naver.com 아님), 헤더 `X-NCP-APIGW-API-KEY-ID`/`X-NCP-APIGW-API-KEY`, 시크릿 `NAVER_API_KEY_ID`/`NAVER_API_KEY`, 무료 25,000건/일. **점수 규칙이 핵심**: 가점만 두면 `중계권`·`티빙` 단어를 가진 **미디어 산업 기사**(중앙일보 도산·KBS 적자·CJ ENM 실적)가 상위권을 다 먹음 — 실측으로 확인 후 스포츠 신호 필수 + 산업/연예 기사 배제 + **키워드당 상위 2건 제한**(같은 사건 매체별 3연속 방지) 추가. 키워드도 "스포츠 중계권" 같은 산업어 → "쿠팡플레이 축구"·"KBO 후반기" 같은 팬 대상어로 교체. **②이슈 중복 자동 검사**: 루틴이 content-plan.md도 guides도 안 읽어 이미 큐에 있는 주제를 재제안(7/19 이슈 #20에서 3건). `src/lib/guides/idea-dupes.ts` + `notify-ideas.yml`이 이슈 코멘트 + 텔레그램에 경고(게이트 아님, 경고만). **한국어 조사는 접두 매칭으로 처리 — 조사를 떼면 `쇼헤이`→`쇼헤`, `쿠팡플레이`→`쿠팡플레`로 고유명사가 깎임(실제로 겪고 폐기).** slug 토큰은 제목보다 2배 가중(주제 키라서). **③루틴 프롬프트 교체**(`trig_01M1GZxh`): 다이제스트 우선 + 이슈에 **추천 5개를 발행일까지 붙여** 내도록 → 사람은 승인만. 테스트 21건(idea-dupes 11·naver-news 10) CI 편입. **발행 편수는 그대로 주 5편** — 20편 발행에 일 110명이라 병목이 편수가 아니라 편당 유입이고, GSC로 편당 유입을 본 적이 없어 늘릴 근거가 없음.

56. 문체 린터 + 발행 게이트 (2026-07-20) — 사용자가 "글이 AI 같다"고 지적. `docs/guide-style.md`에 규칙이 58줄이나 있었는데도 초안이 **규칙을 형식으로만 충족**하고 있었음: "리듬 섞어라" → `이번엔 달라요.` 한 줄 문단을 기계 삽입, "표 1개 권장" → 모든 글에 9행 명세표 정확히 하나, "의견 넣어라" → `기대되는 게 사실이에요`(감정의 주어 없음). **부탁 대신 검사로 막음.** `src/lib/guides/style-lint.ts`(`npm run lint:guides`) — 줄표·굽은따옴표·이모지 소제목·라벨 소제목(`### 시청 조건`)·정형 오프너/클로저·주어 없는 감정·표 2개 이상 = 오류, 문단 길이 균일·종결어미 단조 = 경고. `auto-publish-draft.yml`이 **PR이 추가한 글만 검사해 오류면 머지 거부**(기존 발행글은 미검사). **실측: 발행글 20편 중 9편이 `한해설에서 확인하세요` 변주로 끝나고 있었음** — 묶어 읽으면 기계 티가 나던 정체. `guide-style.md`에 우리 글에서 뽑은 나쁨/좋음 예시 섹션 추가(추상 규칙보다 예시가 먹힘). `.claude/skills/hanhaeseol-writing` 신설 — 로컬 세션이 팩트확인→초안→humanizer 스킬→린터 순서를 밟게. **새 글쓰기 플러그인은 설치 안 함**: 마켓플레이스 5개에 블로그용이 없고, marketing-skills의 copywriting/copy-editing은 전환 카피용이라 블로그에 쓰면 광고글이 됨.

57. 구글 디스커버 + 소셜 실적 확인 (2026-07-20) — 둘 다 "만드는 게 아니라 켜는 것". **①디스커버**: `max-image-preview:large`가 없어 후보에서 아예 빠져 있었음(`layout.tsx` googleBot 지시자 추가). 가이드 20편이 전부 같은 `og-default.png`를 쓰고 있어 **글마다 고유 OG 카드** 생성(`guide/[slug]/opengraph-image.tsx`, match와 같은 HTTPS 에셋 패턴 — fs로 읽으면 서버리스 번들에서 500). **②소셜 실적**(`social-stats.ts` + `social-stats.yml` 주간+수동, 텔레그램): 하루 2회씩 몇 주를 게시하면서 조회수를 한 번도 안 봤었음. **결과: 유튜브 누적 4.8만 조회·최근 15개 중앙값 226·구독자 10명(일 500회 노출 = 사이트 유입의 5배인데 전환 0), 인스타 게시물 150개에 팔로워 3명, 틱톡은 API로 읽기 불가**(우리 토큰 스코프가 `video.publish`/`video.upload`뿐 — 조회수는 `video.list` 재인증 필요). **유튜브에 같은 제목 영상이 매일 2개씩 중복 게시되고 있음**(아침·저녁 세트). **판단: 쇼츠는 외부 링크 클릭이 구조적으로 안 되고 브랜드 검색도 3개월에 2회뿐이라, 소셜을 키워 사이트 유입으로 만드는 경로는 사실상 막혀 있음.**

58. 🔴 GSC 전수 분석 → 팀 페이지 신설 (2026-07-20) — **오늘 제일 큰 발견.** 3개월 GSC: 총 클릭 67(하루 0.7), **구글은 전체 유입의 1%**(GA 일 110명·네이버 78%). **①매치 페이지 1,330개가 노출 0** — 사이트맵 1,396개 중 1,330개가 매치인데 노출이 잡힌 40개 URL에 하나도 없음. 원인 셋: 고아(홈에서 18개·리그에서 5개만 링크), 수명이 하루(경기 끝나면 수요 소멸), 네이버 스포츠와 정면 경쟁. **②가이드 20편도 사실상 0** — 목록에 2편만, 그것도 0클릭. **③실제로 먹는 건 편성표**: `/platform/coupang-play` 26클릭·CTR 19.85%·순위 5.66(쿠팡이 공개 편성표를 안 내놔 생긴 빈자리). `프로야구 순위` 계열은 노출 많지만 40~90위로 네이버에 안 됨 — **버릴 자리**. **④kicktalk.xyz 대조가 가정을 뒤집음**: URL 161개·글 6편으로 애드센스 승인. 우리는 1,396개·20편으로 4차 거절. **양이 문제가 아니라 지배적 페이지 타입의 모양이 문제**(우리 매치 페이지는 같은 문장을 변수만 바꿔 두 번 반복 + `아스날는 시즌 0승 0패`). **4차 거절 후 "사람이 쓴 글을 늘린다"는 처방이 방향을 잘못 잡은 것으로 보임.**
    - **팀 페이지 신설**(`/team/[slug]`, `src/lib/teams.ts`): 매치와 달리 **시즌 내내 수요가 붙는 상시 엔티티**. 85개(KBO 10·MLB 30·MLS 16·K리그 12·K리그2 17). **자격 게이트 2개 — 둘 다 매치 페이지 실패에서 나옴**: ①경기를 치른 팀만(개막 전 유럽 138팀 제외, 전부 0승 0패라 그대로 뽑으면 빈 페이지 138개) ②국내 중계 기록이 있는 팀만(MLS 14팀 제외). **유럽은 개막하면 자동 편입.**
    - 내용: 지표 타일(순위·전적·승률/승점·득실차/게임차), **홈·원정 성적**(순위표엔 없는 값 — 우리 결과로 직접 계산), **플랫폼별 경기 수 막대**(티빙 54·tvN 16… "어디서 보나"의 정량 답), 리그 순위표 ±2위(각 행이 팀 페이지로), 경기는 **메인과 같은 `ScheduleCard`**로 날짜별 그룹. 본문 1,536자(kicktalk 1,171자 상회).
    - **진입 경로**: 매치 페이지 엠블럼 아래 `팀 상세정보` 알약 태그 + 홈 "팀별 중계 일정" 블록. **팀 페이지가 없으면 태그·링크를 아예 안 보여줌**(홈 85링크 전부 실제 페이지 있음을 빌드로 검증). 고아 상태로 태어나지 않게 하는 게 목적.
    - **`src/lib/josa.ts` 신설** — 템플릿에 조사를 고정해 `아스날는`·`선두 서울와`가 나오던 것. 받침 판정으로 고름(영문은 받침 없는 쪽, 숫자는 읽는 소리). 매치 페이지 빌드 결과 186문장 전수 검사 0건 오류.
    - **선수 페이지는 안 만듦(2026-08 이후 재검토)**: 득점자 288명 중 2골 이상이 85명이고 상위가 전부 끝난 월드컵 선수. 정작 검색되는 **손흥민 1골·김민재 1골·이강인 0·이정후 0**이고 야구는 선수 기록 자체가 없음. 지금 만들면 얇은 페이지 288개를 추가하는 셈.
    - 상세 계획은 `docs/growth-plan.md`.

59. 🔴 네이버 서치어드바이저 첫 확인 → 오늘 판단 여럿 뒤집힘 (2026-07-20) — 유입의 78%인 네이버를 처음 열어봤고, **작업58의 전제가 부분적으로 틀렸음이 드러남.**
    - **규모**: 네이버 90일 노출 **366.2만**·클릭 **3,500**·CTR 0.1% / 구글 3개월 노출 837·클릭 67. **네이버 노출이 구글의 4,374배.** 그날 오전 전략을 구글 데이터(전체 노출의 0.02%)로 세웠던 것.
    - **CTR 편차가 핵심**: `sbs 스포츠 야구 해설 일정` 23.6%(407노출) · `프로야구 편성표` 23%(269) · `쿠팡플레이 편성표` 17.8% · `스포티비2 야구 해설` 11.6% ↔ `/standings/kbo` **108.9만 노출에 64클릭(0%)** · `2026 프로야구 순위` 45.7만 노출 39클릭. **"편성표·해설"은 네이버가 답 못 하는 질문이라 우리가 이기고, "순위"는 네이버가 자체 위젯을 최상단에 박아 위치가 구조적으로 밀림**(제목 고쳐도 한계). 순위 페이지는 **삭제가 아니라 추가 투자만 중단**(유지비 0, 노출 108만).
    - **뒤집힌 판단 둘**: ①"해설 클러스터는 노출 20회라 작다"(구글 기준) → 네이버에선 CTR 최상위 ②"매치 페이지는 죽었다"(구글 노출 0) → 네이버에선 매치 한 장이 **41.4만 노출·49클릭**.
    - **대응 1 — `/commentary` 신설**: 7일치 한국어 해설 경기 + 채널별 집계(3,058자). 홈·전역 푸터에서 링크. 플랫폼 10개 `keywords`에 해설 계열 추가(**그전까진 해설 키워드가 하나도 없었음** — 23.6% CTR이 타게팅 없이 잡힌 것).
    - **대응 2 — 색인 게이트 반전(`isRichMatch`)**: 기존 기준이 "인사이트 or 최종 스코어"라 **경기가 끝난 뒤에야 색인**됐는데 검색 수요는 경기 전~당일에 몰림(`2026년 07월 16일 kia 타이거즈 ssg 랜더스` 단일 쿼리 14.7만 노출). **예정 경기(오늘 이후)를 색인 대상으로 추가.** 근거: 그 페이지들 실측 1,090~2,159자로 kicktalk(1,171자)보다 두꺼움. 지난 날짜인데 스코어 없는 것(수집 실패·취소)만 계속 제외. 사이트맵 1,396→**1,514**, prerender 246개 중 noindex 3개.
    - **사이트 진단**: 색인 **880**, 색인제외 **440**(meta robots = 우리 정책), 수집제한 4, SEO 이슈 0. 색인제외가 200→440으로 증가 중이었음 → 위 게이트 반전으로 감소 예상.
    - **다운로드 시간 2배 조사(같은 날 처리)**: 캐시 warm이면 `/league/kbo` TTFB 0.13초로 서버는 빠름. 느린 건 **cold 요청 + 페이지 무게**였음. 그 페이지가 **925KB**였는데, 리그 페이지가 경기가 아니라 **편성 행 단위로 카드를 그려** KBO 30경기가 카드 60장이었음(카드마다 최근5경기 뱃지 20개). 리그 페이지엔 채널 필터가 없어 반복이 무의미했음. 경기 단위로 접고 채널을 한 줄에 합쳐 **925KB → 559KB, 카드 60 → 30**. 여기서도 시각을 키에 넣어 SPOTV(18:15 사전방송)와 티빙(18:30)이 갈리는 함정에 한 번 걸림(팀 페이지와 동일). **7/06 인과는 미증명** — 그 주에 하이라이트 기능·카드 UI 개편이 같이 나갔고 둘 다 카드당 마크업을 늘림.
    - **관측 지표(2~4주 뒤)**: ①색인 수 880 → 증가하는지 ②해설 쿼리 노출 407 → 오르는지 ③`/team/` 노출이 잡히는지.

60. 좌측 쿠팡 사이드 배너 → 채운 프로모 교체 (2026-07-24, 커밋 `b7ef5aaa`) — 메인 XL(≥1280px) **좌측** 쿠팡 aside(상품 2카드)를 자매 프로젝트 **채운**(chaeun.haeseol.com, 사주 오행 배경화면) 세로 배너로 대체. 우측 aside는 쿠팡 유지, 상단 fadeby 배너(작업50)도 유지. `src/app/_components/ChaeunSideBanner.tsx`(124×500), `CoupangBanners.tsx`의 `CoupangSideBanners` 좌측만 교체(우측 `useShuffledProducts(2)`). **🔴 브랜드 요소는 창작 금지, 채운 원본 이식**: 인장 = 채운 `.brand-seal`(`chaeun/app/detail/detail.css`) 그대로 — 주홍 `#b23a2e` 낙관 + 흰 `彩運` 세로 스택 + 흰 안쪽 테두리 + `rotate(-5deg)`. 폰트도 동일 `Noto Serif KR`(`layout.tsx` next/font/google `--font-serif-kr`, preload:false·swap — 배너 전용이라 메인 페인트 영향 0, 실제 로드 검증). **연꽃 = `public/chaeun-flower.jpg`**: 채운 `flower-og.jpg`(1600×1203)를 sharp로 세로 크롭(`extract left545 top120 w520 h1083`) → **확대 절대 금지**(landscape를 세로 박스에 cover하면 가운데만 확대돼 사용자가 싫어함), `object-contain`+위쪽 하늘을 잉크(`#0b0b0c`)로 그라데이션 seamless 연결. CTA "내 기운 보기"(채운 카피 통일)는 연꽃 아래 바위 위. 세로쓰기 태그라인(`vertical-lr` 좌→우) "오행으로 채우는 / 나만의 배경화면". **채운 시가·이미지 바뀌면 스냅샷이라 재크롭 필요.** 상세 [[project-chaeun-banner]].

61. 주간 글감 루틴·텔레그램 알림 수정 + 구글 비용 진단 (2026-07-27) — **①notify-ideas 텔레그램 무성 실패 수정**(커밋 `1127958d`): 주간 글감 이슈(#20·#25) 알림이 안 왔음. 원인 = 이슈 본문(예정일정+추천5+글감10)이 텔레그램 4096자 한계 초과 → `sendMessage` 400 `"message is too long"`인데 `curl -s`라 워크플로는 success. 수정 = 3500자 청크(줄 경계 보존) 분할 전송 + 각 응답 `"ok":true` 검사(실패 시 `exit 1`). **`workflow_dispatch(issue_number)` 재전송 경로 신설** — 지난 이슈 재발화용(`issues:opened`만으론 과거 이슈 못 쏨), `gh`로 본문 가져와 이벤트/수동 공통 처리. 무성 실패 복구는 `gh workflow run notify-ideas.yml -f issue_number=N`. **②글감 루틴 요일 밀림 수정**(claude.ai `trig_01M1GZxh` 프롬프트, git 아님): 이슈 #25가 예정일정·추천 요일을 전부 하루씩 밀려 매김(07-29를 화로, 실제 수 → 토요일에 글 배치됨). 프롬프트에 **요일은 반드시 `TZ=Asia/Seoul date -d '날짜' +%a`로 계산, 손 추측 금지 + 자동 발행은 화~금뿐(토·일 배치 금지)** 규칙 3곳 삽입. 다음 실행(08-03 월)부터 적용. content-plan은 #25 추천 5개를 요일 검증된 날짜로 반영(황인범은 7/27 수동 발행, 나머지 1→3→4→5 순 큐 앞으로). **③구글 클라우드 비용 진단**: 7/2 1,504원 = 6월 Gemini Search grounding 사용분(후불). 유일 유료점이 grounding(번역·유튜브는 무료). 사용자가 결제계정 분리해 앞으로 0, 코드 조치 불필요(결제계정 없으면 유료기능은 무료한도까지만·초과시 에러). 상세 [[project-gcp-cost]].

62. 🔴 SEO 전면 재검증 → 결함 4건 수정 + AEO 보강 (2026-07-28, 커밋 `f6310a32`·`2e0732c8`·`84136ae8`) — "노출이 안 된다"는 신고로 라이브 실측. **전제부터 정정됨: 네이버는 노출이 안 되는 게 아니라 클릭이 안 되는 것**(노출 366만 / CTR 0.1%, 구글은 노출 837). 그리고 노출 대부분이 CTR 0%인 "순위" 쿼리에 붙어 있고 CTR 23% 나오는 "편성표·해설" 쿼리엔 노출이 407뿐 — 거꾸로 붙어 있음.
    - **🔴 `robots: rich ? undefined : {...}` 가 layout robots 를 삭제하고 있었음.** Next.js 는 메타데이터 객체에 **명시적으로 존재하는 `undefined` 를 "상속"이 아니라 "해제"로 처리**한다. 그래서 매치 페이지 1,571개(사이트맵의 91%)에 robots·googlebot 메타가 **전무**했고, 작업57에서 디스커버 진입용으로 넣은 `max-image-preview:large` + `max-snippet:-1` 이 사이트의 91%에 적용되지 않고 있었다. 같은 페이지에서 `naver/google-site-verification`·`og:site_name` 은 정상 상속되는 것으로 layout 미적용이 아님을 배제해 원인 확정. **조건부 스프레드 `...(rich ? {} : { robots: {...} })` 로 고쳐야 한다.** 가드 `test:robots-meta`(버그 재도입 시 fail 실증).
    - **팀 페이지 86개가 정식 팀명을 안 쓰고 있었음** — `team.name` 이 순위표 축약 표기(`두산`·`시카고W`·`서울`)라 title·H1·keywords 전부 축약명. 실제 검색어는 정식명이라 매칭 자체가 안 됐다. `src/lib/team-full-names.ts`(KBO 10·MLB 29·K리그1 12·K리그2 12, **미매핑은 축약명 유지 — 확인 안 된 팀명을 추측해 넣으면 틀린 이름이 title 에 박힌다**). 가드 2종: ①매핑 키가 순위표 실표기와 일치 ②정식명이 **편성 데이터 표기와 일치**(이걸로 내가 쓴 `화이트소스`→`화이트삭스`, `레드소스`→`레드삭스` 오표기를 잡았다. 표기가 갈리면 같은 팀이 사이트 안에서 두 엔티티가 된다).
    - **매치 제목 이원화 해소** — 인사이트가 있으면 headline 을 앞세워 팀명·날짜·플랫폼이 뒤로 밀렸다. 네이버 노출을 만드는 쿼리가 **팀명+날짜** 형태(`2026년 07월 16일 kia 타이거즈 ssg 랜더스` 단일 14.7만 노출)라 **정보가 더 많은 페이지가 오히려 검색에 덜 맞는 역전**이었다. 한 포맷으로 통일하고 headline 은 description 으로 이동. description 187~200자 → `clampDescription`(155자).
    - **사이트맵 중복 URL 53건** — 서로 다른 schedule id 가 같은 슬러그를 낼 수 있어(사전방송/본방송) 같은 페이지가 두 번 등록되며 lastmod·priority 만 다르게 주장. `dedupeSitemapEntries` 로 1,730 → **1,677**.
    - **🔴 순위표 → 팀 페이지 링크가 0개였음** — `/standings/kbo` 는 노출 108.9만인데 팀 페이지로 나가는 링크가 하나도 없었고, 정작 팀 페이지 86개는 색인 대기 중이었다. `src/lib/team-links.ts`(리그 id 로 스코프 — 팀명만으로 키를 잡으면 동명 팀이 섞임). 실측 kbo 0→10 · mlb 0→30 · k-league-1 0→12 · mls 0→17, **69개 전부 200 확인**. EPL 0 은 정상(개막 전이라 팀 페이지 없음). **게이트는 홈·사이트맵과 동일(`eligibleTeams`) — 없는 페이지로 링크를 뿌리면 404 양산, 매치 페이지에서 이미 겪은 실수.**
    - **IndexNow 통지에서 팀 페이지 86개 + `/commentary` 가 빠져 있었음** — 목록이 하드코딩이라 색인이 가장 급한 페이지가 통째로 누락. `eligibleTeams` 로 동적 생성(유럽 개막 시 자동 편입). 통지 87개 전부 라이브 200 검증 후 실행 → 156 URL status=200.
    - **AEO**: match/team 에 `FAQPage` 확장(사이트의 91%에 질문형 구조화 데이터가 없었음), `/commentary` 첫 문단을 수치 포함 자기완결 직답으로 교체(AI 인용의 44%가 첫 30% 구간에서 나오고 인용은 문장 단위로 잡힘), `llms.txt` 에 팀·해설 허브 섹션.
    - **🔴 Google 은 `llms.txt` 를 무시한다** — AI optimization guide(2026-06-29): 생성형 AI 기능 포함 Google Search 에 필요하지 않고 순위·노출에 **도움도 해도 되지 않는다**. 파일은 유지하되 **비-Google AI 크롤러용 보조 자료**로만 보고 추가 투자하지 않는다. 같은 문서가 "AEO/GEO 는 SEO 의 리브랜딩"이라고 정리.
    - **AEO 는 이미 상당히 돼 있었음**(AI 봇 20종 명시 허용·llms.txt·풍부한 JSON-LD·SSR·RSS). "AEO 아무것도 안 돼 있다"는 전제는 사실과 달랐다.
    - 도구: `claude-seo` v2.2.4 설치(서드파티 `AgriciDaniel/claude-seo`, 스킬 31 + 에이전트 18, `~/.claude/skills/seo` 1.4GB). **`ai-seo` 라는 스킬은 존재하지 않음** — 해당 기능은 `seo-geo`. **훅은 `settings.json` 에 등록되지 않아 비활성**(수동 설치의 한계, 전역 부작용 없음). 제거는 `uninstall.sh`.
    - 검증: tsc · ESLint · 테스트 **131/131**(신규 22: seo-meta 13·team-full-names 6·robots-meta 3·team-links 4) · 빌드 442 페이지 · **라이브 샘플 25개 결함 0**. 상세 `docs/geo-analysis.md`.
    - **관측(2~4주)**: 색인 수 880 기준 · 해설 쿼리 노출 407 기준 · `/team/` 노출 발생 여부 · 매치 페이지 디스커버 노출.

63. 🔴 SEO 스킬 전량 검증 2차 — 파싱 실패 색인 차단·신호 모순·자동 내부링크·AI 고지 (2026-07-28 오후, 커밋 `e045edea`·`e5c73a4b`·`7ac300d6`) — `claude-seo` 스킬(`seo-technical`·`seo-schema`·`seo-sitemap`·`seo-content`·`seo-images`) 기준으로 전수 재검증. 작업62가 "제가 볼 줄 아는 항목"이었던 반면 여기서는 안 보던 범주가 나왔다.
    - **🔴 특수 경기 편성이 깨진 채 공개되고 있었음(13건)** — 올스타전·실업배구 챔프전은 제목 포맷이 정규 경기와 달라 `league="2026"`, `away="KBO 올스타전 나눔"`, `away="신한 SOL KBO 올스타 프라이데이 퓨처스 올스... 북부리그"`(제공처가 제목을 자름) 같은 행이 있었다. `parsers.ts stripEventPrefix()` 로 접두 제거(**`올스타`(전 없음)로 끝나는 건 팀명의 일부 — `나눔 올스타`·`MLS 올스타`가 실제 팀명이라 건드리면 안 된다**), 아카이브 복구, 그리고 `schedule-quality.ts` 게이트로 **파싱 실패 행을 `isRichMatch` 에서 색인 제외**. 크롤러 10종의 특수 포맷을 전부 역공학하는 건 수렴하지 않으므로 "설명할 수 없는 페이지는 공개하지 않는다"로 잡았다(화면 표시는 유지).
    - **🔴 `parseMatchTitle` 의 homeTeam 이 `cleanTeam` 을 건너뛰고 있었음** (커밋 `10ef52d8`) — `leagueInHome`·`prefixMatch` 두 분기가 `.trim()` 만 걸어서 `KBO리그 LG(26.06.25) vs 삼성` 의 homeTeam 이 `LG(26.06.25)` 로 나갔다. awayTeam 은 정리되므로 **한쪽만 오염**돼 눈에 안 띄었다. "재현 불가"로 판단했다가 테스트를 써보니 정확히 재현됐다 — **추측하지 말고 테스트로 확인할 것.**
    - **🔴 사이트맵과 매치 페이지가 같은 URL에 반대 신호를 내고 있었음** — 서로 다른 id 가 같은 슬러그를 내는 **충돌 228종**이 있는데 행별로 `isRichMatch` 를 돌려서, 사이트맵은 "색인하라"·페이지는 `noindex` 인 URL 이 1건 있었다. 사이트맵을 **슬러그 기준으로 묶고 `findMatchAnywhere` 와 동일 규칙(schedule → worldcup → archive, 각 소스의 첫 일치)으로 대표 행을 골라** 그 행만 판정. 가드 `test:sitemap-consistency`.
    - **🔴 가이드 26편이 편성표로 가는 경로가 없었음** — 자기 링크가 글마다 1개(맨 아래 한 줄, 그마저 절대 URL)뿐이고 본문에서 EPL·티빙을 실명으로 다루면서 링크는 0개. `src/lib/guides/autolink.ts` 로 **렌더 단계에서** 붙인다(본문 파일 무수정 → 발행 산문 보존 + 향후 글 자동 적용). 결과 26편 전부 링크 보유, 자동 링크 66개. **한국어 조사가 핵심 난점** — "뒤에 한글이 오면 다른 단어"로 판정하니 조사를 붙여 쓰는 한국어 문장이 전부 걸러져 링크가 0이 됐다. 조사 화이트리스트로 해결(`고`·`다`·`요` 같은 모호한 글자는 제외). 작업55 idea-dupes 와 같은 함정.
    - **AI 생성 고지가 없었음** — Google helpful-content 가이드가 "How was it created?" 를 평가 항목으로 두고 **AI 보조 콘텐츠에 과정 공개를 기대**한다. 매치 인사이트 섹션에 생성 방식+생성일, `/about` 에 "이 사이트가 만들어지는 방식" 추가. **"운영자가 검수합니다"는 쓰지 않았다 — 작업39에서 검수 게이트를 없앴으므로 사실이 아니다.**
    - **로고 1.26MB 가 웹에 노출되고 있었음** — `logo.png`(3496², 1.26MB)를 구조화 데이터 `image`(페이지당 SportsEvent 최대 50개가 같은 URL)와 OG 렌더가 참조. `logo-1200.png`(199KB)로 **웹 경로만** 교체(릴스·OG 스크립트는 로컬 파일 읽기라 원본 유지). `public/icons/` 2개(1.3MB)는 전 레포 참조 0건이라 제거.
    - **보안 헤더**: 라이브에 HSTS만 있었음 → `X-Content-Type-Options`·`X-Frame-Options`·`Referrer-Policy`·`Permissions-Policy` 추가. **CSP 는 넣지 않았다** — 임베드·광고 스크립트와 얽혀 잘못 쓰면 페이지가 깨지고 그 위험이 순위 이득(가볍다)보다 크다.
    - **🔴 구글 FAQ 리치결과는 2026-05-07 전 사이트 대상 폐지.** 작업62에서 FAQPage 근거로 "SERP 확장"을 적었는데 틀렸다. 유지 근거는 ①AI 답변 엔진 인용 단위 ②화면에 답이 보임 두 개뿐. **구글 리치결과를 근거로 확대하지 말 것.**
    - **조치 불필요로 확인한 것**(중요 — 다시 파지 말 것): 이미지 `alt` 누락 **0건**(219개 중 190개 빈 alt = 장식, 올바름) · width/height 없는 42개는 부모가 치수 고정(`max-h-full` + `object-contain`)이라 CLS 무관 · 리다이렉트 전부 1홉 · 구조화 데이터 28블록에 폐기 타입·플레이스홀더·상대 URL·날짜 오류 0 · IPTC DigitalSourceType 은 Merchant 피드 요구라 해당 없음 · 가이드 저자 정보는 이미 `author: Organization` + 날짜 보유 · 홈 555KB 는 원본 데이터가 112KB 고 나머지가 App Router flight 오버헤드라 이득 작음 · 사이트맵 `priority`/`changefreq` 는 구글이 무시하지만 **네이버가 유입의 78% 라 유지**.
    - **검증 5회 반복**: 테스트 **159/159**(신규 40) · tsc · ESLint · 빌드 442 페이지 · 로컬 사이트맵 전수 1,676 URL × 11개 항목 결함 0 · 라이브 층화표본 63개 결함 0 · OG 이미지 라이브 200 확인 · IndexNow 156 URL 재통지.
    - **새 가드**: `test:robots-meta`·`test:team-name-hygiene`·`test:schedule-quality`·`test:sitemap-consistency`·`test:autolink`·`test:seo-meta`·`test:team-full-names`·`test:team-links` (전부 CI 편입, 되돌려서 fail 실증함).
    - 도구: `claude-seo` v2.2.4(스킬 31·에이전트 18, `~/.claude/skills/seo` 1.4GB). **`ai-seo` 스킬은 존재하지 않음** — 해당 기능은 `seo-geo`. 훅은 `settings.json` 미등록으로 **비활성**(전역 부작용 없음). 제거는 `uninstall.sh`.

64. 🔴 애드핏 심사 통과 → 쿠팡 캐러셀 전량 교체 (2026-07-30, 커밋 `64fcfb6f`·`df29d43b`) — 매체 심사 통과 확인 후 상단(고지 문구 아래·날짜 탭 위) 10페이지 + 홈 인라인(오후 경기 구분선 아래) 2슬롯을 애드핏으로 전환. 상단은 기존 유닛 재사용, 인라인은 **새 유닛 필요**(SDK가 같은 `data-ad-unit` 페이지당 중복을 거부 — "광고 data-ad-unit 은 유일한 값이어야 합니다", 페이지당 최대 4개): `한해설_PC_인라인`(`DAN-lcALm7uz8M1Y77F7`) / `한해설_Mobile_인라인`(`DAN-kJ3thvrkQ3G6WyUG`) 둘 다 300x250. 쿠팡 캐러셀 계열(`ProductCarousel`·`CoupangTopBanner`·`CoupangInlineBanner`)은 전량 제거 — 쿠팡은 이제 우측 사이드 카드(`CoupangSideBanners`)로만 남는다. PC 728 광고가 본문 컬럼(실효 640px)보다 넓어 `-mx-12`로 컬럼을 벗어나게 하고 `ins`에 `shrink-0`(flex item 기본 shrink:1 이라 안 주면 눌린다). 채운 좌측 배너를 직접 조립하던 코드에서 채운이 만든 완성 시안 이미지(WebP 25KB)로 교체. 검증: tsc·ESLint·테스트 19스위트·빌드·브라우저 실측(페이지당 ins 정확히 1개, 728/320/300 정확, 가로 스크롤 0). **채운(자매 프로젝트) 애드핏 작업 상세는 `chaeun` 레포 커밋 로그 참고**(레일 SDK 스캔 타이밍 버그가 핵심 교훈 — [[reference_adfit_sdk_behavior]]). **전체 재검증(같은 날)**: 10페이지 전부 PC·모바일 라이브 실측 — ins 개수·유닛·SDK 스크립트 수·가로 스크롤 이상 없음. `/worldcup`(대진표 전용 라우트, 홈의 "북중미 월드컵" 필터 화면과는 다른 컴포넌트)은 광고 0개인데 **이건 회귀가 아니라 애초에 이 10페이지 목록에 없던 곳** — 헷갈리지 말 것.
65. 채운 배너 로딩 개선 + 우측 쿠팡 사이드 카드 → 애드핏 교체 (2026-07-30, 커밋 `87258a6a`) — 사용자 신고 "채운 배너 로딩 느림" 진단: 원인은 `next/image`가 이미 정확한 표시크기(124x500)로 사전 최적화된 webp(25KB)를 매번 옵티마이저(`/_next/image`) 왕복시키던 것 + 기본 lazy-load. `ChaeunSideBanner.tsx`에 `unoptimized`(옵티마이저 우회)+`priority`(즉시 요청) 추가로 해결. 이어서 우측 사이드(XL≥1280) 쿠팡 상품 카드 2개를 애드핏 160x600(`한해설_PC_오른쪽`, `DAN-CF8kPxnkszA1dow9`)으로 전량 교체 — 쿠팡은 이제 사이트 어디에도 없다. `AdfitBanner.tsx`의 `SLOTS`에 슬롯별 `minWidth`(기본 800 오버라이드)와 `mobile: null` 지원 추가: 사이드 슬롯은 xl 브레이크포인트(1280)가 필요한데 기본 800을 쓰면 800~1279px 구간에서 부모 aside 는 CSS로 숨겨져 있는데(`hidden xl:flex`) 컴포넌트는 "PC 폭"이라 판단해 `<ins>`를 그려버려 **화면엔 안 보이는데 노출만 잡히는 무효노출**이 생긴다(작업64 문서화 원칙 그대로). `mobile: null`이라 1280 미만에서는 `<ins>` 자체를 안 그린다. 죽은 코드 정리: `CoupangProductCard.tsx`·`coupang-product-utils.ts` 삭제(다른 참조 0건 확인), `CoupangBanners.tsx`→`SideBanners.tsx`·`CoupangSideBanners`→`SideBanners`로 파일/컴포넌트명 변경(더 이상 쿠팡이 없어 이름이 안 맞았음). `coupang-products.json`·`fetch-coupang-meta.ts`는 재개 대비로 데이터만 유지(현재 어떤 UI도 참조 안 함). tsc·build 통과 확인 후 커밋+푸시.

66. 북중미 월드컵 기능 제거 + 킥톡 후원 버튼 리서치 (2026-07-30) — **①월드컵 제거**: 대회 종료(2026-07-20) 후 사용자 요청으로 전용 UI·크롤러·워크플로 정리. **삭제**: `/worldcup` 라우트(`page.tsx`+`WorldcupTabs.tsx`+`TournamentBracket.tsx`), `WorldCupView.tsx`·`WorldCupBanner.tsx`(홈 전용 뷰·배너), `lib/crawlers/worldcup.ts`+스크립트 3개(`crawl-worldcup`·`backfill-worldcup-goals`·`gen-worldcup-round-article`), `lib/guides/worldcup-round.ts`(+테스트), `types/worldcup.ts`, `worldcup-standings.json`, GH워크플로 `worldcup-round-article.yml`, `crawl.yml`·`crawl-results.yml`의 월드컵 크롤 스텝(후자는 스스로 "대회 종료 후 제거 가능"이라 주석에 적어놨었음), `package.json`의 `crawl:worldcup`·`backfill:worldcup-goals`·`gen:worldcup-round`·`test:worldcup-round`, 홈 `SPORTS` 배열의 "북중미 월드컵" 필터칩(+연동된 `isWorldCupView` 분기·트로피 아이콘 스타일), sitemap의 `/worldcup` 허브 엔트리, 가이드 자동링크의 "북중미 월드컵"/"월드컵"→`/worldcup` 엔트리(가리킬 곳이 없어짐). **유지(의도적)**: 이미 발행된 가이드 글 20여 편(`content/guides/worldcup-*.md`, 사용자 선택), `match-insights/worldcup-*.json`, 그리고 **`worldcup.json` 자체**— `loadScheduleData()`가 이걸 `schedule.json`에 계속 병합해 매치 페이지·OG이미지·사이트맵·results lookup·가이드 백링크가 안 깨지게 유지(이미 색인된 URL·SEO 트래픽 보존). `/worldcup`은 `next.config.mjs`에 301(`/worldcup`, `/worldcup/:path*` → `/`)로 IndexNow 통지 이력 있는 URL이 404 안 나게 함. **손 안 댄 것**: `hero-pick.ts`·`hashtags.ts`·`instagram.ts`의 월드컵 히어로 선정 로직 — 각 파일 스스로 "데이터(worldcup.json) 부재/과거화 시 자동 비활성"이라 주석에 적혀 있고 실제로 향후 날짜에 월드컵 일정이 없어 이미 죽어있어 건드릴 필요·이득이 없었음(리스크만 있음). **발견(후속 과제로 남김, 미조치)**: `page.tsx`가 `worldcup.json`(50KB) 전체를 매 홈 로드마다 클라이언트 초기 payload에 무조건 실어보내고 있음 — 대회가 끝나 그 데이터가 기본 7일 뷰에 절대 안 걸리는데도, archive(과거 날짜 조회) 브랜치의 `worldcupSchedules`가 같은 `data.schedules` prop에서 파생돼 트리밍이 안 됨. 일반 archive(`schedule-archive.json`)처럼 지연 fetch로 옮기면 50KB 절감 가능하지만 이번 스코프 밖이라 미실행. **최종검증에서 추가로 잡은 것 둘**: ①**워크플로 `git add` 목록에 내가 삭제한 `worldcup-standings.json` 경로가 남아 있었으면 매시 크롤이 pathspec 에러로 통째 실패**할 뻔했음(편집으로 제거됨 — `crawl-results.yml` 수동 dispatch 해서 전 스텝 success 실증, `crawl.yml`은 텔레그램·IndexNow 부작용 있어 dispatch 대신 `git add` 대상 5개 파일 존재 전수 확인). ②`generate-match-insights.yml`이 **월드컵 백필 모드로 남아 있었음**(`INSIGHTS_DAYS_AHEAD` 기본 44 + `worldcup_only` 입력) — 워크플로 주석이 스스로 "대회 종료 후 정리할 것"이라 적어둔 항목. 기본값 6으로 되돌리고 `worldcup_only` 입력·`INSIGHTS_WORLDCUP_ONLY` 분기 제거. **동작상 무해했음을 먼저 확인하고 지웠다** — `inDateRange`가 today~today+N이라 과거 월드컵 경기는 애초에 범위 밖이고 일반 경기는 schedule.json 이 7일치라 44나 6이나 같았음. 검증: tsc·build·관련 테스트(sitemap-consistency·schedule-quality·autolink·team-name-hygiene) 통과, 라이브에서 `/worldcup` 301·월드컵 매치페이지 200·홈 콘솔에러 0·가로스크롤 0·좌우 배너 정상 확인. **②킥톡(kicktalk.xyz) "응원하기" 버튼 리서치**(구현은 안 함, 조사만): 백엔드 없이 순수 클라이언트 계단식 딥링크. `supertoss://send?amount=N&bank=토스뱅크&accountNo=...` 로 토스 앱 열기 시도(`document.hidden`으로 2.5초 내 앱 전환 여부 판별) → 실패시 카카오페이 고정금액 송금 QR 링크(`qr.kakaopay.com/...`, 카카오페이 앱에서 직접 생성)로 폴백 → 그것도 실패시 계좌번호 노출+복사 버튼. 토스 인앱브라우저 전용 `window.tossPay.donate(sku)` 브릿지(토스 크리에이터 후원 가맹점 등록 필요)는 최상위 경로로 시도하지만 우리가 바로 쓸 수 있는 건 아님. 이식하려면 사용자의 실제 계좌(공개 레포에 노출)와 카카오페이 고정금액 QR 링크가 필요 — 구현은 그 정보 받으면 진행.

67. 후원("응원") 버튼 구현 (2026-07-30) — 작업66 리서치를 실제 구현. `src/app/_components/DonateButton.tsx`, 홈 헤더(`ScheduleClient`)에 `한해설 Topic`·`순위 +` 왼쪽 배치. **결제 대행사·백엔드 0** — 금액 선택 → `supertoss://send?amount=N&bank=<인코딩>&accountNo=...&origin=qr` 딥링크 → 실패 시 계좌+복사 버튼. 티어 3단(하이라이트 1,900 / 풀타임 4,900 / 시즌권 9,900 — 일 110명 트래픽엔 소액이 현실적이라 kicktalk의 3,900~19,900보다 낮춤).
    - **🔴 계좌는 환경변수로만 받는다(하드코딩 금지).** 이 레포가 public 이라 하드코딩하면 계좌가 **깃 히스토리에 영구히** 남는다. 다만 `NEXT_PUBLIC_*`은 빌드시 번들에 인라인되므로 **브라우저 소스 보기로는 여전히 보인다** — 후원 계좌라 그건 의도된 것이고, 막는 건 깃 히스토리·GitHub 검색 노출뿐. 이 구분을 흐리지 말 것.
    - **앱 설치 판별 = `document.hidden`** — 딥링크 후 2.5초 안에 탭이 백그라운드로 안 가면 미설치로 본다. 웹에서 이걸 알 방법이 이것뿐이다. 연타 방지 락(`busyRef`) 필요.
    - **카카오페이 링크는 금액이 고정**(앱에서 금액을 정해 만든다). 그래서 아무 티어에나 띄우면 사용자가 **다른 금액을 보내게 된다** → `KAKAOPAY_AMOUNT`와 티어가 일치할 때만 노출하도록 짰다. kicktalk 도 3,900원 하나에만 걸어놨던 이유가 이것.
    - **미설정 시 자동 숨김**(`PushSubscribeButton`과 같은 패턴) — 값 넣기 전엔 헤더가 기존 2버튼 그대로. 실측 검증함.
    - 검증: tsc·ESLint·build(418 페이지) 통과 + 로컬 dev에 가짜 계좌 주입해 **모바일 375px 실측**(3버튼 가로 넘침 0) · 모달 열림 · 티어 3개 렌더 · **폴백 경로 실제 도달**(헤드리스엔 토스 앱이 없어 정확히 그 시나리오, "토스 앱이 열리지 않았어요"+계좌+복사 표시) · 환경변수 뺀 서버에서 버튼 미렌더 확인. 헤더 3버튼 수용 위해 좌우 패딩 `px-4`→`px-3`, 간격 `gap-3`→`gap-2`(모바일만, sm 이상은 그대로).

68. 후원 버튼 후속 — 카카오페이 티어별 지원 + 🔴 `NEXT_PUBLIC_*` 미치환 진단법 (2026-07-30) — **①카카오페이가 한 금액만 되던 것 수정**: 작업67은 `KAKAOPAY_URL`+`KAKAOPAY_AMOUNT` **쌍 하나**만 받아 그 금액 티어에서만 버튼이 떴다(카카오페이 링크가 금액 고정이라 그렇게 짰지만, 링크를 여러 개 만들면 되는 걸 안 받고 있었다). → **환경변수 이름에 금액을 박는 방식**으로 전환: `NEXT_PUBLIC_DONATE_KAKAOPAY_1900`/`_4900`/`_9900`. 이러면 **금액 불일치가 구조적으로 불가능**하고 티어별 선택 설정도 된다. **🔴 `process.env["..."+amount]` 처럼 동적 조립하면 webpack 이 치환을 못 해 항상 undefined** — 셋을 리터럴로 각각 써야 한다(TIERS가 고정 목록이라 문제없음). 검증: 1900·9900만 설정하고 4900은 비운 상태로 세 티어 전수 실측(설정된 티어만 링크, 미설정 티어는 계좌 폴백만, 금액 교차오염 0).
    - **②`NEXT_PUBLIC_*` 이 안 먹었는지 판별하는 법(재사용할 진단)**: 사용자가 Vercel 에 변수를 넣고 재배포했는데도 버튼이 안 떴다. 배포된 클라이언트 청크를 직접 받아 보니 `U=F.env.NEXT_PUBLIC_DONATE_BANK` 처럼 **런타임 조회가 그대로 남아 있었다**. 값이 있었다면 webpack 이 `U="토스뱅크"` 로 **리터럴 치환**하므로, 조회가 남아 있다는 것 자체가 **빌드 시점에 변수가 없었다는 증거**다. 코드 배포 여부와 변수 주입 여부를 이걸로 깔끔히 분리할 수 있다(청크에 컴포넌트 문구·`supertoss://send` 는 있었으므로 코드는 배포됨 = 변수만 문제). 원인 후보는 ⓐRedeploy 시 "Use existing Build Cache" 체크 ⓑProduction 스코프 미체크 ⓒ변수명 오타 — 셋 다 같은 증상이라 번들만으로는 못 가른다.
    - **홈은 `revalidate=60` + CDN 캐시라 쿼리스트링을 붙여도 캐시 우회가 안 된다**(`X-Vercel-Cache: HIT` 유지). 배포 반영 확인은 HTML 대신 **청크 내용**을 보는 게 확실하다.

69. 후원 버튼 2단계 UX (2026-07-30) — 사용자 요청으로 **금액 선택 → 앱 선택** 2단계로 변경. 종전엔 금액을 누르면 **토스를 자동으로 열고** 실패하면 카카오로 넘기는 연쇄였는데, 무엇이 열릴지 모른 채 앱이 튀는 게 불친절했다. 이제 2단계에서 **토스(파랑 `#3182F6`) / 카카오페이(노랑 `#FEE500`) 타일 2개**를 보여주고 누른 것만 연다. `Phase`에 `method` 상태 추가(`pick → method → opening → fallback`), 금액·카카오링크를 단계 간에 들고 다녀 되돌아가도 유지된다.
    - **브랜드 로고 이미지를 쓰지 않았다** — 브랜드 컬러 배경 + `toss`/`pay` 텍스트 타일로 처리. 공식 로고 파일은 상표 문제와 에셋 관리(CSP·용량)가 붙는데 식별 효과는 같다.
    - **카카오 타일은 그 티어에 링크가 설정됐을 때만 보인다.** 눌러도 안 되는 버튼을 띄우는 게 더 나쁘다. 현재 카카오 변수 3개가 다 비어 있어 **라이브에선 토스 하나만 뜬다** — 사용자가 링크 만들어 주면 2개가 된다.
    - 계좌 경로는 두 갈래로 항상 열려 있다: 2단계의 "계좌번호로 직접 보내기" 링크 + 앱이 안 열렸을 때 자동 폴백.
    - 검증: 카카오를 1900 만 설정한 상태로 실측 — 1900 은 타일 2개, 4900 은 토스만, 단계 왕복 시 금액 유지(4,900원), 계좌 폴백에 은행·예금주·금액 정확, 콘솔 에러 0, 모바일 390px 가로 넘침 0.
    - **부수 정리(같은 날)**: 폐기된 `NEXT_PUBLIC_DONATE_KAKAOPAY_URL`·`_AMOUNT` 를 Vercel Production·Preview 에서 제거(새 코드가 안 읽는 변수). `vercel link` 가 `.gitignore` 에 `.env*` 를 추가했는데 추적 중인 env 파일이 없어 안전하고, 계좌를 다루는 지금 유용한 안전장치라 남겼다.
    - **🔴 `vercel env pull` 은 값을 안 내려준다(전부 빈 문자열로 씀).** 이걸 근거로 "사용자가 값을 안 넣었다"고 판단했다가 틀렸다 — 이미 작동이 확인된 `BANK`·`ACCOUNT` 조차 pull 결과가 빈값이었다. **환경변수가 실제로 주입됐는지는 배포된 클라이언트 청크에서 확인할 것**(값이 들어갔으면 `env.NEXT_PUBLIC_*` 런타임 조회가 사라지고 리터럴로 치환된다). 카카오 3개도 이 방법으로 주입 확인했다(`qr.kakaopay.com` 3건 인라인).
    - **버튼 디자인(같은 날, 사용자 요청)**: 캡슐(`btn-caps-stripe`) → **글래스 알약**(`.liquid-glass` + `rounded-full`, `.liquid-glass` 는 radius 를 안 갖고 있어 같이 줘야 한다) + 아이콘 ☕ → **💰**. 옆 버튼들과 시각적으로 구분해 CTA 성격을 살렸다.

70. 후원 띠배너 전환 + 🔴 쿠팡 제휴 고지 전량 제거 (2026-07-30) — **①헤더 버튼 → 띠배너**: 헤더에 버튼이 3개가 되면 모바일이 빡빡해서, 사용자 요청대로 헤더와 fadeby 배너 사이 가로 띠로 옮겼다. `DonateButton` 에 `variant` prop 추가(`pill`|`strip`). 문구는 "오늘 보실 경기, 원하는 팀이 이기길 🙏". **문구만 두면 눌렀을 때 후원 모달이 뜰 걸 예상할 수 없어 오른쪽에 `응원 ›` 를 붙였다**(낚시 방지). **문구 톤은 의도적으로 도박을 명시하지 않았다** — 사용자 원안은 "따실 거다·수익 보실 거다"였는데, 애드핏이 돌고 애드센스를 노리는 상황에서 사이트가 배팅 보조로 분류될 리스크가 있어 대안을 제시하고 사용자가 "재밌게 에둘러"를 골랐다. 티어명은 `air`/`pro`/`max`(⚡🔥👑) — 애플 라인업 관용구라 등급 감각이 즉시 잡힌다(직전 하이라이트/풀타임/시즌권은 사용자가 반려). 모달 부제에 줄바꿈 추가.
    - **②🔴 쿠팡 파트너스 고지 4곳 제거** — 작업64(캐러셀)·65(사이드 카드)로 **쿠팡 링크가 사이트에서 완전히 사라졌는데 고지 문구만 남아 있었다**(홈·`/standings`·`/standings/[slug]`·`FilteredScheduleView`). 없는 제휴를 표시하는 셈이라 사실과 어긋난다. 화면 렌더되는 4곳 전부 삭제. **남은 "쿠팡" 언급은 전부 쿠팡플레이(중계 플랫폼)라 편성 데이터의 일부 — 지우면 안 된다.** `/about`·`/faq`·약관에 제휴 서술은 없음을 확인했다. `coupang-products.json`·`fetch-coupang-meta.ts` 는 재개 대비로 데이터만 유지(참조하는 UI 0).

71. 🔴 우측 배너가 안 뜬 진짜 원인 = 슬롯 마운트 시점 불일치 + 인라인 규격 728x90 (2026-07-30) — **①우측 애드핏이 반복해서 빈칸이던 것을 구조로 고쳤다.** 애드핏 SDK 는 문서를 **한 번만** 훑는데, `SideBanners`(우측)만 인트로 종료(~1.2초)를 기다려 `null` 을 렌더하고 홈 상단 슬롯은 즉시 마운트돼 SDK 를 붙여 스캔을 끝내버렸다 → **뒤늦게 나타난 우측 `<ins>` 는 아무도 스캔하지 않음.** `AdfitBanner` 의 2.5초 재스캔 안전망도 "채워진 광고가 하나라도 있으면 재삽입 안 함" 조건 때문에 구제 못 했다(상단이 이미 채워져 있으므로). 재방문 시엔 인트로가 스킵돼 우연히 동시 마운트되어 **가끔 되는 것처럼 보인 것**이 진단을 흐렸다.
    - **🔴 헤드리스에서는 이 버그가 안 보인다** — SDK 가 헤드리스를 탐지해 아무것도 채우지 않으니 `hasFilledAd()` 가 false 가 되고 재스캔이 돌아 정상처럼 나온다. **자동 검증으로 못 잡는 부류라 구조로 막아야 한다.**
    - 해결: `src/app/_components/ads-ready.ts` 신설 — 리스너·폴백 타이머를 **모듈 단위로 하나만** 두고 구독자 전원에게 동시에 알린다(`useAdsReady`). `SideBanners` 와 `AdfitBanner` 가 같은 신호를 쓰므로 모든 `<ins>` 가 **같은 커밋에** 들어가고, 그 뒤 첫 슬롯이 붙이는 단 한 번의 스캔이 전부를 잡는다. **재스캔에 의존하지 않는 설계로 바꾼 게 핵심** — SDK 에 "처리 완료" 마킹 속성이 없어(`ba.min.js` 확인) 재스캔이 이미 채워진 유닛을 다시 렌더할 위험을 배제할 수 없다.
    - 검증: ins 개수 전이를 촘촘히 샘플링해 `0/0 → 3/1`(0개에서 3개가 한 번에, 그때 스크립트 1개) 확인. 종전엔 2개가 먼저 뜨는 구간이 있었다.
    - **②홈 인라인 PC 규격 300x250 → 728x90** — 사용자가 애드핏 대시보드에서 유형을 바꿨다. ~~`data-ad-width/height` 가 코드에 있어 대시보드만 바꾸면 불일치로 안 채워진다(SDK 가 그 값으로 소재를 요청).~~ **🔴 이 서술은 틀렸다(2026-08-14 실측 정정).** 소재 요청 URL(`serv.ds.kakao.com/sdk/banner?id=DAN-...`)에는 **폭·높이 파라미터가 아예 없다** — 애드핏은 **유닛 ID 만으로 서버에서 규격을 정하고** `data-ad-width/height` 는 받은 소재를 그릴 때 쓰는 값이다. 같은 유닛을 다른 규격으로 요청해도 응답은 동일했다(실험 5케이스). **그러니 "빈칸 = 규격 불일치" 로 진단하지 말 것.** 코드도 728x90 으로 맞추고, 728 은 본문 컬럼(실효 640)보다 넓으므로 상단 슬롯과 같은 `min-[800px]:-mx-12` breakout 추가(640+96=736 ≥ 728). 모바일 인라인은 300x250 유지라 `min-h` 를 규격별로(모바일 250 / PC 90) 잡았다.

72. 후원 UI 다듬기 + 코드 정리 (2026-07-30) — 사용자 피드백 반복 반영. **띠배너**: 문구 "내가 응원하는 팀이 지고있다면?" 중앙정렬 + `🎉 응원하기 ›`, 세로 패딩 `py-2.5`→`py-4`(sm `py-5`, 높이 51px). 중간에 "오늘 보실 경기…응원할게요!" 안을 거쳤는데 **모바일 390px 에서 한 줄에 안 들어가 잘렸다**(문구+CTA 합계가 가용폭 초과) — 문구가 짧아지며 해소됐다. **모달**: `금액 다시 고르기` 제거, `토스`/`카카오페이` 타일에 **인라인 SVG 심볼** 적용(외부 이미지 대신 — CSP·CDN 의존 0, 용량 0), 부제 줄바꿈, 티어명 `air`/`pro`/`max`(⚡🔥👑).
    - **코드 정리(사용자가 요청한 "최적화 검증")**: ①`Phase` 유니온이 `amount`·`kakaopay` 를 4개 변형 중 3개에 중복 보관해 `phase.kind === "pick" ? 0 : phase.amount` 같은 가짜 기본값이 필요했다 → **`step` + `tier` 두 상태로 분리**. 금액은 한 곳에만 있으므로 단계 왕복 시 어긋날 여지가 없다(실측: 3단계 갔다 2단계로 돌아와도 4,900원 유지). ②`variant="pill"` 분기는 **어디서도 안 쓰는 죽은 코드**라 제거(헤더에서 띠배너로 옮긴 뒤 남은 잔재). ③`tier.kakaopay!` non-null 단정을 지역 const 로 걷어냄(state 필드는 클로저에서 좁혀지지 않아 단정이 필요했던 것). 356줄 → 324줄.
    - 검증: tsc·ESLint·build(418) + 모바일 390px 실측(문구 안 잘림·가로 넘침 0·패딩 16px) + 3단계 전 흐름(카카오 미설정 티어는 토스만, 계좌 폴백에 은행·예금주·금액 정확, 왕복 시 금액 유지, 콘솔 에러 0).
    - **띠배너 최종형(같은 날 추가)**: 문구는 **박스 정중앙**, `🎉 응원하기` 는 우측, `›` 제거, 글자 확대(13px/sm 15px), 테두리에 **회전 네온**. **`.border-glow` 는 이미 globals.css 에 있었는데 아무도 안 쓰고 있어서 그대로 재사용**했다(conic-gradient + `border-rotate`, `@property --border-angle`). `.liquid-glass` 대신 쓰는 이유는 `.border-glow` 가 `padding-box` 를 `#0a0a0a` 로 채우는데 **페이지 배경이 같은 색이라 티가 안 나기** 때문. `.liquid-glass` 는 `InstallPrompt` 가 계속 쓰므로 유지.
      - 🔴 **정중앙은 flex 로 안 된다** — 문구와 CTA 를 나란히 놓으면 "둘 사이의 가운데"가 된다. 문구만 `justify-center`, CTA 는 `absolute right-*` 로 띄워야 박스 기준 중앙이 된다(실측 중앙오차 0px, 320~1280px 전 폭).
      - 🔴 **absolute CTA 는 좁은 폭에서 문구를 덮는다.** 실측: 390px 여유 7px / **360px 8px 겹침 / 320px 28px 겹침**. `truncate` 는 이 경우 안 먹는다(문구가 잘리는 게 아니라 겹침). → `min-[400px]` 미만은 문구를 "응원하는 팀이…"로, `min-[340px]` 미만은 CTA 라벨까지 숨겨 해결(320px 여유 38px). **폭별 실측 없이 absolute 겹침을 눈으로 판단하지 말 것.**

73. 응원 배너 카카오페이형 재설계 + 티어·토스 심볼 정리 (2026-07-31, 커밋 `55b1e755`·`4024f954`) — 작업72의 띠배너(중앙 문구 + absolute CTA + 회전 네온)를 **카카오페이 홈 광고 행 구조**로 바꿨다: `[아이콘] + [작은 회색 윗줄 / 굵은 아랫줄 ›]`. 좌측 정렬 2줄이라 **작업72에서 폭별로 막아야 했던 문구-CTA 겹침 문제 자체가 사라졌다**(`min-[400px]`·`min-[340px]` 분기 제거).
    - **배경 `#FEE500` 단색**(사용자 지정). 페이지가 거의 검정이라 이 한 덩어리만 노랗게 두면 시선이 잡힌다. `.border-glow` 는 노랑 위에서 지저분해 제거(`.liquid-glass` 는 `InstallPrompt` 가 계속 씀). 글자는 대비 때문에 검정 계열(`black/60` + `#191600`).
    - **치수는 카카오페이 앱 캡처 실측을 그대로 옮겼다** — 모바일 366×78(아이콘 44 + 상하 16, 좌우 14, 윗줄 13px / 아랫줄 16px 볼드, radius 16), PC 는 비례 확대(672×96). 문구 "오늘만큼은 꼭 이겨야 한다면 / 승리 기원 응원하기 ›". **문구 후보를 20개 뽑아 고르게 했고, 배팅은 끝까지 명시하지 않았다**(애드핏 송출 중 + 애드센스 노리는 상황에서 배팅 보조로 분류될 위험 — 작업70과 같은 판단).
    - **티어 `air/pro/max` → `Air/Pro/Max`, 이모지 `⚡🔥👑` → `☁️⚡🔥`**(구름→번개→불로 단계 상승). 모달 2단계 문구는 "1,900원" 다음 줄바꿈 후 "어떤 앱으로 보낼까요?"(한 줄일 때 금액과 질문이 붙어 읽혔다).
    - **토스 타일 = 배포된 공식 심볼**(`Toss_Symbol_Primary` 트림 후 96px webp 3.3KB, 흰 타일 위 파란 심볼 = 토스 앱 아이콘 방식). 직접 그린 인라인 SVG 로는 파란 그라데이션을 흉내 낼 수 없었다. 카카오는 말풍선 하나라 인라인 SVG 유지.
    - **🔴 이 배너의 아이콘 Lottie 는 시도 후 폐기.** (여기 "Lottie 는 다시 하지 말 것"으로 적어 뒀었는데 **일반화가 지나쳤다** — 폐기 이유는 Lottie 가 아니라 **고른 소재의 구도**였다. 아래 정정 항목 참조.) LottieFiles 선물 애니메이션 2종을 **애니메이션 WebP 로 구워**(174×104, 18프레임 2초, 44KB) 실제 배너에 올렸는데, 그 소재가 아이콘이 아니라 **폭죽 장면**이라 상자가 캔버스의 27% 뿐이었다. 116×69 까지 키워도 상자는 28px 로 정지 아이콘(44px)보다 작아 보였고, 상자를 44px 로 하려면 캔버스가 274px 필요해 배너가 감당 못 한다. 사용자 판단으로 정지 아이콘 유지.
      - 굽는 방법은 남겨 둔다(다른 데 쓸 수 있음): lottie-web 캔버스 렌더 → 프레임 스트립 PNG → 투명 여백 자동 크롭 → **`ffmpeg -c:v libwebp_anim -pix_fmt yuva420p`**. **sharp 로는 안 된다** — raw + `pageHeight` 로 넘겨도 `n-pages` 가 없어 그냥 긴 이미지 한 장이 나온다. 용량은 프레임 수가 지배하고 화질 q 는 거의 영향 없다.
      - **🔴 정정(2026-07-31): 여기 적혀 있던 "`lottie-web` 런타임 gzip 250KB" 는 틀린 수치였다.** 그건 full 빌드의 **raw** 값(298KB)이고, 실측은 이렇다 — `lottie.min.js` raw 298.4 / gzip 75.0 / brotli 62.2KB · **`lottie_light.min.js`(svg 전용) raw 164.3 / gzip 45.7 / brotli 39.4KB** · `lottie_svg.min.js` gzip 61.4KB. 즉 svg 렌더러만 쓰면 40KB 대다. 그 잘못된 수치를 근거로 런타임을 "애초에 배제"했었는데, **채운에서 같은 판단을 다시 재 보니 결론이 뒤집혔다**: 글로우가 있는 소재는 부드러운 그라데이션이 압축을 방해해서 구운 WebP 가 **176×118·30fps 에 268KB**(240px 426KB · 320px 644KB)나 됐고, 런타임(lottie_light 39.4 + json 9 = **48KB brotli**)이 5분의 1이면서 벡터라 60fps 에 선명했다.
      - **판단 기준(이걸 보고 고를 것)**: 소재가 **단순한 도형·평면 색**이면 구워서 WebP 가 작다. **글로우·블러·그라데이션**이 있거나 프레임이 많으면(60프레임+) 런타임이 이긴다. LCP 걱정은 굽는 것으로 피하지 않고 **지연 로딩으로 푼다** — 유휴 시간 동적 import + 정지 한 컷 포스터 + `prefers-reduced-motion` 이면 미로딩 + 탭 숨으면 정지. 채운 구현은 `chaeun/components/FishGlow.tsx` 에 있다(초기 HTML 이 그 청크를 참조하지 않는 것까지 확인).
    - **🔴 Windows 세션 운영 규칙 신설**(같은 커밋, CLAUDE.md "세션 운영 규칙" 절 + `.claude/settings.json`) — 작업 중 사용자가 "백그라운드 셸 실패 알림"·"터미널 창이 계속 뜬다"고 두 번 지적했다. 원인은 ①백그라운드 `next dev` 가 재컴파일마다 콘솔을 띄우고 ②종료 시 실패로 보고되고 ③120초 넘는 명령이 자동으로 백그라운드로 넘어가는 것. **Bash 기본 타임아웃 300초·최대 600초를 `.claude/settings.json` 에 넣고 레포에 추적**시켰다(`.gitignore` 를 `.claude/*` + `!.claude/settings.json` 으로 — **디렉터리째 무시하면 git 이 안으로 안 들어가 예외가 안 먹는다**). 개인 권한 기록 `settings.local.json` 은 계속 제외.

74. 🔴 홈 본문 소개 섹션 제거 + 푸터 통합 + 한글 줄바꿈 정리 (2026-07-31, 커밋 `117724f0`·`ed416875`·`c3b4116d`) — 사용자 요청으로 홈에서 편성표 아래를 전부 걷어냈다: `이번 주 빅매치` · `한해설 Topic` 카드 · 서비스 소개 블록(한해설이란?·지원 종목·지원 플랫폼·리그별·팀별·이용 가이드·자주 묻는 질문). **홈 본문은 이제 편성표 하나뿐.** `HomeAboutSection.tsx`·`GuideCards.tsx` 삭제(`WeekHighlights` 는 리그·플랫폼 페이지가 계속 씀).
    - **🔴 푸터가 실제로 두 개였다** — `layout.tsx` 전역 푸터 + `app/page.tsx` 안의 홈 전용 푸터. 홈에서 둘 다 렌더돼 같은 목적지 링크가 이름만 달리 두 번 나왔고(순위/팀 순위, 소개/한해설 소개, FAQ/자주 묻는 질문), 반대로 **개인정보처리방침·이용약관은 홈에만 있어 나머지 페이지에서 닿을 수 없었다.** `src/app/_components/SiteFooter.tsx` 하나로 합치고 정책 링크를 전역으로 올렸다. 지금 푸터 = 메뉴 8개 + 데이터 고지 + 저작권.
    - **🔴 허브 칩(리그 13·플랫폼 10·팀 85)을 "SEO 때문에" 다시 넣지 말 것.** 잠깐 푸터로 옮겼다가(`117724f0`) 걷어냈다(`ed416875`). 전역 푸터면 매치 페이지 1,600여 장 전부에 같은 칩이 실리는데, 그 링크는 이미 문맥 맞는 자리에 다 있다(빌드 산출물 실측): **플랫폼**=경기 카드 `PlatformBadge` 가 전부 `/platform/{slug}` 링크(홈 본문 9개, 푸터 10개와 사실상 중복) + `/commentary` 10개 / **리그**=매치 페이지 브레드크럼·컨텍스트, 순위표, 팀 페이지(프리렌더 매치 243장 중 슬러그 매핑되는 104장 보유) / **팀**=순위표 팀 링크(kbo 10·mlb 30)와 매치 페이지 팀 태그(243장에 223건). 셋 다 사이트맵·IndexNow 포함. 남는 손실은 "홈에서 리그 페이지로 가는 링크"뿐인데 리그당 매치 수백 장이 걸려 있어 측정될 수준이 아니고, GSC 최고 성과 페이지 `/platform/coupang-play` 는 카드 링크로 유지된다.
    - **홈 FAQPage JSON-LD 도 함께 사라졌다** — `/faq` 가 자기 세트(질문 더 많음)로 이미 내보내므로 한 사이트에 두 벌 돌던 게 정리된 것. `/about` 도 "한해설이란?"·이용 가이드를 이미 갖고 있어 본문 블록은 중복이었다.
    - **하단 SEO 문단 줄바꿈**(`c3b4116d`): ①`break-keep`(word-break: keep-all) — 기본값은 한글을 **글자 단위**로 끊어 `쿠팡플/레이`·`편성표/를` 처럼 어절을 자른다. 이게 제일 큰 차이 ②리그 나열 `·` **뒤**에 zero-width space — 공백 없는 한 덩어리라 keep-all 이어도 브라우저가 점 **앞**에서 끊어 다음 줄이 `·KBO·MLB…` 로 시작했다(390px 실측) ③플랫폼 이름 안 공백을 nbsp — `SBS / Sports`, `MBC / SPORTS+` 가 갈렸다. 보조로 `text-pretty`·`max-w-[38rem]`·`sm:leading-7`. **`<br>` 수동 금지**(폭 바뀌면 그 자리가 어색해진다). 상수는 `ScheduleClient.tsx` 상단 `SEO_LEAGUES`·`SEO_PLATFORMS`, **보이지 않는 문자는 `​`·` ` 이스케이프로 쓸 것**(리터럴은 편집 중 조용히 사라진다).
    - **후원 티어 아이콘 = 3D 이미지**(달·번개·불, `public/tier-{air,pro,max}.webp`). 🔴 **높이로 맞추면 안 된다** — 트림 후 비율이 제각각(달 361×406·번개 244×434·불 324×423)이라 높이 통일 시 번개만 작아 보이고, 면적으로 맞추면 반대로 번개가 커 보인다. **둘의 중간값**으로 96px 캔버스 정중앙(달 76×86 / 번개 54×96 / 불 64×84). 세 안을 다 렌더해 비교하고 골랐다.
    - 검증: tsc · ESLint · build 414 페이지 · 테스트 145/145 · 390/768/1440px 실측 · **라이브 `haeseol.com` 실측**(footer 1개, 푸터 리그칩 0, 본문 플랫폼 링크 9, ZWSP 8·NBSP 7 삽입 확인).

75. 채운에 응원(후원) 이식 + 랜딩 다듬기 + 최적화 (2026-07-31, **채운 레포** 커밋 `0e90736`·`8d19005`·`e9f784e`·`f46f028`·`f1c151e`·`5943202`·`fb65b21`·`347f4b3`·`dfcea5b`) — 작업67·73 의 후원 컴포넌트를 자매 프로젝트 채운(`chaeun.haeseol.com`)에 옮겼다. **상세는 그 레포의 `CLAUDE.md` 에 적었다**(여기서는 한해설에 되돌아오는 것만 남긴다).
    - **두 사이트가 같은 계좌·같은 카카오 링크 3개를 쓴다** — 계좌를 바꾸면 양쪽 Vercel 환경변수를 다 고쳐야 한다. 값은 한해설 배포 청크에서 그대로 꺼내 옮겼다(`NEXT_PUBLIC_*` 는 원래 브라우저에 노출되는 값이라 가능한 것이고, 새로 노출된 것은 없다).
    - 🔴 **작업73 의 "lottie-web 런타임 gzip 250KB" 가 틀린 수치였다**(커밋 `2be0e621` 로 정정). full 빌드의 **raw** 값이고 실측은 `lottie_light`(svg 전용) **gzip 45.7 / brotli 39.4KB** 다. 그 잘못된 수치로 런타임을 "애초에 배제"했었는데, 채운에서 다시 재 보니 **결론이 뒤집혔다** — 글로우가 있는 소재는 구운 WebP 가 268KB(320px 은 644KB)나 되고 런타임은 48KB(brotli)에 벡터라 60fps 로 선명했다. **소재가 단순 도형이면 굽고, 글로우·블러·다프레임이면 런타임**을 쓴다. LCP 는 굽는 것으로 피하지 말고 지연 로딩으로 푼다.
    - 🔴 **눈으로 판단하지 말고 재야 하는 것을 또 확인했다.** ①"시트가 첫 열기만 끊긴다" → BirthForm 마운트를 의심해 한 프레임 미뤘는데 **차이 0**. CPU 프로파일을 뜨니 JS 는 5ms 미만이고 브라우저의 스타일·레이아웃·페인트가 38.8% 였다(전면 시트의 **첫** 페인트 값). 유휴 시간에 껍데기를 미리 그려 롱태스크 96~118ms → 55~66ms. ②"물고기가 왼쪽에 붙어 보인다" → 2px 씩 세 번 밀었는데 체감이 없었고, 픽셀로 재 보니 **88px 상자 안에서 잉크가 x=4~87 을 오갔다**(위치가 아니라 헤엄치는 폭 문제). 한 번에 20px 옮겨 최소 거리 16→23px.
    - 채운 쪽 정리도 같이 했다(죽은 코드 441KB·597줄, 히어로 포스터 397→248KB, 마크 좌표 4곳 → `lib/mark-shape.ts` 한 곳). **포스터를 WebP 로 바꾸지 않은 이유**는 OG 카드 두 곳이 런타임에 그 파일을 쓰고 next/og 가 Windows 로컬에서 검증이 안 되기 때문 — 한해설의 `vercel-og-live-verify` 교훈과 같은 자리다.

76. 🔴 저녁 릴스만 실패 → 컨테이너 일시 오류 재시도 + 채널별 실패 보고 (2026-08-02, 커밋 `bcd08e1e`) — 저녁 워크플로에서 **릴스만** 실패하고 캐러셀·스토리·유튜브·틱톡은 정상 게시됐다. 텔레그램엔 "실패, 로그 확인" 한 줄만 가서 무엇이 빠졌는지 알 수 없었다.
    - **원인**: 컨테이너 **생성(`postMedia`)은 성공**했고, 그 다음 Meta 트랜스코딩이 `status_code=ERROR / "Media upload has failed with error code 2207052"`(Meta 쪽 일시 오류)로 죽었다. 재시도 로직이 `postMedia` 안에만 있어서 이 단계는 **한 번 만에 포기**했다. 🔴 **이 에러는 API 응답의 `data.error` 객체가 아니라 `status` 문자열 안에 코드가 들어온다** — 그래서 기존 `isTransientFetch`(error 객체 검사)로는 구조적으로 못 잡는다. 그리고 `ERROR` 는 컨테이너의 **최종 상태**라 같은 컨테이너를 다시 폴링해봐야 소용없고, 반드시 **새 컨테이너**를 만들어야 한다.
    - **수정**: `createFinishedContainer`(생성→FINISHED 대기, 일시 오류면 새 컨테이너로 최대 3회·20/40s 백오프, 시도마다 캐시버스터 salt 변경). 규격 위반(2207004 용량·2207005/2207026 포맷·2207006 길이·2207009 화면비·2207010 해상도)은 **재시도해도 같은 결과라 즉시 실패**시킨다 — 전부 재시도로 두면 못 올라갈 파일에 10분을 쓴다. 코드를 못 읽으면 재시도 쪽. 캐러셀 아이템/부모 컨테이너도 같은 경로로 통일.
    - **🔴 부분 실패를 통째 재실행하면 성공분이 중복 게시된다** — 게시 스텝은 `always()` 라 "5개 중 1개 실패"가 정상 경로인데, 재실행 수단이 `instagram_only` 뿐이라 캐러셀·스토리까지 다시 올라간다. → `workflow_dispatch` 에 **`only` 입력**(예: `-f only=reel,story`) 신설 + 채널 선택을 "게시 대상 채널 결정" 스텝 한 곳으로 모음(`steps.plan.outputs.channels` 를 `,a,b,` 로 패딩해 `contains` 오탐 방지). 기존 `skip_instagram`·`instagram_only` 도 이 스텝이 흡수.
    - **보고 개편**(`src/lib/post-report.ts` + `telegram-social-report.ts`): 게시 스크립트 5개가 채널별 성공/실패를 `generated/instagram/post-report.json` 에 남기고, 텔레그램은 **"총 5개 중 1개 안 올라감"** + 채널별 ✅/❌ + 에러 요약 + **실패분만 재실행하는 명령**을 보낸다. 분모는 워크플로가 넘기는 `HHS_CHANNELS` 기준이라 `only` 재실행 시에도 맞는다. 기록이 아예 없는 채널은 `⏭️ 실행되지 않음`으로 잡아 재실행 목록에 포함. 성공 알림도 같은 스크립트(`telegram:report`)라 실제 게시된 채널만 적는다. 실패 첨부도 **안 올라간 채널의 원본만** 보낸다(종전엔 항상 카드 전량+릴스+스토리).
    - **복구**: `gh workflow run instagram.yml -f only=reel` 로 릴스만 재게시(Media ID `18124568236763878`). 나머지 4스텝 skipped 확인 = 중복 없음.
    - **정리(같은 날)**: ①`skip_instagram`·`instagram_only` **입력 제거** — `only` 하나로 전부 표현된다(인스타만=`carousel,reel,story`, 유튜브·틱톡만=`youtube,tiktok`). 같은 걸 세 가지로 표현하던 것을 하나로 줄였고, 작업53의 재실행 안내도 갱신했다. `only=","` 처럼 유효 채널이 0개면 **아무것도 안 올리고 "성공"으로 끝나므로** 명시적으로 실패시킨다. ②`postMedia`·`waitForFinished` **비공개 전환** — 밖에서 부르면 재시도 없는 경로가 생기고, 그게 이번 버그의 구조 그대로다. 외부에는 `createFinishedContainer`/`publishSingleMedia`만 연다.
    - 테스트 11건 CI 편입(`test:post-report`·`test:instagram-api`): 2207052 재시도 판정, 규격 위반 즉시 실패, 실제 08-02 상황의 보고 문구·재실행 명령.
    - 검증: tsc · ESLint(src 전체) · **테스트 156/156** · 빌드 · 워크플로 YAML 파싱 · plan 스크립트 8케이스 `bash -e` 실측(빈값/단일/복수/오타/`,`/공백) · 라이브 재실행에서 릴스 게시 성공 + 나머지 4스텝 skipped 확인.

77. 🔴 홈 인라인 광고가 첫 렌더에서만 뜨던 문제 (2026-08-03, 커밋 `77b696e4`) — 사용자 신고 "오후 구분선 뒤 광고가 오늘 날짜일 때만 나온다". **날짜 로직 문제가 아니었다.** 노출 조건은 `showMidBanner = prevHour < 12 && currHour >= 12` 로 날짜 무관이고, 실측상 모든 날짜에 오전·오후 경기가 다 있다(8/02~8/08).
    - **원인 = 리마운트.** 인라인 `<ins>` 가 목록 안에 있었는데 그 목록은 `key={list:${selectedDate}|${sport}|...}` 라 날짜·필터가 바뀔 때마다 통째로 리마운트된다. 애드핏 SDK 는 **페이지당 한 번만** 문서를 훑으므로(작업71·`ads-ready.ts`) 새로 태어난 `<ins>` 는 아무도 스캔하지 않고, `AdfitBanner` 의 재스캔 안전망도 `hasFilledAd()`(상단 배너가 채워져 있음)에 걸려 구제하지 못한다. **정확히는 "오늘만"이 아니라 "첫 렌더만"** — 오늘로 되돌아와도 빈칸이다. 기본 선택이 오늘이라 그렇게 보였을 뿐. PC·모바일 공통(구조 문제라 규격 무관).
    - **수정 = 광고를 key 밖 고정 슬롯으로.** 목록을 `amGames`/`pmGames` 두 블록으로 쪼개고 그 사이에 광고를 둔다. 위·아래만 리마운트되고 `<ins>` 는 DOM 에 남는다. **형제 순서도 고정해야 한다** — DOM 위치가 바뀌면 브라우저가 광고 iframe 을 재로드해 중복 노출 소지. 구분선은 오전·오후 둘 다 있을 때만 표시하고, 한쪽만 있는 날엔 광고가 목록 끝(또는 머리)에 붙는다. **감춰 두는 쪽이 오히려 무효 노출이라 정책상 위험**하므로 일부러 그렇게 뒀다.
    - **검증 요령(재사용)**: 헤드리스에서는 SDK 가 광고를 안 채워 "뜨는지"는 못 보지만 **리마운트 여부는 볼 수 있다.** 광고와 목록 안 카드에 각각 `dataset` 표식을 박고 날짜를 8/03→8/04→8/03 로 옮기면, **카드 표식만 사라지고 광고 표식은 남아야** 정상(실측 그대로 나옴). ins 개수 PC 3·모바일 2 중복 없음, 위치는 마지막 오전(10:50)과 첫 오후(15:00) 사이, PC 728 breakout 정상(x=356 = 1440 정중앙), 가로 스크롤 0. tsc·ESLint·build 통과. 실제 채워짐은 사용자가 라이브에서 확인 완료.
    - **남은 관측**: 애드핏 대시보드에서 인라인 유닛(`한해설_PC_인라인`·`한해설_Mobile_인라인`) 노출수가 뛰는지. 그동안 첫 렌더 1회분만 잡히고 있었으므로 수치가 눈에 띄게 올라야 진짜 검증이다.

78. 🔴 스케줄러 무성 실패 3종 + 홈 payload 49.5KB 절감 (2026-08-03) — 전체 코드/워크플로 최종 점검. 라이브 장애는 없었지만 **실패해도 초록으로 끝나는 경로**가 여럿 있었다.
    - **🔴 push 재시도 루프가 소진돼도 스텝이 exit 0 이었다** (`crawl.yml`·`crawl-results.yml`·`crawl-standings.yml`). 루프의 마지막 명령이 `sleep` 이라 종료코드가 0. 편성·결과·순위가 몇 시간째 안 올라가도 Actions 는 계속 초록. `crawl.yml` 은 그 위에 `updated=true` 까지 찍어, **push 도 안 된 SHA 로 Vercel 배포를 6분 기다리다 TIMEOUT** — 실패 원인이 "빌드 실패"로 잘못 보고되는 경로였다. → `pushed` 플래그 + 소진 시 `exit 1`. **버그 버전을 실제로 돌려 exit 0 이 나오는 것, 고친 버전이 exit 1 을 내는 것 둘 다 `bash -e` 로 실증했다.**
    - **재시도가 아예 없던 곳 둘** (`crawl-starters.yml` :47 / `generate-match-insights.yml`). 매시 결과 크롤이 :13·:43 에 돌고 몇 분 걸리므로 겹치는 창이 실재한다. pull 한 번 → push 한 번이라 그 사이에 끼면 그대로 실패. → 같은 재시도 루프로 통일. starters 는 `pull` 을 `add` 앞에서 뒤로 옮겨 **커밋 후 리베이스**(autostash 의존 제거).
    - **🔴 미디어 준비가 실패해도 게시가 돌았다** (인스타 오전·저녁). 게시 스텝 조건이 `always()` 라, 카드/릴스/스토리 생성이나 `insta-media` push 가 깨져도 게시가 진행된다. 그 브랜치엔 **어제 미디어가 그대로 남아 있고** 게시 스크립트는 raw CDN URL 을 보므로 **어제 것을 오늘 다시 올린다.** → push 스텝에 `id: media` 를 주고 조건을 `!cancelled() && steps.media.outcome == 'success'` 로. 게시 채널끼리의 독립성(작업76)은 그대로 유지된다.
    - **텔레그램 `curl -s` 무성 실패 2곳**(`notify-match-insights`·`social-stats`). 400 이어도 exit 0 이라 알림이 안 가도 초록. → 응답 `"ok":true` 검사 + 실패 시 `exit 1`. social-stats 는 4096자 초과 대비 **node 로 문자 단위 자르기**(`cut`/`head` 는 바이트·줄 단위라 한글에서 어긋난다).
    - **최적화 — 홈 초기 payload 369.5KB → 327.1KB (42.4KB, 11.5%)**: `loadScheduleData()` 가 `schedule.json`(46KB)에 `worldcup.json`(104경기·49.5KB)을 합쳐 돌려주는데, 대회가 끝나(~2026-07-20) 홈 기본 뷰엔 한 경기도 안 걸리면서 **편성표 본체보다 큰 무게**가 매 로드마다 실려 나갔다(작업66에서 발견만 하고 미룬 항목). → `page.tsx pruneSchedulesForClient`(오늘 이후만) + `ScheduleClient` 가 과거 날짜를 열 때 `schedule-archive.json` 과 **같은 지연 fetch 로 `/worldcup.json` 을 받는다.** 리그명이 아니라 **날짜로 자르므로** 다음 대회의 미래 경기는 그대로 통과한다. JSON-LD 는 원본에서 만들어 색인 영향 0.
    - **재발 방지 가드 `test:workflow-push`**(CI 편입, `test.yml` `paths` 에 `.github/workflows/**` 추가 — 안 넣으면 워크플로만 고친 커밋에서 가드가 안 돈다). 숫자 재시도 루프(`for i in 1 2 3 4 5; do`)만 대상으로 잡는다 — `for row in $rows; do` 같은 **반복 처리 루프**까지 잡으면 항목별 실패 처리(`auto-publish-draft` 의 `|| tg`)가 오탐된다(실제로 걸려서 좁혔다). 버그를 되돌려 fail 나는 것 실증.
    - **확인만 하고 안 건드린 것**: 8/02 저녁 릴스 실패는 **작업76 이전 워크플로로 돈 마지막 실행**이었고(스텝 이름이 옛것) 원인도 그때 고친 2207052 → 재발 아님. `GH_PAT_SECRETS_WRITE` 는 비어 있지만 틱톡이 refresh token 을 회전시키지 않아 경고만 뜨고 통과(수개월 무사고). `middleware` 가 `?date=` 를 301 로 떼는데 `ScheduleClient` 는 여전히 그 파라미터를 URL 에 쓴다 — 공유 링크에서 날짜가 빠질 뿐 크래시는 없어 이번 스코프 밖.
    - 검증: tsc · ESLint · **테스트 159/159**(신규 3) · 빌드 425 페이지 · 워크플로 13개 YAML 파싱 · 재시도 루프 `bash -e` 동작 실측(성공/pull실패/push실패) · **프로덕션 서버 헤드리스 실측 13항목 전부 통과**(홈에 월드컵 0건, 초기 로드에서 `worldcup.json` 미요청, 과거 날짜 진입 시 지연 fetch 발생 + 결승 `스페인 vs 아르헨티나` 표시, 콘솔 에러 0).
    - **배포 후 라이브 실측**: 홈 HTML **344.3KB → 305.2KB**(39.1KB, 11.4%), `X-Vercel-Cache: PRERENDER` 유지. 라이브 7항목 통과(카드 17개, 애드핏 ins 3개, 가로 스크롤 0, 과거 날짜 지연 fetch 정상, 콘솔 에러 0). **배포 반영에 약 2분** 걸렸다(20초 간격 폴링 4회).

79. 주간 글감 루프 1회전 + 8월 큐 세팅 (2026-08-03) — 작업55·61로 고친 글감 파이프라인이 **실제로 한 바퀴 도는 걸 처음 끝까지 확인**했다.
    - **작업61 요일 수정이 먹었다.** 이슈 #30 의 추천 5개 발행일(8/13 목·8/14 금·8/18 화·8/19 수)을 전수 대조해 전부 정확. 이슈가 계산한 "순차 큐가 8/12 까지 차 있어 8/13 이 첫 빈 슬롯"도 큐를 세어 보니 맞았다.
    - 추천 4개를 `(고정: 날짜)` 로 박고, 예비 큐의 `jeong-hoo-lee-mlb-broadcast-2026` 을 메인으로 승격하며 **예비 쪽 줄은 지웠다**(안 지우면 다음 주에 또 제안된다). 기존 발행글과 가까운 항목(손흥민 8월 vs 7/30 발행분)에는 각도를 가르라는 주석을 큐 줄에 같이 적었다.
    - **월요일 수동 1편 발행**: `/guide/disney-plus-mlb-broadcast-spotv`. 디즈니+ 가 7/27 부터 SPOTV 협약으로 MLB 를 중계하는데 **하루 한 경기**라 대체재가 아니라는 게 요지. 규모는 우리 데이터로 냈다(7일치 MLB 48경기 = SPOTV NOW 42 · SPOTV 4 · Apple TV+ 2, 디즈니+ 는 주 7경기).
      - **🔴 한국어 해설 여부가 어느 보도에도 없다** → 단정하지 않고 "확인 안 됨"으로 썼다. 한해설의 핵심 질문인데 보도자료에 그 줄이 없는 것 자체가 글의 논점이 됐다. SPOTV NOW 요금도 공개 페이지에 없고 집계 블로그 한 곳뿐이라 **아예 안 썼다**(근거 부족).
      - 최근 두 편이 둘 다 `###` 소제목 + 표 1개 구조라, 이 글은 **소제목도 표도 없이 문단으로만** 갔다(`guide-style.md` 의 "찍어낸 느낌" 방지). `lint:guides` 오류 0 경고 0, 본문 1,125자.
    - 검증: 로컬 프로덕션 헤드리스 12항목 + 라이브(NewsArticle JSON-LD · `max-image-preview:large` · 전용 OG 이미지 200 · 목록/사이트맵/RSS 포함 · 자동 내부링크 5개 · 모바일 390px 넘침 0) · IndexNow 160 URL 통지.

80. 🔴 CSS 유실 시 상단 배너 전면 확대 — 에셋 스큐 자가복구 (2026-08-04, 커밋 `dad53dd7`) — 아이폰 사파리 신고 "링크로 들어가거나 탭이 미리 열려 있으면 fadeby 배너가 화면 전체로 확대돼 나오고, 새로고침하면 인트로가 정상 동작". **작업51 에서 SW 루트 SWR 을 폐기했는데도 같은 증상이 남아 있었고, 원인은 SW 가 아니었다.**
    - **원인 = 스타일시트 404.** 브라우저가 옛 HTML 을 들고 있으면 그 HTML 이 가리키는 `/_next/static/css/<contenthash>.css` 가 이미 지워져 404 난다 — **Vercel 은 이전 배포의 정적 파일을 안 남긴다**(라이브에서 옛 해시 요청 시 `404 not-found.txt` 확인). 코드 푸시마다 Tailwind 출력 해시가 바뀌므로(이번 배포도 `84c9735e`→`5deafc36`) 창이 계속 열린다.
    - **왜 하필 배너가 커지나**: `next/image fill` 은 **인라인 스타일**로 `position:absolute; inset:0; width/height:100%` 를 박는다. Tailwind 가 없으면 부모의 `relative h-[136px] overflow-hidden` 이 안 먹어 기준이 뷰포트가 되고, 인트로의 `fixed inset-0` 도 풀려 `static` 으로 아래로 밀린다. 즉 **인트로가 사라진 게 아니라 화면을 못 덮은 것.**
    - **재현법(재사용)**: Playwright 로 `**/_next/static/css/**` 만 404 fulfill 하고 라이브를 로드한다. webkit(iPhone 13)·chromium(Pixel 7) 둘 다 신고 화면 그대로 나온다(`intro=374x5781(static)` · `img=390x664@0` = 전면). **컨텍스트를 새로 만들어야 한다** — 같은 컨텍스트에서 이미 로드했으면 CSS 가 1년 immutable 로 캐시돼 404 가 안 걸린다.
    - **수정**: ①`globals.css` 에 센티널 `:root{--hhs-css:1}` ②`layout.tsx` head 인라인 스크립트가 센티널이 비면 **세션당 1회** `location.reload()` — 스크립트는 앞선 스타일시트 로드를 기다리므로 **첫 페인트 전에** 갈리고 사용자는 깨진 화면을 못 본다. 무한 새로고침 방지로 `sessionStorage` 가드, 스토리지를 못 쓰면(프라이빗) 리로드하지 않는다 ③인트로 오버레이(`fixed/inset/z`)와 배너 컨테이너(`relative/overflow`)에 **클래스와 같은 값을 인라인으로도** 박아, 자가복구가 실패해도 전면 확대가 구조적으로 불가능하게 했다(높이는 sm 브레이크포인트로 갈려서 클래스에만 둔다).
    - **🔴 404 응답도 `document.styleSheets` 에 항목으로 잡힌다** — 개수로는 로드 성공을 판별할 수 없어 CSS 변수를 센티널로 쓴다.
    - 검증(로컬 프로덕션 + 라이브, WebKit iPhone): 정상 `css="1" retry=null img=366x136` / CSS404 지속 `css="" retry=1 img=374x134`(리로드 1회로 멈춤, 폭발 없음) / CSS404 후 복구 `css="1" retry=1 img=366x136`(자가복구). tsc·ESLint·빌드 425 페이지 통과.
    - **남은 미확인**: 사파리가 왜 옛 HTML 을 재사용하는지(HTML 응답은 `max-age=0, must-revalidate`). 탭 폐기 후 복귀 시 캐시 재사용이 유력하나 원격으로 증명 못 했다. 위 수정은 트리거와 무관하게 이 부류를 막는다. **이미 옛 HTML 을 들고 있는 방문자는 그 HTML 에 자가복구 스크립트가 없으므로 한 번은 여전히 깨진다** — 그 뒤 새 HTML 을 받으면 보호된다.

81. 🔴 자매 사이트 인바운드 링크 — 배너가 봇에게 안 보이고 있었다 (2026-08-04, 커밋 `1fa23f92`·`ca41300a`) — 채운 서치콘솔이 3개월째 **색인 0**이었고, 원인을 따라가니 여기였다.
    - **채운 쪽 기술 SEO 는 멀쩡했다**(200 · `index, follow` · canonical 자기참조 · 사이트맵 28쪽 · 본문 서버 렌더 · 고아 0). 실제 상태는 12쪽 전부 "발견됨 – 현재 색인이 생성되지 않음" + **최종 크롤링 "해당사항 없음"** — URL 목록만 받고 한 번도 가져가지 않은 상태였다. 신규 서브도메인에 **외부 인바운드 링크가 0**이면 구글은 크롤 예산을 안 쓴다.
    - **🔴 좌측 `ChaeunSideBanner` 는 검색봇에게 존재하지 않는다.** `SideBanners` 가 `"use client"` + `useAdsReady()` 게이트라 조건이 맞기 전엔 `null` 을 내서 **서버 HTML 에 `<a href>` 가 아예 안 실린다.** 게다가 `hidden xl:flex`(≥1280px)라 **모바일 우선 색인**을 하는 구글에는 렌더 후에도 `display:none`. 실측: `curl https://haeseol.com/ | grep -c chaeun` = **0**. 작업60·65 로 공들인 배너가 사람 눈에만 보이고 있었다.
    - **수정**: `SiteFooter.tsx`(서버 컴포넌트, 전 페이지 1,826쪽, 전 화면폭)에 채운·fadeby 텍스트 링크. **🔴 그 줄을 지우면 두 사이트의 발견 경로가 다시 0이 된다** — 배너를 손보더라도 링크는 남길 것.
    - **교훈**: 홍보 배너와 SEO 링크는 다른 물건이다. 배너는 보이면 되고, 링크는 **서버 HTML 에 있고 모바일에서 안 숨겨져야** 한다. 자매 사이트를 새로 붙일 때 이것부터 본다.
    - 같은 날 채운·fadeby 쪽 작업(착지 페이지·IndexNow·RSS·GA4)은 각 레포 `CLAUDE.md` 참조.
    - **🔴 상단 fadeby 배너(작업50)의 href 가 구 도메인 `fadeby.vercel.app` 이었다** — 그 주소는 리다이렉트 없이 같은 사이트를 200 으로 서빙하고 있어서, 한해설에서 **가장 눈에 띄는 자리의 링크 가치가 정작 키우려는 도메인에 안 쌓이고 있었다.** `fadeby.haeseol.com` 으로 교체(커밋 `a4a31433`). fadeby 쪽에도 옛 호스트 308 리다이렉트를 걸었지만, **링크는 처음부터 최종 주소를 가리켜야 한다**(리다이렉트를 한 번 타면 그만큼 샌다). 자매 사이트 도메인이 바뀌면 이 배너부터 볼 것.
    - **GA4 ↔ 서치콘솔 연결 시 주의**: 한해설은 **`https://haeseol.com/` URL 프리픽스** 속성을 골라야 한다. `haeseol.com` **도메인** 속성은 서브도메인을 전부 포함해서 채운·fadeby 검색어가 한해설 리포트에 섞인다(www 는 non-www 로 307 리다이렉트라 대상이 아니다).

82. 🔴 쇼츠 피드 배포 중단 → 아침·저녁 게시물 중복 제거 + 후킹 문구 (2026-08-05, 커밋 `4cf96a15`) — "어제 올린 것만 조회수가 한 자리"라는 신고. 채널 RSS 로 시계열을 뜨니 **절벽이 2026-08-04 19:04 KST 업로드부터** 정확히 시작(8/03 저녁 501 · 8/04 아침 145 → **8/04 저녁 4 · 8/05 아침 0**).
    - **우리 코드 결함이 아니었다.** Data API 로 정상분과 전수 비교: `privacyStatus: public` · `uploadStatus: processed` · `madeForKids: false` · `contentRating: {}` · 태그 · 카테고리 · 커스텀썸네일 전부 동일, `/shorts/<id>` 200(리다이렉트 없음 = 쇼츠 판정 정상), 업로드·댓글 로그 정상, 소셜 파이프라인 마지막 코드 변경은 8/03 인데 그날 저녁분은 501 이 나왔다. 채널 위반·제한도 없음.
    - **🔴 Studio "노출수"로 판단하면 안 된다** — 노출수는 검색·탐색 썸네일만 세고 **Shorts 피드는 안 센다**. 정상분이 노출 112 / 조회 503 인 이유가 이것. 결정적 화면은 **동영상 분석 → 분류 `트래픽 소스`, 기간 `게시 이후`**(기본 28일은 어제·오늘이 범위 밖이라 전부 `—` 로 나온다 — 데이터가 없는 게 아니다). 결과: 8/04 저녁분 합계 6 중 **Shorts 피드 3**, 채널 페이지 3, 검색 0. 정상분은 피드에서만 400+. **유튜브가 피드 배포를 껐다.**
    - **원인 = 저녁·다음날 아침이 같은 게시물이었다.** 저녁은 "내일 경기", 다음날 아침은 "오늘 경기"라 **대상 날짜가 같다**(evening 8/4 → 8/5, morning 8/5 → 8/5). 제목이 `getMainHighlight(today)` 하나로 만들어져 둘 다 `이정후 MLB 한국어 중계 ⚾ 8/5(수) #Shorts` 로 **글자까지 동일**했고, `pickHookImage(today)` 도 날짜만 키로 써서 **커버 배경 이미지가 같았다**. 몇 달 누적(181개)하다 임계를 넘은 것으로 본다. 종전 "morning=legacy / evening=v2 라 차별화돼 있다"는 인식은 **영상 만드는 방식**만의 얘기였다.
    - **수정(사용자가 감축 대신 차별화를 선택)**: `src/lib/post-slot.ts`(대상 날짜로 아침/저녁 판정 + 날짜 기반 문구 순환, **저녁은 2칸 밀기** — 1칸만 미니 형태가 비슷한 문장이 짝지어지는 날이 실측으로 나왔다) · `src/lib/shorts-title.ts`(슬롯별 후킹 제목·설명 첫 줄, 선수면 "출격/나옵니다"·매치업이면 "시작/열립니다", 검색 키워드는 문장 안에 유지, 100자 상한) · `pickHookImage(today, slot)`(배경 이미지 분리, 우연히 같은 칸이면 한 칸 밀기) · `reel-title-card`(첫 프레임 문구도 슬롯별 풀) · `instagram-api`(캡션 첫 줄 후킹).
    - **가드 `test:shorts-title` 7건 CI 편입** — 아침·저녁 제목이 같아지면 실패. 길이·`#Shorts`·날짜·키워드 유지도 검사.
    - 검증: tsc · ESLint · 신규 7건 + 인스타/틱톡 스위트 · 빌드 425 페이지 · **첫 프레임 카드 2종 실제 렌더**(배경·문구 모두 다름, 레이아웃 정상) · CI success. **사이트 화면 변화 0**(바뀐 라이브러리는 전부 게시 스크립트 전용, `src/app` 참조 0건).
    - **관찰**: 이미 눌린 건 바로 안 풀린다. 1~2주 뒤 Shorts 피드 조회가 돌아오는지 보고, 안 되면 하루 1회 감축(`instagram-morning.yml` 의 `ALL=` 에서 `youtube` 제거 — 저녁이 아침보다 2~5배 잘 나온다).

83. 🔴 히어로 선정 개편 + 커버 후킹 도입 (2026-08-05, 커밋 `16020a36`) — "커버에 후킹이 필요하다"는 요청에서 시작했는데 코드를 뜯어보니 결함이 두 층이었다.
    - **🔴 L1 — `BIG_TEAMS` 가 리그별 맵이라 리그명이 안 맞으면 팀 점수가 0이 된다.** 실측: `팀 K리그 vs 맨시티`(쿠팡플레이 시리즈 19:00) **20점 = 롯데 vs 키움과 동점, 후보 16위**. `BIG_TEAMS.프리미어리그` 에 맨시티가 있어도 이 경기 리그는 `쿠팡플레이 시리즈` 라 조회 자체가 안 됐다. 첼시·유벤투스·밀란도 같은 이유로 0점. **리그가 아니라 팀이 값어치인 경기가 실재한다.** 거기에 `koreanPlayer` 30 이 단일 최대 가중치라 평일엔 MLB 코리안리거가 상시 1위였다.
    - **수정**: `GLOBAL_BIG_CLUBS`(리그 무관 팀명 매칭, 둘 다 20 / 한쪽 12, 리그 기반 점수와 `Math.max` — 중복 가산 금지) · `EVENT_LEAGUE_TIER`(`쿠팡플레이 시리즈` 15 · `클럽 친선경기`·`카라바오컵` 10) · `koreanPlayer` **30→18** · `homeEvent` +10(내한경기에 빅클럽이 끼면) · `repeatPenalty` −12(직전 2일 히어로 팀) · `norm()` 공백 제거(데이터는 `AT. 마드리드`, 상수는 `AT.마드리드` 였다).
    - **🔴 글로벌 빅클럽 세트만 넣으면 효과가 0이다.** 이벤트 등급까지 같이 넣고 `koreanPlayer` 를 30 으로 두면 7일 시뮬레이션 결과가 현행과 **완전히 동일**했다. 실제로 작동한 레버는 코리안 가중치 하향뿐이고 나머지는 보조다. **가중치는 눈대중 금지 — 7일 시뮬레이션을 돌려서 볼 것.** MLB·KBO·NBA 팀은 `GLOBAL_BIG_CLUBS` 에 **넣지 않는다**(이미 리그 스코프로 받고 있어 중복 가산하면 코리안리거가 다시 부푼다).
    - 결과: 7일 다양성 **6/7 → 7/7**(8/05 팀 K리그 vs 맨시티 · 8/08 첼시 vs AC 밀란 · 8/09 맨시티 vs AT. 마드리드). 코리안리거는 4/7 로 남는다.
    - **연속 방지 데이터 출처**: `schedule.json` 은 오늘부터 7일치라 어제가 없다. 과거 히어로는 `public/schedule-archive.json`(2026-05-19~)에서 읽는다. `recentHeroTeams()` 안에서는 감점을 안 건다 — 또 과거를 보면 재귀가 안 끝난다.
    - **L2 — 커버 후킹 `src/lib/cover-hook.ts` 신설**. 슬롯당 문구 풀 **8개**(3~4개면 같은 틀이 사나흘마다 돌아온다). 틀은 사람이 쓰고 코드가 값만 채운다 — LLM 생성은 안 쓴다(봇처럼 보이게 만든 원인은 틀 반복이 아니라 작업82 의 "글자까지 동일"이었다). `when` 조건으로 시간대·요일 안 맞는 문구는 후보에서 뺀다(`퇴근하고`=저녁 경기, `오늘 밤 지나면`=새벽 경기, `평일에`=평일).
    - **🔴 두 슬롯은 구도부터 다르다**(커밋 `6e38ae58` 로 최종 확정) — 아침 = **사진 66% + 하단 솔리드 블록**(`#0b0d12`, 경계에 앰버 라인, 블록 안 좌측 정렬·세로 중앙) / 저녁 = **풀블리드 + vignette**(경계선 없음, 중앙 정렬). 여기에 액센트 색(앰버 `#ffb02e` / 라임 `#8fff3d`) · 문구 순서(작은줄→큰줄 / 큰줄→설명줄) · 배경 사진 · 영상 경로(v1/v2)가 얹힌다. **`HHS_LEGACY_MORNING` 의 뜻이 바뀌었다**: "V7 카드를 쓰는가" → "릴스 v1 첫 프레임용 9:16 을 하나 더 만드는가". `renderHookV7` 은 파일에 남아 있으나 게시 경로에서 빠졌다.
    - **🔴 두 슬롯을 가르는 축은 "구도" 하나뿐이다.** 같은 날짜·같은 히어로를 대상으로 하는 쌍이라 구분이 어렵다. 하루에 걸쳐 네 번 시도해 얻은 결론: ①**색만**(앰버/라임)은 썸네일 크기에서 안 읽힌다 ②**여백 조정은 역효과** — 아침을 28px 올렸더니 세로 위치가 저녁 구간(928/1055/1125)으로 들어가 **더 닮아졌다**(한 문제를 고치다 다른 걸 깎아먹음) ③**정렬만**(좌측/중앙)은 골격이 그대로라 "텍스트만 바뀐" 느낌 ④**구도**(분할/풀블리드)만 작동한다. **반투명 패널안은 실패** — 사진이 비쳐 저녁 vignette 와 구분이 안 되고, 경계를 흐리는 순간 갈리는 축 자체가 사라진다. 원래 V7(좌패널)이 그 구조 차이 역할을 하고 있었는데 후킹이 안 들어가서 걷어냈다가 같은 문제를 다시 만난 것이다 — **구조를 없앨 때는 그게 뭘 하고 있었는지 먼저 볼 것.**
    - 날짜·요일을 흰색으로. **강조가 둘이면 시선이 갈려 어느 쪽도 안 읽힌다.** 줄바꿈은 **어절 단위** — 강조 조각 기준으로 자르면 `맨시티가` 가 `맨시티 / 가` 로 갈린다.
    - **🔴 조사는 `src/lib/josa.ts` 를 쓸 것.** `${who}는` 을 고정했다가 `김혜성는 SPOTV NOW` 가 나왔다(작업58 `아스날는` 과 같은 부류). 그 파일이 이미 있는데 안 쓰고 있었다. **조사 검사를 생성 문장 정규식으로 하면 안 된다** — `쿠팡플레이` 처럼 고유명사가 이/가/은/는 으로 끝나는 경우가 흔해 조사와 구분이 안 된다(실제로 `쿠팡플레이`의 `이`를 조사로 잡아 오탐). 템플릿을 직접 호출해 받침 있는/없는 이름을 넣어 검사한다.
    - **쇼츠 제목 풀 4→8**, `hookContext` 가 `coverHookContext` 를 재사용해 커버와 제목의 주인공을 하나로 맞췄다(종전엔 `pickHeroMatch` 를 직접 불러 연속 방지가 안 걸렸다). **풀 크기는 생성 결과로 셀 수 없다** — 팀명·시각이 매일 달라 풀이 4개여도 문자열은 다 다르게 나온다. 풀 배열을 export 해 길이를 검사한다.
    - **영상까지 전부 반영됨**(실제로 5종 생성 후 첫 프레임 육안 확인): 아침 릴스 v1(12.0s) · 저녁 릴스 v2(15.6s) · 틱톡 변형(`noUrl`, `한해설` 한글 브랜드 유지) · 캐러셀 1장 · 스토리. 부수 개선 — 아침 릴스 첫 프레임이 4:5→9:16 이 되며 **위아래 검은 띠가 없어졌다.**
    - 새 가드 `test:cover-hook` 6건 CI 편입(같은 날 아침·저녁 문구가 같아지면 실패 = 작업82 재발 방지). 검증: tsc · ESLint · **테스트 173건 fail 0** · 빌드 434페이지 · CI success.
    - **커밋 순서**: `16020a36`(구현) → `50341309`(문서) → `b3941261`(아침 여백 — 이 시도가 위 ②) → `6e38ae58`(구도 분리, 최종). `b3941261` 의 `LIFT` 는 아침이 새 경로로 빠지며 저녁 전용이 돼 제거됐다.
    - **관찰**: ①오늘 저녁 워크플로가 첫 실전 — 텔레그램 보고에서 5채널 전부 ✅ 인지 ②히어로가 유럽 빅클럽로 옮겨가 `이정후 한국어 중계` 류 검색 유입이 주는지(2~4주, `social-stats`) ③**작업82 쇼츠 피드 회복 여부가 이 변경과 섞였다** — 회복돼도 둘 중 뭐가 먹었는지 못 가른다. 안 되면 다음 레버는 영상 독창성(TTS·실사컷). 상세 [[project-hero-cover-hook]].

84. 🔴 조회수 하락 조사 → 중복 축 하나 더 + 유튜브 스텝 오판정 (2026-08-07, 커밋 `955a683f`) — "유튜브도 인스타도 조회수가 낮아졌다"는 신고로 실측. 채널 RSS·Data API·워크플로 로그.
    - **수치**: 게시일 기준 하루 합계가 8/01 정점 1621 → 8/04 463 · 8/05 123 · 8/06 325. **8/04~8/06 하루 평균 304 = 직전 주(775)의 40%.** 다만 7/29 에 95 인 날도 있어 사상 최저 밴드는 아니다.
    - **🔴 작업82 기록 정정 — "8/04 저녁 4회"는 미성숙 영상을 잰 값이었다.** 지금 **321회**다. 실제로 죽은 채 남은 건 **8/05 아침 2회** 하나뿐이고, 그게 직전 저녁분과 글자까지 같은 제목이던 마지막 중복분이다. 중복 억제는 실재했지만 범위가 훨씬 좁았다. **하루 지난 조회수로 배포 차단을 단정하지 말 것.**
    - **🔴 중복 축이 하나 더 있었다 — 게시면.** 작업82 에서 슬롯(아침/저녁)만 갈랐고, **같은 실행 안에서** 나가는 인스타 캐러셀·릴스가 링크 UTM 만 빼고 글자까지 같은 캡션이었다(실측 `[REELS] 오늘 KIA 경기 …` = `[FEED] 오늘 KIA 경기 …`). 둘 다 `buildCaption(mm,dd,today,link)` 한 함수에 링크만 달랐다. **중복은 슬롯 × 게시면 두 축이다.**
      - `buildHookLine(today, slot, surface)` — surface = `youtube-desc`/`ig-feed`/`ig-reel`, 풀에서 다른 칸을 집는다. 한 실행의 네 텍스트(제목·유튜브설명·캐러셀·릴스)가 전부 다르다.
      - 첫 줄만이 아니라 **본문 구조**를 갈랐다: 캐러셀 = 편성표 전체(주요 3경기 + 총 경기 수) / 릴스 = 히어로 한 경기 집중. 같은 텍스트 두 번이 아니라 실제로 다른 게시물이 된다.
      - 해시태그 줄은 **순서 회전**(태그를 빼면 도달을 잃는다). 🔴 고정 상수로 나누면 몫이 0 되는 길이가 생긴다 — 태그 3개에 shift 3 이면 회전이 안 된다(가드에 걸렸다). 길이 비례로.
      - **폴백도 슬롯 × 게시면으로 갈랐다.** 종전엔 문장 하나라, 편성이 안 잡힌 날 여섯 게시물이 전부 같은 첫 줄이었다 — 정작 중복이 제일 위험한 날이다.
      - **🔴 릴스 캡션 자기모순** — 후킹 주인공은 `pickHeroForDate`(연속 방지 감점 적용)가 고르는데 경기 목록은 `pickHeroMatchesTop`(감점 없음) 순서라 둘이 갈린다. 실측: 후킹 "이정후" ↔ 목록 첫 줄 "다저스". 캐러셀은 3줄이라 섞여 안 보이던 게 릴스 1줄에선 그대로 드러났다(**3줄→1줄로 줄이면서 내가 만든 결함**). 히어로 경기를 직접 집도록 수정.
    - **🔴 유튜브 — 업로드 성공 뒤 실패가 스텝을 죽였다.** 8/07 아침 실행이 `failure` 인데 영상은 정상 공개돼 있었다. 로그: `✅ 유튜브 쇼츠 업로드 완료` 직후 `❌ 썸네일 업로드 실패: 403 "The thumbnail can't be set for the specified video."` 하나로 `exit 1`. 직전 6회는 전부 `✅ 썸네일 설정 완료` 라 일시 오류다. **그 빨간 걸 보고 재실행하면 같은 영상이 한 번 더 올라간다** — 작업53 에서 인스타 댓글에 이미 내린 결정과 같은 구조인데 유튜브만 빠져 있었다. 썸네일·댓글을 5s/15s 재시도 후 **비치명** 처리. **게시 완료 뒤 부가 작업은 절대 throw 하지 않는다.**
    - **아침 cron `0 20` → `53 19`(정시 회피).** `0 20` 이던 동안 게시가 05:47~06:08 로 안정적이다가 8/07 에 **4시간 50분** 밀려 09:54 에 나갔다("오늘 경기"인데 오전 10시). GH Actions 무료 티어는 정각 큐가 가장 붐빈다 — 저녁 워크플로는 같은 이유로 이미 `18 7` 을 쓰고 그 주석에 지연 실측이 적혀 있었다.
    - **히어로 `koreanPlayer` 18 → 26.** 작업83 에서 18 로 내린 근거는 **다양성**이었고 조회수 근거가 없었다. 히어로가 코리안리거를 벗어난 첫 두 편(8/06 저녁·8/07 아침, 둘 다 KIA)이 27·6 회로 최근 최저고, 상위 기록은 전부 코리안리거 MLB(1156·1000·878·749). 다양성은 이제 `repeatPenalty` 가 따로 맡는다. **7일 시뮬레이션으로 값을 골랐다** — 30 은 8/09 맨시티 내한까지 MLB 에 밀려 손해. **표본 2편이라 확정이 아닌 관찰 중인 가설이고, 되돌리기는 상수 한 줄.**
    - **🔴 인스타 조회수는 우리가 못 본다** — `(#10) Application does not have permission for this action`. `instagram_manage_insights` 가 없어 좋아요·댓글만 나온다. 팔로워 **4** · 게시물 **186**(작업57 시점 3명/150개). 조회수를 보려면 사용자가 Meta 앱 권한을 승인해야 한다.
    - **🔴 테스트 날짜 하드코딩을 걷어냈다.** `schedule.json` 이 오늘부터 7일치라, 박아 둔 `DATES = ["2026-08-05", …]` 가 과거가 되는 순간 `hookContext()` 가 전부 null 을 돌려주고 **폴백 경로만 조용히 검사**하고 있었다. 실패도 안 해서 죽은 줄 모른다. 실제로 그 상태였고, 그 뒤에 위의 폴백 미분리 결함이 숨어 있었다.
    - 새 가드 3건(전부 CI): 같은 실행의 게시면별 후킹이 모두 다른지 · 캐러셀·릴스 캡션이 전체/첫 줄/해시태그 줄 어디도 안 겹치는지 · 릴스 주목 경기가 후킹 주인공과 같은 경기인지. **셋 다 작성 즉시 실제 결함을 잡았다**(폴백 미분리, 태그 회전 몫 0).
    - 검증: tsc · ESLint · **테스트 177/177** · 빌드 · 캡션 4종 실제 렌더 비교 · CI success.
    - **관찰**: ①내일 아침·저녁이 첫 실전 — 텔레그램 보고 5채널 ✅ 확인 ②1~2주 뒤 조회수 회복 여부. **🔴 작업82·83·84 변경이 전부 섞여 있어 회복돼도 무엇이 먹었는지 못 가른다.** 다음 레버는 영상 독창성(TTS·실사컷) 또는 하루 1회 감축.

85. 🔴 매치 제목에 날짜 앞세우기 + 쇼츠 후킹 키워드 누락 (2026-08-10, 커밋 `3ce634f2`) — 네이버 서치어드바이저 실측에서 나온 두 결함.
    - **매치 제목이 날짜를 SERP 컷 밖에 두고 있었다.** 노출을 가장 많이 만드는 쿼리가 `2026년 07월 16일 kia 타이거즈 ssg 랜더스` 형태(**날짜+팀명**, 단일 147,103 노출)인데 종전 제목은 날짜가 45번째 글자였다. 매치 계열 상위 2개 쿼리가 **21.5만 노출에 66클릭(CTR 0.03%)** 으로 사이트 평균 0.2% 를 혼자 끌어내리고 있었다.
      - 전: `뉴욕 양키스 vs 애틀랜타 브레이브스 한국어 해설 중계 - SPOTV NOW 8월 10일 (월) | 한해설`
      - 후: `8월 10일 뉴욕 양키스 vs 애틀랜타 브레이브스 한국어 해설 중계 - SPOTV NOW | 한해설`
      - 조립을 `seo-meta.buildMatchTitle` 로 빼고, 쿼리에 안 들어가면서 4글자를 먹는 요일 `(월)` 을 제목에서 제거(H1·description 에는 유지). 실측 2,190경기 **평균 49.8자 → 45.5자**, 40자 초과 1,894 → 1,410. 해설 미확인(54건)은 라벨 자체를 뺐다 — 종전엔 `해설 정보 미확인 중계` 라는 비문이 박혀 "정보 없음"으로 읽혔다.
      - **제목 순서는 그 자리에 쓸 수 있는 유일한 공짜 레버다. 순위 자체는 못 올린다** — CTR 0.03% 의 원인이 제목이 아니라 순위일 수 있어서 효과를 보장하지 못한다.
    - **🔴 쇼츠 후킹 문구 16개 중 2개에 검색 키워드가 없었다.** `MORNING_HOOKS[3]` 에 `한국어`가, `EVENING_HOOKS[6]` 에 `한국어/중계/해설`이 통째로 빠져 있었다. 쇼츠는 제목이 검색 대상이라 날짜 회전이 그 칸에 닿는 날은 업로드 하나가 통째로 검색에서 샌다(2026-08-12 저녁분이 그 칸이었다). **기존 가드가 못 잡은 이유 = 날짜를 돌며 그날 회전이 집은 문구만 검사**해서 회전이 닿는 날에만 빨개졌다 → 풀 전체를 훑는 결정적 가드로 교체.
    - 가드: `test:seo-meta` 6건(날짜 선두·40자 내 양팀·요일 금지·미확인 라벨 제거·라벨 유지·요소 순서) + `test:shorts-title` 1건. **셋 다 되돌려서 fail 실증.** 검증: tsc · ESLint · 테스트 **186/186** · 빌드 440페이지 · 라이브 표본 8개 전부 반영 확인(robots 메타 유지).
86. 🔴 수익화 실측 판정 — 광고 경로는 닫혔다 (2026-08-10, 코드 변경 없음) — 애드핏 대시보드를 처음 열어봤다.
    - **최근 28일 적립금 501원(월 ~540원) · 실측 eCPM 118원 · 하루 광고 노출 100~150.** 최소 지급액 5만원까지 **7.7년**. 추세도 아래로(7/30~31 은 128·145원, 8/05~09 는 3~13원 — 신규 유닛 초기 입찰이 빠진 것으로 본다).
    - **🔴 추정이 40~100배 틀렸다.** "eCPM 1,000~2,000원 × 슬롯 3개 = 월 2~6만원"으로 계산했는데 실제는 540원이었다. **광고 수익은 대시보드를 보기 전에 추정하지 말 것.**
    - 월 100만원에 필요한 트래픽 = eCPM 118원 기준 **하루 20만명**(현재 110명). 그리고 **트래픽 상한 자체가 3배**다 — 우리가 실제로 이기는 쿼리의 총 노출이 월 3,400 수준이고 나머지 135만은 네이버 위젯·공식 사이트에 밀리는 자리다. **애드센스 재신청도 수익 관점에선 의미 없다**(3~5배 좋아도 월 2,000원).
    - **결론: 수익을 목표로 한 SEO·기능 작업은 근거가 없다.** 매치 CTR 을 두 배로 만들어도 540원 → 1,080원이다. 남은 구조적 자리는 **OTT 제휴** 하나뿐인데(사용자가 지갑을 여는 유일한 순간 = OTT 구독이고 우리는 그 직전에 있다) 그것도 월 1~6만원이다. 🔴 **그리고 추정할 필요가 없다 — 2026-04-15~07-30 에 쿠팡 파트너스를 전 페이지로 3.5개월 돌린 실적이 대시보드에 남아 있다.** 다만 그때 상품이 Apple 에어팟 37개라 문맥이 안 맞았으므로, 0원이었어도 "제휴 불가"가 아니라 "문맥 안 맞는 상품 불가"로 읽어야 한다.
    - 제휴 조사: **티빙·웨이브·SPOTV NOW 는 공식 어필리에이트 없음**(재조사 금지). 쿠팡파트너스가 유일하게 열린 문이나 **쿠팡플레이 구독이 수수료 대상인지 공식 확인 실패**(`partners.coupang.com` 로그인 필요). 🔴 검색하면 "된다"는 글이 나오는데 **전부 제휴 블로그다** — 사실로 취급하지 말 것. Apple TV+ 는 Performance Partners 가 있으나 "볼륨·품질 기준 충족 파트너만" 이라 승인 어려울 것.
    - 상세: auto-memory `project-monetization-verdict` · `project-seo-state`

87. 🔴 라이브 스코어가 야구에서 통째로 꺼져 있었다 + 스코어 못 받는 리그 3개 (2026-08-11) — "실시간 스코어가 잘 안 된다"는 신고. **파이프라인은 전부 정상이었고 화면 게이트 하나가 문제였다.**
    - **진단 순서(재사용)**: GH Actions 25회 전부 success → `schedule.json`/`results.json` 신선 → `/api/live` 200·76건(live 16) → **네이버 원본과 대조해 스코어 일치 확인** → 그런데 홈 카드엔 `LIVE`·`4회말`만 뜨고 숫자가 없음. period 가 보인다는 건 **결과를 이미 찾았다는 뜻**이라 룩업·머지·폴링을 한 번에 배제할 수 있었다.
    - **원인**: `ScheduleCard.tsx` 의 `showScores` 가 `finished || (isSoccer && live)` 였다. 커밋 `53045fb6`(축구 득점자 표시)에 딸려 들어간 게이트고 주석 근거는 "타 종목은 진행 중 스코어가 어긋날 수 있어"인데 **관측 기록이 없다.** 진행 중 스코어는 종료 스코어와 **같은 네이버 필드**(`homeTeamScore`/`awayTeamScore`)에서 오고, 이날 4경기를 원본과 대조해 전부 일치했다. 이 사이트는 편성의 대부분이 야구라 **라이브 스코어가 사실상 한 건도 안 보이는 상태**였다. → 종목 게이트 제거(득점자만 축구 유지). 진행 중에는 승패 색칠을 하지 않는다(뒤집히면 오해).
    - **매치 페이지엔 라이브가 아예 없었다** — 서버 컴포넌트가 `isGameFinished`(시간 기준) + 빌드 시점 archive 로만 스코어를 그려서, 진행 중은 물론이고 **종료 후에도 다음 크롤+배포 전까지(최대 1시간) 빈칸**이었다. `_components/MatchLiveScore.tsx` 아일랜드 신설: 킥오프~종료+3시간 창에서만 `/api/live` 45초 폴링, 창 밖이면 **폴링을 시작조차 하지 않는다**(과거 매치 페이지 1,600여 장이 매 방문마다 때리면 캐시가 있어도 의미 없는 호출). 정적 스코어가 생기면 부모가 아일랜드를 안 그려 박스가 겹치지 않는다.
    - **🔴 스코어가 영영 안 붙던 리그 3개** — `클럽 친선경기`·`FA 커뮤니티 실드`·`UEFA 슈퍼컵`. 네이버에 categoryId(`clubfriendly`·`communityshield`·`uefasupercup`)가 **있는데 `LEAGUE_TO_CATEGORY` 에만 없었다.** 편성표엔 뜨고 스코어만 안 붙으니 눈에 안 띈다. 매핑 + `CATEGORY_TO_LEAGUE_KEYS` + `SOCCER_CATEGORIES` + 크롤 대상 `LEAGUES` 네 곳을 같이 채워야 동작한다(하나라도 빠지면 조용히 무효). 실측 5경기 전부 매칭 확인(유벤투스·뉴캐슬·리즈/맨유·아스날vs맨시티·PSGvs아스톤 빌라).
      - 팀명은 **`EURO_CLUB_ALIASES` 를 새로 뽑아 세 대회가 공유**한다 — 컵·프리시즌은 여러 리그 클럽이 한 카테고리에 섞여 리그별 표를 못 쓴다. 값은 리그별 표에서 이미 검증된 편성 표기만 옮겼다(지어내지 않음). 네이버 `아스널`↔우리 `아스날`, `PSG`↔`파리 생제르망`, `애스턴 빌라`↔`아스톤 빌라` 가 실제로 갈리던 자리다.
      - **네이버에 카테고리가 없는 대회**(후보 id 를 여러 개 던져 전부 400): `리그컵`(Leagues Cup) · WNBA · `분데스리가 2` · `아세안 현대 컵` · `트로페 데 샹피옹`. **재조사 금지** — 가드의 미지원 목록에 적어 뒀다.
    - **새 가드 `test:league-coverage`**(CI 편입) — 편성에 들어온 리그가 매핑도 없고 미지원 목록에도 없으면 실패. **매핑만 있고 크롤 목록에 없는 경우도 잡는다.** 새 리그는 크롤러가 알아서 데려오므로 사람이 표를 갱신 안 하면 같은 일이 반복된다. 되돌려서 fail 실증함.
    - **팀 로고 103 → 140/144** — 감사 결과 41팀이 이니셜(실제로는 한해설 아이콘) 폴백이었다. `밀워키`·`샌디에이고`·`애리조나` 는 **SPOTV(TV) 편성이 도시명만 써서** 풀네임 매핑을 못 타고 있던 것. 나머지는 아약스·셰필드U·라싱 산탄데르·리가 MX 6·세리에B 8·대구·파주. **id 는 ESPN 팀 목록 API / TheSportsDB 검색 API 에서 받은 값만 썼다 — 추측 0.** 아세안 국가대표 4개국은 국기(`flagcdn`). 남은 4개(WNBA 2 · 아레초 · 카타니아)는 소스 자체가 없다. 원격 로고 125개 전부 200 확인(아레초는 ESPN 이 404 라 넣었다 뺐다).
    - **정상이라 손대지 않은 것**: **tvN SPORTS 0건은 버그가 아니다** — 크롤러는 66건 정상 파싱하고 편성이 UFC·테니스·예능뿐이다(4종목 필터에서 걸러짐). KBO 는 6일 전부 네이버 5경기 = 우리 5경기. 깨진 이미지 0(8개 페이지 실측).
    - 검증: tsc · ESLint · **테스트 190/190**(신규 4) · 빌드 440페이지 · 로컬 프로덕션 헤드리스(홈 라이브 3카드 `1-0`/`2-7`/`0-2` · 매치 `LIVE · 4회초` · 과거 경기 박스 1개에 폴링 0회 · 경기 전 폴링 0회 · 390px 가로 넘침 0 · 콘솔 에러 0) · **라이브 haeseol.com 실측 통과**(커밋 `54c90fff`).
    - **가드가 같은 날 실제로 걸렸다(커밋 `1e2d3e9a`)** — 수동 재크롤에서 쿠팡플레이가 **AUBL(아시아대학농구리그, 국립정치대 vs 상하이교통대)** 을 편성에 넣었고 `test:league-coverage` 가 바로 실패시켰다. 네이버 후보 id 5개 중 `abl` 만 200 인데 3개월 조회가 0건이라 다른 대회 → **200 이어도 경기 0건이면 붙이지 말 것**(안 맞는 키를 영구히 만든다). 미지원으로 등록. 가드 없었으면 스코어 없는 리그가 조용히 하나 더 늘었을 자리다.
    - **SBS Sports 미래 날짜 `HTTP 403` 은 버그가 아니다** — 8/17·8/18 은 403, 8/12 는 정상 1건. 그쪽 정적 JSON 이 그 날짜에 아직 없는 것이고 날짜가 가까워지면 채워진다. 크롤 로그에 빨갛게 찍혀 오해하기 쉬움.

88. 🔴 네이버가 홈 메타를 통째로 버리고 있었다 + 중복 호스트 3종 + 브랜드 신호 (2026-08-13, 커밋 `74a4c2e4`) — "`한해설` 로 검색하면 홈이 아니라 서브페이지가 뜬다"는 신고에서 시작. 원인이 세 층이었고 **제일 큰 건 우리 코드의 부작용**이었다.
    - **🔴 `location.reload()` 한 줄이 네이버 색인에서 홈 메타를 통째로 지우고 있었다.** 네이버 서치어드바이저 **사이트 간단 체크**(웹마스터도구 › 간단체크) 결과: `robots.txt` ⚠️·`로봇 메타 태그` ⚠️ **"HTML이나 JavaScript를 활용한 redirect로 판단"**, `사이트 제목` ❌ · `사이트 설명` ❌ · `Open Graph 제목` ❌ · `Open Graph 설명` ❌. **Yeti UA 로 직접 받아 보면 title·description·og:title 이 전부 들어 있다** — 못 받은 게 아니라 **읽고 버린 것**이다. 원인은 작업80 에서 head 인라인에 넣은 CSS 자가복구의 `location.reload()`. 유입의 78% 가 네이버인데 홈 메타가 색인에 비어 있었고, 브랜드 검색에서 네이버가 홈 대신 `/league/laliga` 를 보여주던 직접 원인이다.
      - 수정 = **리로드 대신 스타일시트 재주입**. 홈 HTML 을 새로 받아(`fetch('/',{cache:'reload'})`) 거기 적힌 `/_next/static/css/*` 를 `<link>` 로 붙인다. 리다이렉트로 오인될 여지가 없고 화면도 안 끊긴다. 헤드리스 실측 — 스타일시트 404 시 `sentinel=1`·`link 2`로 복구, **정상 로드에서는 추가 요청 0**(오탐 없음).
      - **🔴 이 스크립트에 `location` 을 다시 넣지 말 것.** 가드 `test:head-script`(head 인라인의 `location` 계열 + `meta http-equiv=refresh` 금지). 버그를 되돌려 fail 실증했다.
      - **교훈: head 인라인 스크립트는 크롤러가 "이 페이지는 리다이렉트"로 분류하는 근거가 된다.** 빌드·타입체크·라이브 HTML 어디에도 안 드러나고, **네이버 간단체크를 열어야만** 보인다. 사이트 메타를 건드렸으면 이 화면을 볼 것.
    - **🔴 중복 URL 3종** (동료 `lupin-lab.co.kr` SEO 문서가 "가장 효과 컸던 것 2위"로 꼽은 항목이고, 그쪽 지적 그대로 *canonical 은 제안이지 명령이 아니다*):
      - `hanhaeseol.vercel.app` 이 **사이트 전체를 200 + `index, follow` + robots.txt Allow** 로 서빙(홈 바이트가 haeseol.com 과 동일한 377,267). 사이트맵 2,011 URL 이 통째로 중복 후보였다 → 301. **프리뷰 배포(`*-git-*.vercel.app`)는 Vercel 이 자동 noindex 라 정확히 이 호스트만 매칭한다** — 와일드카드로 잡으면 프리뷰가 깨진다.
      - `haeseol.com/index` 가 홈과 **바이트 같은 200**(Vercel 파일시스템 라우팅이 `/index` 를 `/` 로 해석). `/asdf` 는 404 라 전면 소프트404 는 아니었다 → 301.
      - `www.haeseol.com` 이 **307(임시)** → 301 규칙을 `next.config.mjs` 에 넣었지만 **Vercel 도메인 리다이렉트가 엣지에서 먼저 먹어 여전히 307**이다. **대시보드 Settings › Domains › www.haeseol.com 에서 308 로 변경 완료**(코드로는 못 고친다 — Vercel 엣지가 먼저 먹는다). 라이브 확인: www·vercel.app·/index·http 네 경로 전부 308, 경로 보존.
    - **브랜드 신호 — 마크업이 홈을 브랜드 페이지로 안 만들고 있었다.** 홈 title 의 `한해설` 이 **35번째 글자**(파이프 뒤)였고 description 에는 **0회**. 반면 `/about` 은 title·description 둘 다 **첫 글자**가 `한해설`. 구글이 브랜드 검색에서 `/about` 을 고른 건 시킨 대로 한 것이다.
      - 홈 = `한해설 - 한국어 해설 중계 편성표 | 오늘 EPL·KBO·MLB 일정`(브랜드 0번째 + 주력 키워드 6번째, 앞 30자 안에 둘 다). description 첫 단어 `한해설은`. `/about` 은 브랜드를 꼬리로 내려 자기경쟁 해소.
      - 푸터 홈 링크 앵커 `홈` → `한해설`. **정정: "사이트 전체에 홈 앵커가 `홈` 뿐"이라고 봤던 건 홈 HTML 만 스캔한 결과였다** — 서브페이지는 `SiteHeader` 가 이미 `한해설` → `/` 를 갖고 있다(실측 about·guide·league·standings ○, `/commentary` ✗).
      - `WebSite`/`Organization` 에 `@id` + 브랜드 표기 변형(`한해설닷컴`·`haeseol.com` 등). **구글은 `한해설` 을 `한해`+`설` 로 쪼개 읽어 설날·어원 문서와 경쟁 중**(SERP 실측). 없는 별칭을 지어내면 엔티티가 더 흐려지니 실제 표기만 넣을 것.
    - **`한국어해설` 키워드군**: `/commentary` 제목에 **붙임 표기**를 추가(`한국어 해설 중계 편성표 - 오늘 한국어해설 경기 일정`). 종전엔 띄움 표기만 있었다. 홈 하단 문단에 `/commentary` 문맥 링크 신설(종전엔 전 페이지 공통 푸터 메뉴뿐이라 문맥 가중치가 없었다).
    - **동료 문서(`월급루팡연구소`) 대조 — 헛짚지 말 것**: 그 문서 스스로 *"우리가 만든 이름이라 경쟁자가 없다"*, *"지금 순위는 경쟁이 없어서 얻은 것에 가깝다"* 라고 적었다. 1주 만에 브랜드 1위는 이름이 유일해서다. 그리고 그 문서 #5 *"틀만 같고 단어만 바뀐 페이지는 오히려 감점"* 이 **우리한테 22배 규모로 걸려 있다** — 사이트맵 2,011개 중 **매치 1,840개(91.5%)**. 오늘은 손대지 않았다.
    - **부수**: `코리아컵` → 네이버 `koreacup` 매핑(실측 8경기), `퓨처스리그` 는 미지원 등록(`futures` 는 200 이지만 경기 0건 — 작업87 규칙). `test:hero-pick` 을 CI 에 편입 — **그동안 미편입이라 작업84 의 `koreanPlayer` 18→26 이후 계속 빨간 채로 방치돼 있었다.**
    - 검증: tsc · ESLint · **테스트 213/213**(신규 3 + 되살린 13) · 빌드 · 헤드리스 자가복구 2케이스 · **라이브 실측**(제목·설명·OG 반영, head `location` 0, 중복 호스트 308×3, 푸터 앵커·문맥링크 확인) · IndexNow 169 URL.
    - **관측(1~2주)**: ①네이버 간단체크를 다시 돌려 `사이트 제목`·`사이트 설명`·`Open Graph` 가 ✓ 로 바뀌는지 — **이게 오늘 작업의 판정 기준이다** ②`한해설` 검색에 홈이 뜨는지 ③색인 수 880 기준 변화. **🔴 네이버에 `설정 › 사이트 간단정보` 같은 등록 메뉴는 없다** — 그 화면의 `사이트 제목·설명·OG` 는 콘솔 입력값이 아니라 우리 HTML 태그 그 자체이고, 간단체크가 스스로 "웹마스터 도구를 통한 수정은 불가"라고 적어 놓았다. 콘솔에서 할 수 있는 건 `요청 › 웹 페이지 수집`(재크롤 요청)뿐이다.

89. 🔴 매치 페이지 재판정 — "죽었다"가 아니라 "순위가 안 나온다" (2026-08-13, 커밋 `74a4c2e4` 이후) — 네이버 **리포트 › 콘텐츠 노출/클릭** 을 처음 열어봤고, 그 데이터가 앞선 판단을 두 번 뒤집었다.
    - **최근 30일**: 클릭 2.6천 · 노출 134.8만 · CTR 0.2%. **노출 -46.3% 인데 클릭 +12.4%** — 빠진 노출이 전부 클릭 0짜리다(월드컵 종료 7/20 이 이 창 한가운데). 작업86 과 같은 패턴이니 **노출 감소를 실패로 읽지 말 것.**
    - **🔴 매치 페이지에 대한 판단이 뒤집혔다.** 같은 모양의 쿼리인데:

      | 쿼리 | 클릭 | 노출 | CTR |
      |---|---|---|---|
      | `2026년 07월 16일 kia 타이거즈 ssg 랜더스` | 31 | 135,235 | **0%** |
      | `2026년 07월 19일 두산 베어스 nc 다이노스` | 25 | 67,746 | **0%** |
      | `2026년 07월 28일 kia 타이거즈 삼성 라이온즈` | 10 | **17** | **58.8%** |

      **뜨기만 하면 CTR 58.8% 다.** 0% 짜리는 노출 13만에 클릭 31 — 순위가 저 아래라 노출만 쌓인 것이다. `첼시 유벤투스 중계` 9.4% · `강원 감바오사카 중계` 2.3% 도 매치 페이지가 받아야 할 쿼리다. **→ "사이트맵의 91.5% 가 템플릿이니 대량 noindex" 계획은 폐기했다.** 매치 페이지는 죽은 게 아니다.
    - **🔴 "얇다"는 프레임도 틀렸다.** 실측 — 본문 **1,536~3,513자**(kicktalk 팀 페이지 1,171자보다 두껍다), 페이지쌍 문장 겹침률 **17~42%**. 동료 문서(`lupin-lab`)의 800자 템플릿 22개와는 다른 물건이다. 진짜 결함은 길이가 아니라 **한 페이지 안에서 같은 사실을 여러 번 말하는 것**이었다.
    - **고친 것**(본문 1,714 → 1,492자, 줄어든 222자가 전부 반복이라 정보량은 그대로):
      - 🔴 **홈/원정이 뒤집힌 같은 경기가 두 URL 로 사이트맵에 있었다**(실측 2건: 리즈↔맨유, 아이슬란드↔아르헨티나). 슬러그가 서로 달라 `dedupeSitemapEntries`(슬러그 기준)가 못 잡는다. `src/lib/fixture-dedupe.ts` 신설 — **사이트맵·슬러그 해석(`slugLookup`)·관련 경기 목록·`generateStaticParams` 가 전부 같은 함수를 쓴다.** 하나라도 빠지면 사이트맵과 페이지가 서로 다른 행을 골라 `test:sitemap-consistency` 가 깨진다. 접힌 쪽 슬러그는 404(라이브 확인). 사이트맵 2,011 → **2,009**.
      - 미리보기 단락에서 플랫폼 시청 안내 제거 — 바로 아래 전용 섹션이 **같은 문장을 그대로** 내보내 한 페이지에 두 번 나왔다.
      - **한 경기도 안 치른 팀은 요약을 내지 않는다.** 개막 전 리그가 `에버턴은 리그 9위, 시즌 0승 0무 0패, 득실차 +0 상태입니다` 를 만들고 있었다(9위인데 0승 0무 0패는 모순으로 읽힌다). 팀 페이지에서 개막 전 138팀을 제외한 것과 같은 판단.
      - `데이터를 준비 중입니다` 빈 카드 제거(있는 쪽만 그리고 둘 다 없으면 섹션째).
      - **리그 목록에 나온 경기를 플랫폼 목록에서 뺀다** — 한 플랫폼이 한 리그를 독점하면(쿠팡플레이-K리그 등) 두 목록이 같은 경기를 그대로 반복했다.
    - **팀 페이지 제목에서 `일정` 을 팀명 바로 뒤로.** `로스앤젤레스 fc 일정` 이 노출 14,701·CTR 0.1% 인데 종전 제목은 `일정` 이 20번째 글자 뒤였다. 빌드 산출물 88개 전수 확인(최대 37자). **🔴 팀 페이지는 작동하고 있다** — `/team/mls-로스앤젤레스-FC` 가 웹문서 **9위(57클릭·66,777노출)**. 작업58 의 "2~3주 뒤 관측" 항목에 답이 나왔다.
    - **네이버에서 우리가 이기는 자리 재확인**: `오늘 야구 해설` 22% · `프리메라리가 순위 25-26` 44.4% · `프로축구 순위 2부 순위` 30.3% · `쿠팡플레이 편성표 스포츠` 26.5% · `kbo 편성표` 22.9%. 반대로 `spotv 편성표` 19,004노출 **0.1%**(작업86 에서 확인한 대로 SPOTV 는 공식 편성 페이지가 있어 제목으로 못 이긴다), `2026 프로야구 순위` 157,120노출 **0%**.
    - **웹문서 클릭 1위는 `/league/kbo`**(491클릭·368,988노출). 매치 쿼리 노출을 이 페이지가 받고 있을 가능성이 크다(웹문서 TOP10 에 `/match/` 가 없다).
    - 가드 `test:fixture-dedupe` 6건(실데이터 회귀 포함) CI 편입. 검증: tsc · ESLint · 테스트 **220/220** · 빌드 449페이지 · 로컬 프로덕션 실측(3회 이상 반복 매치업 0) · 라이브 확인(반전 URL 404/200, 사이트맵 2,009, 팀 제목 반영) · IndexNow 169.
    - **남은 것(안 함)**: 매치 페이지 순위를 올리는 레버는 제목이 아니라 **권위**다. 지금 손에 있는 건 내부 링크와 H2H·라인업 같은 고유 데이터뿐이고, `buildHeadToHead` 는 **이미 구현돼 있다**(친선경기라 샘플에 안 보였을 뿐). 다음에 볼 것은 작업85·89 제목 변경 후 매치 쿼리 CTR 0% 가 움직이는지 하나다.

90. 🔴 애드핏 슬롯 2개가 서버에서 `NO_AD` 였다 + 노필 자리 접기 (2026-08-14) — "인라인·우측 광고가 안 나온다"는 신고. **우리 코드는 전부 정상이었고 애드핏이 광고를 안 주고 있었다.**
    - **진단(재사용할 방법)**: 헤드리스로는 못 본다 — SDK 가 헤드리스를 탐지해 아무것도 채우지 않는다. `chromium.launch({ headless: false, args: ['--disable-blink-features=AutomationControlled'] })` + 실제 UA + `navigator.webdriver` 은닉으로 띄우고 **`serv.ds.kakao.com/sdk/banner?id=DAN-...` 응답 본문**을 읽으면 유닛별로 `{"status":"OK","ads":[...]}` 인지 `{"status":"NO_AD"}` 인지 그대로 나온다. 이게 "우리 문제 / 애드핏 문제"를 한 번에 가른다.
    - **결과**(PC 3회·모바일 2회 반복, 페이지 바꿔도 동일): 상단 PC 728x90 ✅ · 상단 모바일 320x50 ✅ · 인라인 모바일 300x250 ✅ / **인라인 PC `DAN-lcALm7uz8M1Y77F7` ❌ NO_AD · 우측 `DAN-CF8kPxnkszA1dow9` ❌ NO_AD**. 상단은 3/3 채워지는데 둘만 6/6 노필이라 단순 수요 부족보다 **유닛 상태**가 의심된다(대시보드 확인은 사용자 몫 — 아래 "다음 작업").
    - **배제한 것들**: `<ins>` 3개가 **같은 tick(1016ms)에 함께 삽입**되고 SDK 스크립트는 정확히 1개 → 작업71 의 `ads-ready.ts` 동시 마운트는 정상. 세 유닛 모두 **요청이 실제로 발사됨** → 스캔 누락 아님.
    - **🔴 규격 불일치 가설은 실험으로 기각했다** — 작업71 문서의 "SDK 가 `data-ad-width/height` 로 소재를 요청한다"가 **틀렸다.** 요청 URL 에 **폭·높이 파라미터가 아예 없고**(유닛 ID 만 보낸다), 같은 유닛을 728x90·300x250·120x600·160x600 으로 바꿔 5케이스를 쏴도 응답이 전부 동일했다. **애드핏은 유닛 ID 로 서버에서 규격을 정한다.** 그래서 **같은 유닛의 규격만 바꾸는 교체는 통하지 않고 새 유닛을 만들어야 한다.** 해당 문서 문장은 취소선으로 정정했다.
    - **조치(코드)**: 노필이면 **자리를 접는다.** 종전엔 `config.wrapper` 의 `min-h` 가 자리를 계속 잡아 **빈 박스가 그대로 남았다**(우측 600px · 인라인 90~250px). `AdfitBanner` 에 `fill` 상태 추가 — 4초(재스캔 안전망 2.5초보다 뒤) 시점에 `<ins>` 자식이 없으면 **wrapper 클래스를 통째로 제거**한다. `min-h` 만 지우면 호출부가 준 `mb-6` 여백이 남아 틈이 보인다. **`<ins>` 는 지우지 않는다** — 응답에 `refreshInterval`(인라인 60초)이 있어 SDK 가 나중에 채울 수 있고 그때 `MutationObserver` 가 자리를 되돌린다. 판정 전에는 그대로 자리를 잡아 CLS 방지를 유지한다.
    - 검증: tsc · ESLint · 빌드 440페이지 · 로컬 프로덕션 타임라인 실측(PC 1,104ms 자리 90+90 → 5,052ms 접힘, 문서높이 4,815→4,587 / 모바일 978ms 250+50 → 4,908ms 접힘, 4,328→3,973) · 자식 주입 시 해당 wrapper 만 90px 복원 · 가로 스크롤 0 · 콘솔 에러 0.
    - **작업86 재해석**: "8/05~09 적립금 3~13원 급감"을 그때는 "신규 유닛 초기 입찰 빠짐"으로 넘겼는데, 세 슬롯 중 하나만 살아 있었으니 **그게 급감의 실제 원인일 가능성이 크다.**
    - **🔴 해결됨(같은 날) — 원인은 유닛 개별 문제였고 재생성으로 풀렸다.** 대시보드 확인 결과 5개 유닛 전부 `승인`·유형도 코드와 일치해 "유닛 상태" 가설은 기각됐다. 그래서 **우리 코드 변수를 전부 제거하며 밀어붙였다**: 마크업을 애드핏 공식 형태로, SDK 를 공식 `t1.daumcdn.net` 으로, 페이지를 본문 있는 최소 HTML 로, 컨텍스트를 매번 새로(쿠키·캐시 격리), 슬롯을 페이지에 1개만. **그래도 대조군(`한해설_PC`)만 OK 였다.** 요청 파라미터도 27개 전수 대조해 **유닛 ID·랜덤 컨테이너ID 외 전부 동일**(referer 포함)함을 확인 → 우리 쪽에서 차이를 만들 지점이 없다는 게 실증됐다.
      - **조치 ①인라인**: 살아 있는 `DAN-kJ3thvrkQ3G6WyUG`(300x250, 이름만 Mobile)가 **PC 폭에서도 정상 응답하는 것을 실측**해 PC 도 이 유닛을 쓴다. 애드핏 유닛은 규격 정의일 뿐 디바이스를 강제하지 않는다. PC·모바일이 같은 유닛이지만 한쪽만 렌더하므로 `data-ad-unit` 중복이 안 생긴다. 300 폭이라 breakout(`-mx-12`)은 제거. 커밋 `fc8c0104`.
      - **조치 ②우측**: 사용자가 같은 규격(160x600)으로 **새 유닛 `DAN-1fL2TxxOBIE9A7nT` 생성** → 교체하니 바로 채워졌다. 커밋 `435f57a3`. **즉 규격 수요 부족이 아니라 그 유닛이 죽어 있었던 것이다.**
      - **🔴 신규 유닛은 즉시 안 나온다** — 애드핏이 "스크립트 설치 후 실제 광고 호출까지 최대 30분"이라고 안내한다. 배포 직후 첫 확인에서 응답이 안 잡혀 잠깐 헛짚었다. **새 유닛 붙이고 안 나오면 30분 뒤 다시 볼 것.**
      - **최종 라이브 실측**: 세 슬롯 전부 `status:OK` · 자식=1 · `display:block`(상단 728x90 · 인라인 300x250 · 우측 160x600).
      - **🔴 "같은 규격 둘이면 하나만 채워진다"는 가설을 세웠다가 같은 날 반례로 기각했다.** 인라인 728x90 을 새로 만들어(`DAN-5jZ75p7iWhBxfPY5`) 꽂았더니 **8회 연속 `NO_AD`** 였고, 상단이 이미 728x90 이라 규격 중복이 원인이라고 판단했다. 그런데 몇 시간 뒤 채운(`chaeun.haeseol.com`)에서 **160x600 좌·우 두 유닛이 동시에 채워지는 것**을 실측했다 — 같은 규격 둘이 문제없이 둘 다 나온다. **가설은 틀렸다.**
      - **지금 확실한 것만 적는다**: ①유닛 단위로 `NO_AD` 만 돌아오는 경우가 있고 대시보드(`승인`·유형 정상)로는 구분이 안 된다 ②**재생성하면 대체로 살아난다**(한해설 우측·채운 상단 둘 다 그렇게 풀렸다) ③**노필은 시간대에 따라 변동한다** — 죽어 있던 채운 좌측 유닛이 나중에 스스로 `OK` 로 돌아왔다. 그래서 **몇 번 안 나온다고 유닛을 단정하지 말고, 반복 측정하고 시간을 두고 다시 볼 것.**
      - **최종 구성**: 상단 728x90 `DAN-STkkoddKPkuh5cwy` / 모바일 상단 320x50 `DAN-sevERV2qTEmuNFC7` / **인라인 PC·모바일 공용 300x250 `DAN-kJ3thvrkQ3G6WyUG`** / 우측 160x600 `DAN-1fL2TxxOBIE9A7nT`. **인라인 PC 는 300x250 이라 breakout(`-mx-12`) 이 없다.** 728x90 으로 되돌리려면 `SLOTS.inline.pc` 를 `DAN-5jZ75p7iWhBxfPY5` 로 바꾸고 breakout·규격별 `min-h` 를 되살리면 된다 — 다만 그 유닛은 8회 연속 노필이었으니 **바꾸기 전에 먼저 응답을 재 볼 것.**
      - **교훈**: 애드핏 유닛은 `승인` 상태이고 규격도 맞는데 서버가 `NO_AD` 만 돌려주는 경우가 있다. 대시보드로는 구분이 안 되고, 판별은 `serv.ds.kakao.com/sdk/banner` 응답의 `status` 로 한다. **막힌 유닛은 같은 규격으로 재생성하면 대체로 풀린다.**
      - **전 페이지 최종 검증(2026-08-15, PC 1440 · 모바일 390)**: 한해설 13페이지 26조합 + 채운 랜딩 2조합 **전부 통과** — 광고 있는 자리 전부 채워짐, 유닛 중복 0, SDK 스크립트 페이지당 1개, 가로 스크롤 0, HTTP 200, 콘솔 에러 0, 빈칸인데 자리 차지하는 슬롯 0. `/commentary`·`/guide`·`/team` 은 **상단 슬롯이 없어** PC 에선 우측만, 모바일에선 광고가 없다(설계대로).
      - **죽은 유닛은 2026-08-15 사용자가 대시보드에서 전부 삭제했다.** 코드가 참조하는 유닛은 위 "최종 구성" 4개뿐이라 영향 없다. **인라인을 728x90 으로 되돌리려면 유닛을 새로 만들어야 한다**(옛 `DAN-5jZ75p7iWhBxfPY5` 도 삭제 대상에 포함됐을 수 있다).
      - **채운(`chaeun.haeseol.com`)도 같은 증상이 있었다** — 좌측 160x600 과 상단 728x90 이 `NO_AD`. 상단은 새 유닛 `DAN-gkSvrzAzCGQc9xJX` 로 교체해 해결했고, 좌측은 **손대지 않았는데 스스로 `OK` 로 돌아왔다**(위 ③의 근거). 채운에도 노필 접기를 이식했다. 상세는 그 레포 `CLAUDE.md`.

91. 🔴 캐러셀 전멸 — Meta 의 PNG→JPEG 변환에 의존하고 있었다 (2026-08-15, 커밋 `5e8c4953`) — 아침 워크플로에서 **캐러셀만** 실패하고 릴스·스토리·유튜브는 정상 게시됐다.
    - **원인은 우리 파일이 아니었다.** `/media` 컨테이너 생성이 `36001 / 2207084 — "image/png 이미지 형식이 감지되었으나 처리를 위해 JPEG 로 변환하지 못했습니다 ... Telephoto call failed (PNG chunk is missing required data)"` 로 죽었는데, 그때 올린 PNG 8장을 **서명·청크 구성·CRC·전체 길이까지 전수 검사해 오류 0** 이었다(trailing 바이트 0, crcBad 0). 즉 Meta 쪽 변환기가 실패한 것이다.
    - **🔴 Meta 공식 인스타 이미지 포맷은 JPEG 하나뿐이다.** PNG 도 그동안 받아 줬지만 그건 **비공식 경로**였고, 우리는 몇 달을 거기 얹혀 있었다. 우리가 통제할 수 있는 건 "변환을 시키지 않는 것" 하나뿐이라 **JPEG 로 올린다**(`src/lib/ig-image.ts` + `npm run ig:jpeg`). PNG 원본은 남긴다 — 릴스·틱톡 영상이 ffmpeg 입력으로 쓴다.
    - 대상 = 캐러셀 전체 + 스토리 + 릴스 커버. 실측 카드 2.8MB → 0.9MB(전체 17~33%). **글자가 많아 `chromaSubsampling: "4:4:4"`** 로 굽는다(4:2:0 이면 형광 라임·앰버 글자 경계가 번진다). 알파는 `flatten({background:"#0a0a0a"})` 으로 명시적으로 깐다.
    - **트윈이 없으면 PNG 로 폴백한다**(경고만 남기고). 변환 스텝이 빠졌다고 게시를 통째로 멈추는 것보다, 몇 달간 실제로 돌던 경로로 한 번 더 가는 게 낫다. 대신 **스텝 존재·순서는 가드가 본다.**
    - **`postMedia` 가 2207084 를 재시도 대상으로 본다.** `is_transient: false` 로 오지만 우리 파일 문제가 아니라 재시도로 풀리는 부류다 — 종전엔 첫 시도에 바로 `exit 1` 이었다. 작업76 의 `isRetryableContainerFailure`(컨테이너 status 문자열)와는 **다른 층**이다: 이건 `/media` **응답의 error 객체**라 `isRetryableMediaCreate` 로 따로 판정한다.
    - **가드 `test:ig-image` 8건 + instagram-api 3건 CI 편입.** 핵심은 **워크플로 2종이 `ig:jpeg` 를 `id: media`(insta-media push) 앞에서 돌리는지** — 라이브러리가 아무리 맞아도 push 뒤에 돌면 JPEG 가 CDN 에 없어 조용히 PNG 로 폴백한다. 스텝을 지워 `fail 1` 나는 것 실증했다. 실제 변환 검증(JPEG 매직 `FFD8`·해상도 유지·알파 없음)도 포함.
    - 검증: tsc · ESLint · **테스트 234/234** · 빌드 · 실제 0815 카드 9장 변환 후 육안 확인(글자 선명, 라임 액센트 번짐 없음) · **`only=carousel` 재게시 성공**(Media ID `17889872913607859`, 나머지 4스텝 skipped = 중복 0).
    - **🔴 진단 요령(재사용)**: `gh run view <id> --log-failed` 로 에러 코드를 뽑고, **파일을 직접 받아 PNG 청크·CRC 를 전수 검사**하면 "우리 파일 / 그쪽 변환" 이 한 번에 갈린다. 이번엔 파일이 멀쩡했으므로 파일 재생성이나 재시도는 답이 아니었다.

92. 🔴 Vercel 계정 정지 — 세 사이트 전부 다운 + 배포 횟수 구조 개편 (2026-08-18) — "빌드 실패" 텔레그램 알림에서 시작했는데 **사이트 전체가 8시간째 죽어 있었다.** haeseol.com·www·chaeun·fadeby·hanhaeseol.vercel.app 전부 `402` + `x-vercel-error: DEPLOYMENT_DISABLED`. 계정(`yghwanees-projects`) 단위 정지라 프로젝트별로 할 게 없었다.
    - **원인 = Hobby 무료 한도 초과 4종**(대시보드 실측): **Fluid Active CPU 12h21m / 4h**(3.1배) · **ISR Writes 311K / 200K** · **Fast Origin Transfer 12.63 / 10GB** · **ISR Reads 1M / 1M**. Edge Requests(606K/1M)·Function Invocations(122K/1M)·Image Optimization(225/5K)은 여유. **Hobby 는 초과분을 결제로 넘길 수 없어 pause 만 된다** — 복구는 Pro 업그레이드 또는 결제 주기 리셋 대기 둘뿐이고, 사용량을 지금 0으로 만들어도 이번 주기 누적치는 안 내려간다. 사용자 선택 = **대기 + 절감**.
    - **🔴 숫자 세 개가 전부 "월 약 43,000회"로 수렴했고 그게 홈 ISR 재생성 횟수였다.** 홈 `revalidate = 60` = 1,440/일 × 30일 = 43,200. 홈 HTML 305KB × 43,200 ≈ **12.6GB** 로 Fast Origin Transfer(12.63GB)와 소수점까지 맞고, 렌더 1회 ~1초로 잡으면 43,200초 ≈ **12시간**으로 Fluid Active CPU(12h21m)와 맞는다. **그리고 그 재생성은 이득이 0이었다** — `schedule.json` 등 데이터가 빌드 번들 안에 있어 재생성해도 **같은 HTML** 이 다시 나온다. 신선도는 오직 배포가 만든다. (작업51 에서 동적 렌더를 없애려고 `revalidate=60` 을 넣었는데, 정적화 목적엔 아무 값이나 됐다.)
    - **두 번째 축 = 배포 횟수.** 프로덕션 배포가 **하루 30~46회**(GitHub deployments 실측). 매시 결과 크롤이 :13·:43 두 번 push 하니 그것만 48회/일. 배포 한 번마다 440페이지 프리렌더 + **ISR 캐시 전체 무효화** → 그 뒤 크롤러가 훑는 매치 페이지 1,600여 장이 전부 다시 렌더된다(match 는 `revalidate` 없이 `dynamicParams=true` 라 프리렌더 안 된 1,300여 장이 on-demand 렌더된다).
    - **조치**: ①홈 `revalidate` 60 → **3600**, league·platform·team·commentary 600 → 3600(빌드 산출물 `prerender-manifest.json` 으로 5개 전부 3600 확인) ②데이터 크롤 커밋 5종(`crawl-results`·`crawl-standings`·`crawl-starters`·`generate-match-insights`·`news-digest`)에 **`[vercel skip]`** ③**`.github/workflows/deploy.yml` 신설** — Deploy Hook 을 하루 4회(KST 00:10·06:10·12:10·18:10)만 호출. 편성 크롤(`crawl.yml`)의 1회를 더해 **하루 약 5회 = 종전의 1/9** ④`/api/live` `s-maxage` 30 → **60**. 🔴 **TTL 이 클라 폴링 간격(45초)보다 짧으면 캐시가 일을 안 한다** — 다음 폴링이 올 때 이미 만료돼 한 명이 봐도 사실상 매번 원본을 때렸다.
    - **🔴 이제 데이터 커밋은 사이트에 즉시 반영되지 않는다.** 크롤이 push 해도 배포가 안 걸리고, `deploy.yml` 이 도는 시각에 몰아서 반영된다(최대 6시간 지연). 진행 중·직후 스코어는 `/api/live` 가 클라이언트에서 덮으므로 화면상 라이브는 그대로다. **"데이터는 갱신됐는데 사이트에 안 보인다"** 를 버그로 오진하지 말 것 — `deploy.yml` 이 돌았는지부터 볼 것. 즉시 반영이 필요하면 `gh workflow run deploy.yml`.
    - **자정(KST) 날짜 넘김**은 ①KST 00:10 예약 배포가 캐시를 갈고 ②`ScheduleClient` 가 마운트 때 `getTodayString()` 으로 다시 고르므로 화면은 정확하다. 이게 `revalidate=3600` 을 쓸 수 있는 근거다.
    - **부수로 고친 것 둘**: **①`crawl.yml` 의 배포 감시가 `github.sha`(= 트리거 시점 main HEAD)를 추적하고 있었다** — 자기가 방금 push 한 커밋이 아니다. 8/18 실측: push 는 `2917adb7` 인데 `57243c6c` 를 6분 찾다 TIMEOUT. 그전까지 통과한 건 매시 크롤이 직전에 push 한 커밋의 배포가 마침 BUILDING 이라 **우연히** 맞은 것(= 남의 배포 상태를 보고 성공 보고). `git rev-parse HEAD` 를 output 으로 내 추적하고, `NOT_FOUND` 와 API 오류를 구분하고, 배포가 아예 안 생기면 사이트 헤더로 **402 를 판별해 `ACCOUNT_BLOCKED`** 로 따로 알린다(Redeploy 로 안 풀리는 상황을 "Redeploy 하세요"로 알리던 경로 제거). 폴링 창 안에 안 끝난 `BUILDING` 은 실패가 아니라 ⏳ 별도 알림. 가짜 curl 로 7개 시나리오 실측 검증. **②`DFB-포칼`·`프란츠 베켄바워 슈퍼컵`** 스코어 매핑(`league-coverage` 가드가 CI 에서 잡음, 8/23 편성 4경기). 네이버 후보 11개 중 `dfbpokal`·`germansupercup` 만 200 — `dfbpokal` 은 2026-27 일정이 아직 안 올라와 조회 0건이지만 2025-26 으로 보면 31경기라 대회는 맞다.
    - **🔴 결말(같은 날) — Pro 한 달로 즉시 복구했다.** 대기는 **3주**짜리였다: `billing.period` 가 Hobby 에선 `null`(무료 플랜엔 결제 주기 객체가 없어 대시보드·CLI 어디에도 리셋일이 안 나온다), 팀 생성일 2026-04-07 기준 월 주기면 9/07, 롤링 30일 창으로 계산해도 CPU 12h21m 이 하루 0.41h 씩 빠져 4h 아래로 가는 데 20일 → 역시 9/07. 사용자가 Pro($20) 결제 → **세 사이트 즉시 200 복구**(실측). 실측 Pro 주기 = **2026-08-17 16:00 ~ 2026-09-17 16:00 KST**.
    - **🔴 Pro 는 자동 갱신이고 Vercel 에 예약 해지가 없다**(문서·CLI·API 전수 확인). 안 내리면 매달 $20 이 계속 나간다. → **`pro-downgrade-reminder.yml` 신설**(9/10·9/14·9/15·9/16 텔레그램). **목표일 9/15** — Hobby 는 최근 30일로 재는데 그 시점 창(8/16~9/15)에 절감 전 사용량이 하루 이틀치만 남는다. **더 일찍 내리면 8월 초 사용량이 창에 남아 다시 잠긴다.** 내린 뒤 이 워크플로 파일은 삭제할 것.
    - **`vercel usage` 는 Hobby 에서 `Costs not found (404)`** — 무료 플랜엔 비용 데이터가 없다. **Pro 면 동작하므로 이 한 달이 절감 효과를 숫자로 재는 유일한 창**이다. 조회는 `gh workflow run vercel-usage.yml`(`vercel-usage.yml` 신설, 결제 주기까지 같이 찍는다).
    - **`uptime.yml` 신설 — 이번 사건의 진짜 재발 방지책.** 8시간 다운 동안 온 신호가 "빌드 실패" 오진 하나뿐이었다. 30분마다 세 사이트를 찌르고, 중복 알림은 `uptime` 라벨 이슈로 막고, **복구되면 이슈를 닫으며 한 번 더 알린다.** 실제로 이번에 다운 감지 → 이슈 #42 생성 → 복구 후 자동 close + 알림까지 end-to-end 돌았다.
    - **Spend Management**: Pro 는 한도 초과 시 정지가 아니라 **과금**이다. On-Demand Budget 기본값이 **$200** 이라 그대로 두면 사고 시 27만원까지 조용히 청구된다 → **$5** 로 낮춤. **`Pause Projects` 는 끈 채로 둔다** — 켜면 예산 도달 시 오늘과 똑같은 402 다운이 재발한다.
    - **🔴 정정 — `[vercel skip]` 은 안 먹는다(같은 날 실측).** 위 조치 ②(데이터 크롤 커밋에 `[vercel skip]`)는 **실제로 작동하지 않았을 것**이다. main 의 skip 커밋 `ea34f729` 의 GitHub deployment status 가 `state=success / Deployment has completed` = 프로덕션 풀빌드가 그대로 돌았다(5개 중 4개가 그랬고, 나머지 1개는 후속 커밋에 밀려 auto-cancel 된 것이라 skip 이 먹은 게 아니다). **커밋 메시지 토큰으로 배포를 막으려 하지 말 것.**
      - **대체 = `vercel.json` 의 `git.deploymentEnabled: false`.** push 로는 어떤 브랜치도 빌드를 안 만들고, 배포는 **Deploy Hook 을 부르는 곳에서만** 일어난다. 실측으로 양쪽 다 확인했다 — `f68286a4` push 는 배포 0건, 이어 부른 훅은 10:33 KST `READY` 생성. **훅 배포도 `meta.githubCommitSha` 를 갖는다**(그 시점 브랜치 HEAD).
      - 훅을 부르는 곳은 셋뿐이다: `deploy.yml`(하루 4회) · `crawl.yml`(편성 갱신 시) · `auto-publish-draft.yml`(가이드 발행 시). **하루 약 6회.** 나머지 데이터 크롤은 예약 배포까지 기다린다(최대 6시간).
      - 🔴 `crawl.yml` 의 판정은 **훅을 부르기 전의 최신 배포 id 를 기준으로 잡아 "새 배포가 생겼는지"로 본다.** 안 그러면 직전 배포(이미 READY)를 보고 즉시 성공이라 오판한다. 가짜 curl 로 6개 시나리오 실측(훅→READY / 새배포없음+402 / 새배포없음+정상 / 훅실패=HOOK_FAILED / 계속BUILDING / ERROR→재훅→READY).
      - **새 가드 `test:deploy-budget`(CI 편입)** — `deploymentEnabled=false` · 훅 호출처 정확히 3곳 · 예약 배포 cron 4개(`*/` 금지) · 페이지 `revalidate ≥ 3600` · `/api/live` `s-maxage ≥ 클라 폴링 간격`. **5개 회귀를 각각 되돌려 fail 나는 것 실증했다.** `test.yml` paths 에 `vercel.json` 추가(안 넣으면 그 파일만 고친 커밋에서 가드가 안 돈다).
      - 확인만 하고 안 건드린 것: `middleware` 는 matcher 가 `"/"` 하나뿐이라 요청당 낭비 없음. `/api/emblem` 은 1년 캐시.
    - **관측**: ①리셋 후 Usage 가 한도 안으로 들어오는지 — **Fluid Active CPU 4h 가 가장 빡빡한 기준**이다 ②`deploy.yml` 4회가 실제로 도는지(실패 시 텔레그램) ③결과 반영 지연이 사용자 체감으로 문제 되는지. 안 되면 다음 레버 = 홈 HTML 305KB 축소, `/api/live` 폴링 45→90초, 예약 배포 4→3회.

93. 🔴 구글이 두 달째 사이트맵을 안 읽고 있었다 + 네이버 실측으로 제목 재배치 (2026-08-19, 커밋 `5e870bdf`·`769aad4d`·`98952190`) — GA·GSC·네이버 3콘솔을 한 자리에서 대조했다. 세 콘솔이 서로 다른 것을 말했고, 각각에서 결함이 하나씩 나왔다.
    - **채널 실측(GA4 28일, 세션 3,743)**: 네이버 **3,038(81.2%)**(m.search 2,632 + naver 406) · Direct 310 · **Bing 171(4.6%)** · Google 66(1.8%) · 유튜브 19 · 인스타 8. 🔴 **빙이 구글의 2.6배다.** 소셜+영상 합계 43세션 = 하루 1.5명(작업57 판정 그대로).
    - **🔴 구글 색인 54개.** 사이트맵 2,164 URL 중. 그런데 "발견됨 - 현재 색인이 생성되지 않음"이 **0** 이었다 — 색인을 미룬 게 아니라 **URL 을 발견조차 못 한** 상태다. 원인은 Sitemaps 리포트에 그대로 있었다: **마지막으로 읽은 날짜 2026-06-22**(58일 전), 발견 페이지 **848** 로 고정.
      - **원인 = 미래 lastmod 92건.** 매치 URL 이 **경기일**을 lastmod 로 쓰는데 편성이 오늘부터 7일치라, 예정 경기가 항상 "미래에 수정됨"을 주장했다(최대 오늘+6일). Google 사이트맵 문서는 **lastmod 가 부정확하면 무시한다**고 명시한다. 팀 86개는 `new Date()` 라 매 배포마다 "방금 바뀜"을 주장하고 있었다.
      - 수정 = 데이터 갱신 시각(`scheduleData.lastUpdated`)으로 클램프. 예정 경기 페이지의 진짜 갱신원은 경기일이 아니라 **편성 데이터가 바뀐 시각**이다.
      - **효과가 같은 날 확인됐다**: 재제출 후 마지막 읽은 날짜 **6.22 → 8.19**, 발견 페이지 **848 → 2,164**. rss.xml 도 재제출.
      - 가드 `test:sitemap-lastmod`(CI). clamp 를 되돌리면 85건으로 실패하는 것 실증.
    - **🔴 IndexNow 통지 목록에 매치 페이지가 없었다** — 스크립트 주석에 "묶음3에서 추가 예정"으로 남아 있던 항목. 빙이 IndexNow 를 실제 크롤 신호로 쓰고 그 빙이 구글의 2.6배인데, **매일 새로 생기는 URL 이 통지에서 빠져** 있었다. 오늘 이후 예정 경기 181개 추가(156 → **363 URL**). 과거 경기는 URL 이 안 바뀌어 재전송하면 quota 만 태운다. 게이트는 sitemap 과 동일(`dedupeReversedFixtures` → 슬러그 묶기 → `isRichMatch`) — 없는 URL 을 ping 하면 신뢰도가 깎인다.
      - **🔴 가드를 붙이자마자 실제 ping 이 나갔다.** 스크립트가 top-level 에서 `main()` 을 불러서 **import 만 해도 통지된다.** 그대로 뒀으면 CI 가 커밋마다 검색엔진을 때렸을 자리다 → `import.meta.url === pathToFileURL(process.argv[1]).href` 가드. `INDEXNOW_DRY_RUN=1` 도 추가(잘못 보낸 목록은 되돌릴 수 없다).
    - **네이버 30일: 클릭 3.1천(+39.3%) / 노출 119.1만(-48.1%) / CTR 0.3%.** 🔴 **노출이 반으로 줄었는데 클릭은 늘었다** — 빠진 노출이 전부 클릭 0짜리다. 작업89·86 과 같은 패턴이니 **노출 감소를 실패로 읽지 말 것.**
      - **🔴 "해설" 쿼리와 "편성표" 쿼리의 CTR 이 10배 갈린다.** `kbs n sports 해설` 2,918노출 **7.3%** ↔ `kbs n sports 편성표` 3,288노출 **0.7%**. 같은 채널·같은 페이지인데 그렇다. `sbs sports 해설` 9.9% · `mbc sports+ 해설` 12.4% · `kbsn sports 야구 해설위원 일정` **23.9%** ↔ `spotv 편성표` **30,762노출 0.1%** · `spotv2 편성표` 8,987노출 0.3%. **"편성표" 는 채널 공식 사이트에 밀리고 "해설" 은 우리가 이긴다.**
      - 그런데 제목이 전부 `X 편성표 — 오늘 LIVE 중계 + 한국어 해설` 로 **"해설" 이 32번째 글자**였다. → `X 한국어 해설 편성표 — 오늘 중계 일정` 으로. H1 도 같이(`SeoMeta.h1` 신설 — 종전 H1 은 `KBS N SPORTS 편성표` 로 해설이 아예 없었다). **"편성표" 는 뺀 게 아니라 뒤로 미뤘다** — 노출이 작은 편성표 쿼리는 여전히 우리가 먹는다(`쿠팡플레이 편성표` 10.9% · `쿠팡플레이 편성표 스포츠` **27%** · `kbo 편성표` **26.1%** · `야구 편성표` 13.9%).
      - **🔴 Apple TV+ 는 현지 해설만이라 제외.** 제목·H1 모두 한국어 해설을 주장하지 않는다. 가드에 예외로 박아 뒀고, **예외를 늘릴 때는 그 플랫폼이 실제로 한국어 해설을 안 하는지 먼저 확인할 것.**
      - **🔴 네이버 제목 상한 40자가 서브페이지에서 새고 있었다.** 기존 가드가 홈만 검사해서, 플랫폼 9 · 리그 3 · 순위 1 이 41~44자였고 **잘리는 자리가 하필 브랜드(`| 한해설`)** 였다. 25개 전부 33~38자로. 가드를 허브 전체로 확대.
      - 빈약하던 intro 5개 보강(`KBS N SPORTS 채널 편성표입니다.` 한 줄이었다) + 별칭 표기(KBSN·엠스플·스포티비2·SBS 스포츠) 1회씩. 표기 변형이 각각 따로 쿼리로 잡힌다(`kbs 스포츠 편성표` 3.6% · `kbs sports 편성표` 5%).
    - **매치 페이지는 살아 있다(작업89 재확인)** — 네이버 웹문서 TOP30 에 6개, CTR **3.3% / 5.5% / 7.8% / 10.2% / 28%**. `2026년 07월 28일 kia 타이거즈 삼성 라이온즈` 17노출 **58.8%**. 뜨기만 하면 먹는다.
    - **노출이 몰린 곳이 곧 CTR 0인 곳**: `/standings/kbo` **334,858노출에 31클릭(0%)** · `2026 프로야구 순위` 129,449노출 **0%** · `/league/kbo` 236,895노출 0.2% · `/team/mls-…` 78,445노출 0.1%. 반대로 CTR 최상위는 노출이 수십뿐이다(`프리메라리가 순위 25-26` 44노출 **38.6%** · `프로축구 순위 2부 순위` 66노출 **30.3%**). **순위 롱테일(시즌 표기·2부)은 우리가 이긴다**(작업89 결론 유지).
    - **404 13건은 의도된 제외였다** — 스코어 없는 지난 경기(작업59 게이트)와 고교야구, 그리고 없어진 `/analysis/` 라우트. 내부 링크 깨짐 아님.
    - **손대지 않은 것**: 사이트맵 인덱스 분할(2,164 URL 은 한도 대비 작아 이득 없음). `/standings/kbo` 33만 노출(네이버 위젯에 구조적으로 밀리는 자리 — 유지비 0이라 그대로 둔다).
    - 검증: tsc · ESLint · 테스트 25/25(seo-meta) + 신규 가드 6건 · 빌드 478페이지 · 로컬 프로덕션 사이트맵/title/H1 실측 · **라이브 실측**(사이트맵 미래 lastmod 0 · 제목 반영 · Apple TV+ 예외 유지) · IndexNow 363 URL 재통지.
    - **관측(2~4주)**: ①구글 색인 **54** 가 오르는지 — 사이트맵을 다시 읽기 시작했으니 이게 첫 판정 기준이다 ②네이버 "해설" 쿼리 클릭이 느는지(기준: `kbs n sports 해설` 213클릭 / 7.3%) ③빙 세션 171 이 IndexNow 매치 추가로 움직이는지.

94. 🔴 빙 웹마스터 첫 연결 → 팀 페이지 결함 3종 (2026-08-19, 커밋 `45ab13f6`) — 빙을 처음 등록해서 열어봤다. 빙 데이터 자체보다 **빙이 던진 권고 한 줄을 실측하다 나온 버그들**이 더 컸다.
    - **빙 규모(3개월): 노출 46.6K · 클릭 496 · CTR 1.07%.** 같은 기간 구글이 노출 567 · 클릭 39 다 — **빙 노출이 구글의 82배, 클릭이 12.7배**다. GA4 세션 기준 2.6배보다 격차가 크다. 이유는 IndexNow: 빙 콘솔에 우리 제출이 그대로 찍힌다(하루 42→178, 오늘 363).
    - **빙에서는 순위 페이지가 상위권이다** — `/standings/bundesliga` 평균순위 **3.70**, `/standings/seriea` **4.03**(CTR 4.52%), `/standings/laliga` 4.43. 네이버에서 위젯에 밀리는 바로 그 페이지들이다. 플랫폼 페이지는 CTR 최강(`mbc-sports-plus` **12.82%** · `spotv2` 12.50% · `spotv` 12.07% · `tvn-sports` 8.42%)인데 노출이 58~297뿐. **매치 페이지는 빙에 사실상 없다**(TOP25 에 월드컵 1건 58노출 0클릭) — 오늘 IndexNow 에 매치 181개를 넣은 게 정확히 이 빈자리다.
    - **빙 최대 노출 `쿠팡플레이` 8.5K 는 클릭 0**(평균순위 9.47). 브랜드 쿼리라 공식 사이트를 못 이긴다. `축구중계일정` 1.7K 도 0클릭.
    - **🔴 빙 사이트맵이 5개 등록돼 있고 3개가 잉여다**: `https://www.haeseol.com/sitemap.xml`(308) · `http://www.haeseol.com/sitemap.xml`(308 2홉) · `https://haeseol.com/sitemap`(**404**, 8/19 제출). 정본은 `https://haeseol.com/sitemap.xml`. **빙 콘솔에서 사람이 지워야 한다**(코드로 못 고침).
    - **빙 권고 "Meta descriptions on many pages are too short" 는 사실이었다** — 라이브 표본 28개 중 **24개가 110자 미만**(62~105자). `clampDescription` 상한이 155인데 하한이 없어 절반만 쓰고 있었다. 그런데 그걸 재려고 실제 description 을 뽑아 보니 결함 셋이 같이 나왔다.
    - **🔴 ① 팀 페이지가 다른 종목 경기를 자기 경기로 잡았다.** `isSameTeam` 은 접두 매칭이라 `isSameTeam("토론토 블루제이스", "토론토")` 가 참이다. 순위표의 MLS `토론토`(=토론토 FC)가 **MLB 토론토 경기**를 끌어와 라이브에 `토론토 FC 다음 경기는 … 뉴욕 양키스전` 이 나가고 있었다. 뉴욕·LA·시카고·세인트루이스 전부 같다. → `TeamEntry.sport` 신설 + `findTeamSchedules` 에서 스코프. **리그가 아니라 종목으로 자른다** — 리그로 자르면 컵대회(코리아컵·DFB-포칼·UCL)가 팀 페이지에서 통째로 사라진다.
    - **🔴 ② description 이 상대 자리에 자기 자신을 찍었다(15개 팀).** `next.awayTeam === team.name` 손수 비교인데 `team.name` 은 순위표 축약(`두산`)·`next.awayTeam` 은 편성 표기(`두산 베어스`)라 사실상 항상 거짓 → 팀이 원정일 때 awayTeam(자기 자신)이 그대로 나갔다. **같은 파일의 JSON-LD 는 이미 `opponentOf` 를 쓰고 있었다** — 한 페이지 안에 두 방식이 공존했고 하필 사람 눈에 보이는 쪽이 틀렸다. 작업62 의 "축약 표기 ↔ 편성 표기" 함정과 같은 부류다.
    - **🔴 ③ `josa.ts` 에 ㄹ 받침 예외가 없었다.** `으로/로` 는 받침 유무로 못 고른다 — **ㄹ 받침 뒤에는 `로`**("서울로", "한국어 해설로"). 이 짝을 오늘 처음 쓰면서 `한국어 해설으로` 가 나와 드러났다(그전까지 쓰는 곳이 없어 **기존 페이지 피해는 없었다**). 같이 고친 것: `해설 확인중로`, `match-content` 의 `${winner}가`(→`강원가`·`서울가`), `${ko}로`(→`해설 정보 미확인로`).
    - description 은 홈/원정 표기와 마무리 문장을 붙여 71~92자 → **117~121자**.
    - 가드 `test:team-description` 6건(CI): 자기 자신 상대 금지 · 상대 해석 정합 · 종목 스코프 · sport 채움 · 조사. 되돌려서 **15건 / 3건** fail 실증. `test:josa` 에 ㄹ 받침 케이스 추가.
    - 검증: tsc · ESLint · 빌드 · **라이브 실측**(`mls-토론토-FC` 는 MLB 경기 없음 / `mlb-토론토` 는 뉴욕 양키스전 정상 / `mls-LA-갤럭시` 는 산호세전 · `현지 해설로` · `해설 확인중으로` · `한국어 해설로` 전부 정확).
    - **남은 사람 몫**: 빙 콘솔에서 잉여 사이트맵 3개 삭제(`www` 2개 + 404 `/sitemap`).

95. 종목별 편성표 페이지 신설 (2026-08-19, 커밋 `a1aaf328`) — 작업93 네이버 실측에서 **전용 페이지가 없는데도** 종목 쿼리가 CTR 두 자릿수로 잡히던 자리를 채웠다: `오늘 야구 해설` 358노출 **20.9%** · `야구 편성표` 366노출 **13.9%** · `kbo 편성표` 46노출 **26.1%** · `오늘 야구 해설 확인 방법` 282노출 5% / 빙 `축구중계일정` 1.7K노출. 라우트가 league·platform·standings·team·match·commentary·guide 뿐이라 종목이 통째로 비어 있었고 그 쿼리를 `/league/kbo` 가 어정쩡하게 받고 있었다.
    - **리그 페이지와의 차이 = 여러 리그를 한 화면에.** `야구 편성표` 를 찾는 사람은 KBO 와 MLB 를 같이 보려는 것이고 `/league/kbo` 는 KBO 만 답한다. **이 차이가 없으면 그냥 중복 콘텐츠다** — 빙이 같은 날 duplicate content 경고를 띄웠다.
    - 구성: `src/lib/sport-seo.ts`(메타 4종) + `/sport/[slug]`. 본문 = 편성표 + **리그별 경기 수**(리그·순위표 링크) + **플랫폼별 경기 수** 막대. 팀 페이지에 인라인이던 막대를 `PlatformBreakdown` 으로 뽑아 공유.
    - **🔴 게이트 = 오늘 이후 10경기 이상인 종목만.** 실측 야구 75 · 축구 79 · 농구 2 · 배구 0 → **야구·축구만 생성, 농구·배구는 404**. KBL 개막(10~4월)하면 자동 편입되고 비시즌에 자동으로 빠진다. `dynamicParams = false` 로 빈 페이지가 on-demand 로 태어나는 길도 막았다(팀 페이지 138개 교훈).
    - **게이트 함수(`eligibleSports`)를 페이지·사이트맵·IndexNow·내부링크가 전부 공유한다.** 하나라도 어긋나면 없는 URL 을 광고하게 된다 — 매치·팀에서 이미 지킨 규칙.
    - 고아 방지: 리그·플랫폼 페이지에 "종목별 편성표 보기" 블록(실측 `/league/kbo` 에 종목 링크 2개). 🔴 **푸터엔 넣지 않는다** — 전역 푸터면 매치 1,600여 장에 전부 실린다(작업74).
    - 제목은 작업93 규칙 그대로("해설" 앞쪽 · 40자 이내): `야구 한국어 해설 편성표 — 오늘 KBO·MLB 중계 일정 | 한해설`(38자) 등 4종 34~38자.
    - **🔴 payload — `schedules={all}` 로 넘기면 RSC payload 에 배열 전체가 실린다.** 컴포넌트가 안에서 필터해도 소용없다(실측 1,078KB, 리그 페이지의 2배). 종목·날짜로 미리 잘라 넘기고 teamRecords·results 도 범위로 줄여 **축구 942 → 632KB**. 야구는 1,078KB 그대로인데 데이터 대부분이 야구라 자를 게 없었던 것이고, **카드 장당 15KB 로 `/league/kbo`(18KB)보다 오히려 효율적**이다(KBO 카드가 최근5경기 뱃지 때문에 원래 무겁다). 카드 자체를 손대는 건 홈·리그·플랫폼 전부에 영향이라 스코프 밖으로 뒀다.
    - **🔴 가드가 상수를 참조하면 그 상수 변경을 못 잡는다.** `MIN_GAMES_FOR_SPORT_PAGE` 를 양쪽에서 쓰는 검사만 두면 임계값을 0으로 낮췄을 때 둘이 같이 움직여 통과한다(실제로 확인했다). "사이트맵에 오른 종목에는 경기가 **실제로** 있어야 한다"를 상수 없이 따로 못 박았고, 사이트맵이 게이트를 우회하도록 되돌려 fail 실증했다. 가드 `test:sport-seo` 9건(CI).
    - **함정 하나 — 좀비 dev/prod 서버가 포트 3000 을 잡고 옛 빌드를 서빙했다.** 새 서버는 `EADDRINUSE` 로 뜨지도 못했는데 `/league/kbo` 는 200 이라 "빌드는 됐는데 라우트만 404" 로 보였다. 빌드 산출물(`.next/server/app/sport/baseball.html`)과 `prerender-manifest.json` 을 직접 확인해 코드가 아님을 가른 뒤, `Get-NetTCPConnection -LocalPort 3000` 으로 PID 를 찾아 죽였다. **로컬 실측이 이상하면 서버가 진짜 새 빌드인지부터 볼 것.**
    - 검증: tsc · ESLint · 테스트 15스위트 **112건 fail 0** · 빌드(프리렌더 2개) · 로컬 실측 · **라이브 실측**(baseball/soccer 200 · basketball 404 · canonical 자기참조 · `robots: index, follow` · 카드 70/79장 중복 0 · 사이트맵 포함 확인) · IndexNow 363 URL 통지.
    - **관측(2~4주)**: `/sport/baseball`·`/sport/soccer` 가 네이버·빙에서 노출을 잡는지. 기준은 지금 0. 잡히면 종목을 늘리는 게 아니라 **그 페이지 안에서 답을 더 정확히 주는 쪽**으로 판다(종목은 4개가 전부다).

96. 팀명 alias 재점검 + 플랫폼별 한국어 해설 비율 공개 (2026-08-19, 커밋 `68becf53`·`b26fa9b4`)
    - **🔴 alias 미스매치 5건 — 유럽·MLS 개막으로 새로 드러났다.** CLAUDE.md 에 "개막 직후 재실행" 으로 예약해 둔 감사를 돌린 결과다(8/11 에는 MISS=0 이었다). 그대로 뒀으면 라리가·MLS·코리아컵 경기에 스코어가 **조용히** 안 붙는다. `resultKey` 는 `date|categoryId|home|away` 를 **정규화 없이** 조합하므로 표기가 한 글자만 달라도 실패하고, alias 표가 유일한 다리다.
      - **라리가**: `"AT 마드리드": "AT.마드리드"` 가 **이미 있었는데 값이 틀렸다** — 실제 편성 표기는 `AT. 마드리드`(점+공백)다. 값을 배열로 넓히고 네이버 원본 표기 키(`AT.마드리드`)도 명시. `EURO_CLUB_ALIASES` 의 같은 항목도 함께(컵대회에서 쓰인다). **있는 항목이라고 맞는 항목은 아니다.**
      - **MLS**: 네이버가 도시명만 주는 팀 3건 — `갤럭시`→`LA 갤럭시`, `뉴욕`→`레드불 뉴욕`, `휴스턴`→`휴스턴 다이너모 FC`. 네이버는 NYCFC 를 `뉴욕 시티 FC` 로 따로 주므로 `뉴욕` 은 레드불이 맞다.
      - **코리아컵**: 블록 자체가 없었다. `당진`→`당진시민`.
      - 5건 모두 **감사가 "같은 경기" 로 확인해 준 것만** 넣었다(팀명 추측 0건 — 작업62 교훈).
      - 결과: **MISS 5 → 0** (코리아컵 match 7→8 · 라리가 0→1 · MLS 2→5).
      - **CI 가드는 일부러 안 만들었다** — 코드 회귀가 아니라 **데이터 변화**라 새 팀이 편성에 들어올 때마다 코드 잘못 없이 빨개진다. `test:league-coverage` 는 리그 단위라 변화가 드물어 성격이 다르다. 대신 재실행 시점을 "다음 작업" 에 적었다.
    - **플랫폼별 한국어 해설 비율 공개 (`/commentary/stats`)** — 빙이 같은 날 "고품질 도메인의 인바운드 링크 부족" 을 권고했다. 백링크는 코드로 못 만들지만 **인용 가능한 형태로 내놓는 것**까지가 통제 범위다. CLAUDE.md 에 "GEO 최우선 코드 레버" 로 적혀 있던 미착수 항목.
      - **10개 플랫폼의 해설 언어를 매일 수집하는 곳은 우리뿐이다.** 각 플랫폼은 자기 편성만 공개하고 해설 언어를 집계해 내놓지 않는다. 아카이브 3개월 2,271건 실측: **SPOTV NOW 55.4%**(MLB 59% / 세리에A 20% / 코파 이탈리아 0%) · **쿠팡플레이 72.1%**(K리그 100% / EPL 70% / **라리가 26%** / WNBA 19%) · 티빙 100% · **Apple TV+ 0%**. "쿠팡플레이에서 라리가 보려는데 한국어 해설 되나" 에 4경기 중 1개라고 답한다.
      - **확실한 부수 효과 = 플랫폼 페이지 10곳이 고유해진다.** 지금까지 "편성표 + 안내문" 이라 구별점이 약했는데 우리만 가진 문장이 붙었다 — 같은 날 빙이 띄운 duplicate content 권고의 정반대 방향이다.
      - `Dataset` JSON-LD(글이 아니라 데이터셋임을 명시, CC-BY 로 인용 허용) + 첫 문단은 수치를 담은 자기완결 직답(AI 인용은 문장 단위로 잡히고 앞부분에서 많이 나온다).
      - **🔴 미확인 처리가 숫자를 가른다.** SPOTV 는 편성의 26%, SPOTV2 는 19% 가 해설 언어 미확인이라 분모에 넣느냐 빼느냐로 **100% 와 74%** 가 갈린다. 확인된 건만 분모로 쓰되 `unknown`·`total` 을 **항상 함께** 노출한다. 전부 미확인이면 0% 가 아니라 "확인 불가". 리그별은 표본 10건 미만 제외(표본이 적으면 0%·100% 가 잡음이 된다).
      - **🔴 아카이브(과거 누적)로 센다** — 앞으로의 편성은 해설 여부가 확정 전인 경우가 많아 미확인이 부풀고 비율이 실제와 어긋난다.
      - 🔴 조사를 고정했다가 `티빙 가 100%` 가 나왔다(받침 ㅇ). 플랫폼명은 한글·영문이 섞여 더 그렇다 — `josa` 로 고른다. **오늘 하루에 이 부류를 세 번 고쳤다**(팀 페이지 · 매치 본문 · 여기).
      - 갱신은 아카이브가 매시 쌓이므로 **빌드마다 자동**(새 워크플로 없음). 가드 `test:commentary-stats` 7건(CI) — 분모를 `total` 로 되돌려 3건 fail 실증.
    - 검증: tsc · ESLint · 빌드 · 로컬 실측 · **라이브 실측**(`/commentary/stats` 200 · Dataset JSON-LD · `index, follow` · 사이트맵 포함 · 플랫폼 문장 반영) · IndexNow 통지.
    - **관측**: 이 데이터가 인용되는지는 우리가 통제 못 한다. 확인할 수 있는 건 ①`/commentary/stats` 노출 ②`쿠팡플레이 한국어 해설` 계열 쿼리 ③빙 백링크 리포트 변화. 셋 다 기준 0.

97. 🔴 선수 로스터가 코드에 박혀 있어 이적을 못 따라갔다 + 흐름 서술이 전적과 반대였다 (2026-08-23) — 사용자 신고 2건. 둘 다 "부탁"으로 관리하던 것을 **데이터·검사로** 바꿨다.
    - **🔴 ① 이강인은 7월에 AT 마드리드로 갔는데 코드는 한 달 넘게 PSG 로 알고 있었다.** `hero-pick.ts` 에 `{ name: "이강인", team: "PSG" }` 식 표가 손으로 박혀 있었고 주석에 "시즌마다 갱신 필요"라고 적어 둔 게 전부였다. 그래서 히어로 선정이 **이강인이 뛰지도 않는 PSG 새벽 경기**를 골라 소셜에 내보냈고, 정작 같은 날 밤 **AT. 마드리드 23:55 경기**는 후보에서 밀렸다. 실측으로 표 9줄 중 **6줄이 틀렸다**: 이강인 PSG→AT 마드리드 · 김하성 탬파베이→애틀랜타 · 배지환 피츠버그→밀워키 산하 AAA · 김혜성 다저스→AAA · 정우영 슈투트가르트→우니온 베를린 · 양민혁 토트넘→벨기에 베스테를로 임대. 손흥민(LAFC)은 아예 표에 없었다.
      - **해결 = 로스터를 크롤 데이터로 바꿨다.** `src/data/korean-players.json` + `npm run crawl:korean-players` + 워크플로 `crawl-korean-players.yml`(KST 04:37 — 아침 게시 05:53 보다 먼저). **비용 0**: 축구는 네이버 선수 목록(`/statistics/categories/{cat}/seasons/{code}/players`, `countryName === "대한민국"` 필터), 야구는 **MLB 공식 StatsAPI**(키 불필요).
      - 🔴 **네이버 선수 목록은 페이지 파라미터가 안 먹는다**(page=1·2 응답 동일). `pageSize=500` 이면 리그 전원이 한 번에 온다(EPL 478명). 1000 을 주면 빈 배열이다.
      - 🔴 **StatsAPI `currentTeam` 은 마이너 팀일 수 있다**(배지환=Nashville Sounds, 김혜성=Oklahoma City Comets). 빅리그 30팀 id 표에 없으면 로스터에서 뺀다 — 마이너에 있는 선수를 "오늘 MLB 경기"로 묶으면 그게 오보다.
      - 🔴 **국적만으로 거르면 안 된다** — `birthCountry: "Republic of Korea"` 에 Rob Refsnyder(한국 태생 미국 선수)가 잡힌다. 영문→한국어 이름표를 허용 목록으로 겸해 쓴다. **이름은 이적해도 안 바뀌므로 손으로 적어도 낡지 않는다.**
      - **낡으면 통째로 비운다**: `ROSTER_MAX_AGE_DAYS = 10`. 크롤이 열흘 넘게 실패하면 `getKoreanPlayers()` 가 빈 배열을 돌려줘 **선수 이름을 아예 안 쓴다**(히어로 가중치도 같이 빠진다). 틀린 이름을 내보내느니 아무 말도 안 하는 쪽이 낫다. 실패 시 텔레그램 알림.
      - 팀명 매칭은 `norm()`(공백 제거)으로 한다 — 편성은 `AT. 마드리드`(점+공백), 별칭표는 `AT.마드리드`. 별칭은 기존 `team-name-aliases.ts` 를 그대로 재사용한다.
      - **새 가드 `test:korean-players`** — 그중 핵심은 **"선수→팀을 코드에 하드코딩하면 실패"**(hero-pick·cover-hook·hashtags·reel 4파일 스캔). 되돌려서 fail 실증했다. 🔴 **기존 `test:hero-pick` 두 건이 실제 팀명(김하성 탬파베이·이정후 샌프란시스코)을 박아 쓰고 있어 이적 때마다 사람 잘못 없이 빨개졌다** → 로스터에서 뽑거나 가상 팀명을 쓰도록 고쳤다.
      - 결과 검증: 8/23 히어로가 **AT. 마드리드 vs 비야레알(이강인)** 로 바뀌었고, 8/24 히어로는 김하성@애틀랜타로 정확히 잡힌다.
    - **🔴 ② 2연승 팀에 "연패를 기록하며"라고 쓴 글이 실제로 게시돼 있었다.** 프롬프트에 "streak 방향에만 일치하게 쓰라"고 적어 뒀는데 모델이 반대로 썼다. 저장된 인사이트 스캔 결과 **오늘 이후 71건 중 19건(27%)** 이 전적과 반대. 실제 예 — 보스턴 WWLWW(2연승)→"연패를 기록하며 분위기 반전이 절실" · 미네소타 LLWWW(2연패)→"직전 경기 승리로 상승세".
      - **원인 하나 더**: 네이버는 `continuousGameResult`(연속 기록)를 **KBO·MLB·K리그에만** 준다. EPL·라리가 등 축구 상위리그는 streak 이 통째로 비어 있어서 모델이 `WWLDW` 원문자만 보고 흐름을 지어냈다 → `streakFromLast5()` 로 최근 5경기에서 직접 뽑아 채운다.
      - **부탁 대신 검사**: `src/lib/insights/form-claim.ts` — 문장 단위로 훑어 "그 문장의 주어 팀"이 상승/하락 어느 쪽으로 서술됐는지 보고 실제 방향과 반대면 생성물을 **버린다**(재시도 2회, 그래도 반대면 저장 안 함). 주어가 생략된 다음 문장은 앞 문장 주어를 이어받고, 두 팀이 같이 나오는 문장·한 문장에 두 방향이 다 있는 문장은 판정하지 않는다. `반등`·`분위기 전환` 은 뒤에 오는 말로 방향이 갈린다(`반등이 필요`=하락 / `반등에 성공`=상승).
      - 프롬프트도 원문자 대신 **사람 말**로 준다: `최근 5경기 WWLLL(왼쪽이 최신), 현재 2연승 = 상승 흐름(좋다)`.
      - **이미 저장된 오보 19건은 지웠다**(`npm run prune:bad-insights -- --apply`). 대상은 **오늘 이후 경기만** — 지난 경기 글은 쓸 당시 전적으로 판단해야 하는데 지금 team-records 는 현재 스냅샷이라 옳고 그름을 못 가린다. 지운 자리는 생성 워크플로가 다시 채우고, 이제 같은 검사를 통과해야 저장된다. 인사이트가 없으면 매치 페이지는 결정형 문단으로 폴백하므로 화면이 비지 않는다.
      - 새 가드 `test:form-claim`(실제 오보 문장을 회귀 픽스처로 넣었다).
    - **부수로 고친 것**: ①매치 페이지가 `최근 5경기 DDDWW` 처럼 **원문자를 그대로 내보내고 있었다**(경기가 하나뿐이면 `최근 5경기 D` 로 개수까지 틀렸다) → 이미 있던 `recentFormText()` 로 `최근 1경기 0승 1무 0패`. ②`test:league-coverage` 가 **이미 빨간 상태로 방치돼 있었다** — 새로 들어온 카라바오컵·쉬페르리그·FIBA 남자농구 월드컵·고교야구가 매핑에도 미지원 목록에도 없었다. 후보 id 를 statistics·schedule 양쪽에 던져 전부 400 인 것을 확인하고 미지원으로 등록(재조사 금지).
    - 검증: tsc · ESLint · **테스트 36스위트 전부 통과**(신규 `test:korean-players` 6 · `test:form-claim` 7) · 빌드 532 페이지 · 하드코딩 가드 되돌려 fail 실증 · 히어로/커버/쇼츠 제목 실제 생성물 확인 · 렌더된 매치 HTML 에 원문자 잔존 0.
    - **판단 끝난 것 — 다시 꺼내지 말 것**: 커버·쇼츠의 `이강인 출전`·`출격` 은 **소속팀이 경기한다는 뜻이지 선발 출전 보장이 아니다**(라인업은 경기 1시간 전에나 나와서 전날 저녁 게시 시점엔 알 수 없다). `소속팀 경기` 로 낮추면 정확해지지만 후킹이 죽는다 — **2026-08-23 사용자가 "놔둬"로 현행 유지 결정**했다.

98. 🔴 전면 코드 점검 — 팀명 뒤 공백이 스코어를 막고 있었다 + 웹 폰트 3MB (2026-08-27) — "돌아가는 것 싹 점검하고 불필요한 것 지워라"로 시작해 전체를 훑었다. 라이브 장애는 없었지만 **조용히 틀린 것 하나**와 **조용히 무거운 것 여럿**이 나왔다.
    - **🔴 팀명 끝 공백 한 칸 = 스코어가 영영 안 붙는다.** 쿠팡플레이 API 가 `"찰턴 "`·`"파더보른 "` 을 그대로 내려주고 있었다. `resultKey` 는 `date|categoryId|home|away` 를 **정규화 없이** 조합하므로 네이버의 `찰턴` 과 절대 안 맞는다. 화면엔 편성이 멀쩡히 보여 아무도 눈치채지 못한다(작업62·87 에서 alias 로 겪은 것과 같은 실패류인데, 이번엔 표기 차이가 아니라 **공백**이라 alias 표로는 못 잡는다).
      - 고친 자리 = **`crawlAll` 마지막 관문 한 곳**(`trimNames`, `_utils.ts`). 크롤러 10종을 각각 고치면 새 소스가 들어올 때 또 샌다. 슬러그는 `matchToSlug` 가 이미 `trim()` 하므로 **URL 은 안 바뀐다**(그래서 색인 영향 0).
      - 기존 데이터도 정리했다(schedule 4 · schedule-archive 18 필드). 🔴 **`id` 를 트림하면 인사이트 파일명이 어긋난다** — `readInsight` 는 `matchId` 로 파일을 찾는데 저장된 파일명엔 공백이 남아 있어 그 경기 인사이트가 통째로 사라진다. 실제로 2건(`…토트넘-찰턴 .json`·`…KBO 올스타 .json`) 있어 같이 이름을 고쳤고, 빌드 산출물에서 해당 매치에 `관전 포인트` 가 다시 렌더되는 것을 확인했다.
      - 가드는 기존 `test:team-name-hygiene` 을 넓혔다. **종전 `pollution()` 이 검사마다 `.trim()` 을 걸고 있어서 공백은 구조적으로 통과했다** — 검사 함수가 스스로 증상을 지우고 있던 셈이다.
    - **🔴 Pretendard 원본 OTF 3.0MB 가 브라우저로 나가고 있었다.** `layout.tsx` 가 `Pretendard-{Regular,Bold}.otf`(각 1.5MB)를 `localFont` 로 걸었는데, 화면에서 이 폰트를 쓰는 곳은 **ebook 배너 인용구 하나**다. `preload:false` 라 렌더 블로킹은 아니지만 배너가 홈에 항상 있어 방문자마다 받아 갔다.
      - **서브셋 woff2 로 교체 — 3,072KB → 118KB(-96%).** 글자 집합 = 인용구 원본(`ebook-quotes.json`) + `EbookBanner.tsx` 에 등장하는 한글 전부 + ASCII/기호 = 562자. 컴포넌트 파일을 **주석까지 통째로** 넣는다 — 몇백 자 더 넣어도 용량은 그대로고, 그 대신 "배너 문구를 고쳤는데 폰트를 안 구워 두부가 뜨는" 사고를 구조로 막는다.
      - **원본 OTF 는 지우지 않는다** — OG 이미지 라우트가 임의의 팀명·제목을 그리므로 전체 글리프가 필요하다. 그쪽은 서버에서 한 번 받아 24시간 캐시한다(브라우저와 무관).
      - 도구 `npm run fonts:subset`(pyftsubset 필요, 로컬 전용) + 가드 `npm run test:ebook-font`(CI). 가드는 **구운 글자 목록(`public/fonts/subset-chars.json`)과 대조**한다 — woff2 는 압축돼 있어 cmap 을 직접 못 읽는다. 없는 글자를 인용구에 넣어 `fail` 나는 것 실증했다.
      - 🔴 **`src/data/**` 를 CI `paths` 에서 빼 놨던 게 여기선 독이다.** 인용구 JSON 이 바뀌어도 가드가 안 돌아 두부가 그대로 나간다 → `test.yml` 에 `src/data/ebook-quotes.json`·`public/fonts/**` 를 예외로 되살렸다.
    - **iOS 스플래시 11장이 611KB 였다 → 4.7KB.** 전부 `#0a0a0a` **단색**(작업38-1 에서 로고를 뺐다)인데 RGBA 무압축에 가깝게 저장돼 있었다. 픽셀이 실제로 균일한지 `sharp().stats()` 로 확인한 뒤에만 다시 구웠다(팔레트 2색). 화면 변화 0.
    - **KBO 팀 로고가 png 로 서빙되고 있었다** — 같은 184×184 webp 가 이미 옆에 있는데(작업 어디선가 만들어 두고 인트로만 쓰고 있었다) `team-logos.ts` 의 `KBO_LOGO` 만 `.png` 였다. 카드·매치·팀 페이지가 전부 이 경로다. `.webp` 로 바꾸고 png 10장 삭제(개당 23KB → 7KB). 소셜 카드 렌더(`@napi-rs/canvas`)가 webp 를 디코드하는지 **먼저 실측**하고 바꿨다.
    - **`public/logo.png`(1.26MB)를 `assets/` 로 옮겼다.** 웹에서 쓰는 건 `logo-1200.png`(199KB)뿐이고(작업63), 원본은 릴스·OG 스크립트가 **로컬 파일로** 읽을 뿐인데 `public/` 에 있어 배포 정적 자산에 1.26MB 가 실리고 봇이 그 URL 을 그대로 받아 갔다. 옛 구조화 데이터가 참조했을 수 있어 `/logo.png` → `/logo-1200.png` **301** 을 걸었다.
    - **죽은 것 삭제**: `src/lib/translate.ts`(비공식 구글 번역, 참조 0) · `AdSkeleton.tsx`·`FilterButton.tsx`(참조 0) · `migrate-insight-filenames.ts`(끝난 마이그레이션) · `.skeleton-shimmer` CSS + `@keyframes shimmer`(AdSkeleton 이 유일 사용처였다) · `worldcup-hero.jpg`(대회 종료) · `미디어 (2).jfif`(잡파일) · 안 쓰는 플랫폼 이미지 4장.
    - **🔴 CI 에서 안 돌던 테스트가 있었다** — `src/lib/insights/safety-filter.test.ts`(베팅 용어 필터, 7건)는 package.json 스크립트조차 없어 **한 번도 안 돌고 있었다.** `test:safety-filter` 로 편입. `test.yml` push `paths` 의 `vercel.json` 중복도 정리.
    - **손대지 않기로 한 것(다시 파지 말 것)**: ①`/api/push/*` 의 868KB 서버 청크(`@vercel/blob`+`web-push`+undici) — **그 두 라우트에만 들어가고** 기능이 아직 셋업 대기라 다른 라우트에 영향 0 ②`match/[slug]/page.tsx` 가 `results-archive.json`(1.8MB)+`schedule-archive.json`(776KB)을 정적 import 하는 것 — 파싱은 콜드스타트당 1회고, OG 처럼 런타임 fetch 로 바꾸면 빌드 때 자기 도메인을 때려야 해서 위험이 이득보다 크다 ③`hook-card.ts` 의 `renderHookV6/V7` — 게시 경로에선 빠졌지만 `npm run hook:test`(`HOOK_VARIANTS`)가 쓴다. **스캐너가 "미사용"이라 해도 문자열로 spawn 되는 것이 있다**(`preview-posts.ts` → `preview-build-one.ts` 도 같은 경우라 살렸다) ④인트로 엠블럼 preload 가 head 에 21개씩 **두 번** 들어가는 것 — 하나는 `page.tsx` 의 명시적 `<link>`, 하나는 React 가 `<img loading="eager">` 에서 자동으로 띄우는 것이다. href 가 같아 브라우저가 합치므로 네트워크 낭비는 0(HTML 1.9KB). 자동 쪽은 문서화된 동작이 아니라 명시적 쪽을 남긴다.
    - **결과**: `public/` 추적 용량 **8,938KB → 6,870KB(-23%)**, 브라우저가 받는 폰트 **3,072KB → 118KB**, `.next/static` 의 폰트 미디어 3.1MB → 184KB. 홈 HTML·번들 크기·프리렌더 532 페이지는 그대로(기능 변화 0).
    - 검증: tsc · ESLint · **테스트 39스위트 284건 fail 0**(신규 `test:ebook-font` 3 · 되살린 `test:safety-filter` 7 · 공백 가드 1) · 빌드 532 페이지 · **프로덕션 헤드리스 실측**(배너 인용구가 Pretendard 로 렌더 = 두부 없음, 두 weight 모두 `loaded`, 폰트 요청 3건 전부 서브셋/Geist, 콘솔 에러 0, 가로 스크롤 0) · 고친 매치 페이지에 `관전 포인트` 재렌더 확인.

99. 🔴 CI 가 8/24부터 빨간 채로 방치돼 있었다 — 실패 2건 (2026-08-27) — 작업98 을 푸시하고 CI 를 보다가 발견했다. **내 변경 때문이 아니라 커밋 `cd1aa672`(8/24) 이후 계속 실패 중**이었고, 그 사이 코드 푸시가 없어 아무도 안 봤다.
    - **🔴 `test:league-coverage` — 스코티시 프리미어십이 매핑에 없어 스코어가 안 붙고 있었다.** SPOTV NOW 편성에 8/24 새로 들어왔고 가드가 정확히 잡아 줬는데 방치됐다. 후보 8개(`scottish`·`scottishpremiership`·`spl`·`scotland`·`scottishpl`·`sco1`·`premiership`·`scottishleague`) 중 **`spl` 만** 경기가 잡힌다(실측 8/20~9/05 18경기). 작업87 규칙대로 네 곳을 같이 채웠다 — `LEAGUE_TO_CATEGORY`·`CATEGORY_TO_LEAGUE_KEYS`·`SOCCER_CATEGORIES`·`LEAGUES`.
      - 팀명 alias 도 필요했다: 네이버는 `애버딘`·`레인저스`, SPOTV NOW 편성은 `애버딘 FC`·`레인저스 FC`. **감사가 "같은 경기"로 확인해 준 둘만 넣었다**(셀틱·하츠·킬마녹 등은 우리 편성에 아직 없다 — 들어오면 `audit:aliases` 가 잡는다).
      - 실측 검증: 네이버 8/30 경기(`애버딘 vs 레인저스`)를 받아 alias 를 펼쳐 `resultKey` 를 만들고, 우리 편성 행이 찾는 키(`2026-08-30|spl|애버딘 FC|레인저스 FC`)와 일치하는 것을 확인했다. 🔴 **중간에 한 번 "안 붙는다"가 나왔는데 코드가 아니라 내 검증 스크립트의 날짜 파싱 실수였다**(네이버 `gameDate` 는 `2026-08-30` 형태인데 `20260830` 으로 가정하고 잘랐다). **검증 스크립트도 틀릴 수 있다 — 실패가 나오면 대상 코드부터 의심하기 전에 스크립트를 먼저 볼 것.**
      - `대학 축구`(U리그, SPOTV NOW — 동명대 vs 선문대)는 후보 6개 전부 400 이라 `KNOWN_UNSUPPORTED` 에 등록.
    - **🔴 `test:indexnow-coverage` — robots 가 막은 URL 을 IndexNow 로 계속 통지하고 있었다.** 8/24 커밋이 매치 페이지를 크롤러에서 뺐는데(`sitemap.ts` 의 `INCLUDE_MATCH_URLS=false` + `robots.txt` 의 `Disallow: /match/`), **`indexnow-ping.ts` 만 8/19 버전 그대로** 예정 경기 매치 URL 을 담고 있었다. 존재하지만 크롤 금지인 URL 을 ping 하면 크롤러가 헛걸음하고 호스트 신뢰도가 깎인다 — 이 스크립트가 원래 지키려던 규칙 그 자체다. 매치 블록 제거(통지 363 → 허브·가이드만).
      - **가드도 같이 뒤집었다.** 종전 테스트는 `"매치 페이지가 통지 목록에 들어 있다"` 라고 **경로를 박아** 검사해서, 결정이 바뀌자 가드가 낡은 결정을 강요하며 CI 를 빨갛게 만들고 있었다. 이제 **`public/robots.txt` 를 읽어 `Disallow` 목록과 대조**한다 — 나중에 매치를 다시 열어도 가드가 따라오고, 새로 막는 경로가 생겨도 자동으로 걸린다. 되돌려서 fail 실증했다.
      - **교훈: 사이트맵·robots·IndexNow 는 같은 URL 에 같은 신호를 내야 한다.** 셋 중 하나만 바꾸면 나머지가 조용히 어긋난다. 되살릴 때도 셋을 함께 되돌릴 것.
    - **🔴 내가 작업98 에서 "284건 fail 0" 이라고 보고한 건 틀렸다.** 스위트별로 `tail -20` 만 떠서 집계했는데 실패 스위트의 `fail 1` 줄이 그 20줄 밖으로 밀려 나갔다. 지금은 **`npm run` 종료 코드**로 센다(멀티바이트 `ℹ` 때문에 `grep '^. pass'` 같은 패턴도 로케일에 따라 안 맞는다). **테스트 결과는 출력 파싱이 아니라 종료 코드로 판정할 것.**
    - 검증: tsc · ESLint · **39스위트 291건 전부 통과(종료 코드 기준)** · 빌드 532 페이지 · 사이트맵 232 URL 에 `/match/` 0건(8/24 결정 유지 확인).

100. 🔴 게시 대상 날짜가 하루 밀렸다 — cron 지연이 자정을 넘긴 순간 (2026-08-28) — 사용자 신고 "오늘 아침에 올라간 게 내일 거 아니냐". 맞았다.
    - **사고**: 저녁 워크플로(`instagram.yml`, cron `18 7` UTC = KST 16:18)가 GH Actions 지연으로 **11시간** 밀려 UTC 8/27 18:18 = **KST 8/28 03:18** 에 발화했다. `getKstToday(1)` 이 실행 시각 그대로 `KST 오늘(8/28) + 1` 을 잡아 **8/29 경기**를 5채널 전부에 올렸다(로그의 `main-0829.png`). 같은 날 아침 워크플로는 **아예 발화하지 않아**, 결과적으로 **8/28 게시가 하루 통째로 비었다.**
    - **평소 지연은 29~48분**이라 몇 달간 안 걸리던 자리다. 지연이 자정을 넘기는 순간 하루가 통째로 밀린다. 🔴 **대상 날짜를 "실행 시각 기준 상대값(today / today+1)"으로 잡는 설계 자체가 원인이다** — cron 은 발화 시각을 보장하지 않으므로 실행 시각은 사이클의 근거가 될 수 없다.
    - **수정 ① 사이클 보정** — `getKstToday(offset, now?)` 가 offset≥1(저녁)이고 KST 시각이 `EVENING_CYCLE_START_HOUR`(12시) 이전이면 **기준일을 하루 물린다**(= 전날 저녁분으로 해석). 아침(offset 0)은 보정하지 않는다 — 12시간 밀려도 날짜가 그대로 맞고, 24시간 밀리면 GH 가 실행 자체를 스킵한다. 테스트를 위해 `now` 주입 인자와 `kstNow()` 를 노출했다.
    - **🔴 수정 ② 슬롯 판정을 워크플로 정체성 우선으로** — 보정이 들어가면 **저녁 실행인데 대상 날짜가 KST 오늘과 같아지는 경우**가 생긴다. 종전 `getPostSlot` 은 날짜 비교만 해서 그때 `morning` 으로 오판하고, 몇 시간 뒤 진짜 아침 게시가 같은 풀·같은 날짜로 뽑아 **문구가 글자까지 같아진다** — 작업82 에서 유튜브 Shorts 피드 배포가 끊겼던 바로 그 조건이다. 이제 `KST_OFFSET_DAYS` 를 먼저 보고, 없으면 종전 날짜 비교로 폴백한다.
    - **수정 ③ 대상 날짜를 로그에 남긴다** (`npm run post:target`, 두 워크플로의 카드 생성 직전). 🔴 **사고 당시 로그 어디에도 대상 날짜가 없어 생성 파일명(`main-0829.png`)으로 역추적해야 했다.** 보정이 걸린 실행에는 경고를 붙이고 `GITHUB_STEP_SUMMARY` 에도 적는다. 게시는 막지 않는다 — 보정된 날짜가 맞기 때문.
    - **수정 ④ 미발화 감시 `post-watchdog.yml`** — 날짜 밀림은 코드로 막았지만 **발화 자체가 없는 경우는 코드로 못 막고 감지만 할 수 있다.** KST 12:07(아침 마감)·23:07(저녁 마감)에 해당 워크플로가 그 사이클 창 안에 실행됐는지 보고, 없으면 텔레그램 + 재실행 명령을 보낸다. 판정 창은 사이클 정의와 같다(아침 KST 00:00~12:00 / 저녁 12:00~24:00). 🔴 **창에 상한이 없으면 다음 사이클로 밀린 실행까지 세어 미발화를 놓친다** — 처음에 상한을 빼먹어 8/27 저녁이 `missing=no` 로 나왔다. 상한을 넣고 실데이터로 재검증하니 **8/27 저녁 = `missing=yes`**(어제 23:07 에 이게 있었으면 사용자가 아침에 발견하기 전에 알림이 갔다), 정상일들은 전부 `missing=no`.
    - **복구**: `gh workflow run instagram-morning.yml` 로 8/28 경기 전 채널 재게시(`main-0828.png` 확인, 캐러셀·릴스·스토리·유튜브 4채널 성공). 새벽에 나간 8/29 게시물은 **그대로 뒀다** — 내용이 틀린 게 아니라 하루 일찍 나간 것이라 지우면 도달만 잃는다(사용자 결정).
    - 새 가드 `test:post-cycle` 8건(CI 편입): 사고 재현(KST 03:18 저녁 실행 → 8/29 아닌 8/28) · 정오 경계 · 월말/연말 경계 · 아침 무보정 · 슬롯 오판 방지 · 아침·저녁 문구 분리 · env 폴백. **보정과 슬롯 우선순위를 각각 되돌려 5건 fail 실증했다.**
    - 검증: tsc · ESLint · **테스트 41스위트 전부 통과(종료 코드 기준)** · 빌드 · 워크플로 3종 YAML 파싱 · `post:target` 실측(지금이 KST 09:37 이라 저녁 offset 이면 보정 경고가 뜨고 대상이 8/28 로 나온다 = 사고 상황 재현) · 감시 판정 실데이터 5케이스.
    - **관측**: ①내일부터 두 워크플로 로그 첫머리에 대상 날짜가 찍히는지 ②`post-watchdog` 가 KST 12:07·23:07 에 도는지(정상이면 조용하다) ③저녁 지연이 다시 자정을 넘기면 로그에 보정 경고가 남는지.


101. 🔴 "오늘/내일"이 슬롯에 박혀 있어 새벽에 나간 저녁분이 오늘 경기를 "내일"이라 불렀다 (2026-08-29, 커밋 `84504a9e`) — 작업100 이 **날짜**는 고쳤는데 **부르는 말**은 안 고쳤다. 사용자 신고 "오늘도 이상한 게 올라갔다".
    - **세트 정의(운영자)**: 아침 = **오늘** 경기 / 저녁 = **내일** 경기. 이게 지켜지려면 날짜뿐 아니라 **올라가는 시각**도 맞아야 한다.
    - **사고**: 저녁 cron(KST 16:18)이 **12시간** 밀려 KST 8/29 04:27 에 발화. 사이클 보정으로 대상 날짜(8/29)는 맞았지만 `EVENING_HOOKS`·`EVENING_COVER_HOOKS` 에 `내일` 이 **하드코딩**돼 있어 그날 밤 경기를 "내일"이라 부르며 5채널에 나갔다. 실제 업로드된 쇼츠 제목 = `내일 밤 10시 30분 이재성 ⚽ 한국어 중계 채널 정리 8/29(토) #Shorts`. 게다가 30분 뒤 아침분이 같은 8/29 를 또 올릴 상황이었다(작업82 조건).
    - **🔴 cron 지연이 상시화됐다**: 저녁 8/17~8/26 은 29~48분이었는데 8/27 **11h00**, 8/28 **12h09**. 아침도 8/26 2h38 · 8/27 미발화 · 8/28 7h58. 시간별 크롤은 정상이라 GH 전체 장애는 아니다. **원인 미확인 — 우리가 못 고친다. 그래서 지연을 전제로 설계했다.**
    - **수정 ①(문구)**: `CoverHookCtx.dayWord` / `HookCtx.dayWord` 신설 = `inferDayLabel(대상, 게시시각)`. 풀에서 `오늘`·`내일` 리터럴을 전부 걷어내고 `now` 를 주입 가능하게 했다. `오늘 밤 지나면 바로` 처럼 **내일에만 참인 문장**은 `when` 으로 후보에서 뺀다. 아침 풀은 항상 `오늘`이지만 같은 방식으로 통일했다.
    - **수정 ②(창·중복)**: `src/lib/post-duplicate.ts` + `src/scripts/check-post-cycle.ts`, 두 워크플로에 게이트 스텝(`id: dup`).
      - **사이클 창** — 아침 KST 00~18 / 저녁 KST 12~24. 창 밖 예약 발화는 **게시하지 않는다**. 아침 상한을 정오가 아니라 18시로 둔 이유는, 낮에 밀린 실행까지 버리면 그날 아침 세트가 통째로 사라지기 때문이다(8/28 이 KST 12:51 이었다).
      - **날짜 중복** — 상대 워크플로 실행의 **시작 시각에 같은 `getKstToday` 를 다시 먹여** 대상 날짜를 복원해 비교한다. 🔴 워크플로 이름으로 판정하면("저녁이 돌았으니 아침 스킵") 정상 운영까지 막힌다 — 정상 저녁은 내일치라 날짜가 다르다.
      - 🔴 **수동 실행(`workflow_dispatch`)은 두 검사 모두 통과.** 그게 복구 수단이다 — 여기서 막으면 잘못 올라간 날 다시 올릴 방법이 없다.
      - **fail-open** — 조회 실패 시 게시 진행. 감시가 잘못 돌아 하루치가 사라지는 쪽이 중복 한 번보다 나쁘다. 건너뛰면 텔레그램.
      - 게이트는 생성·미디어 스텝만 막으면 된다 — `steps.media.outcome` 이 `skipped` 가 돼 게시 5스텝이 자동으로 빠진다.
    - **🔴 창 밖이면 안 올리므로, 크게 밀린 날은 그 사이클이 통째로 빈다.** 그건 `post-watchdog`(KST 12:07·23:07)가 알리고 **수동 재실행이 복구 경로**다: `gh workflow run instagram.yml`(또는 `-f only=<채널>`).
    - **당일 복구**: `gh workflow run instagram-morning.yml` 로 8/29 재게시 4/4 성공(쇼츠 `오늘 밤 10시 30분 이재성 … 8/29(토)`, `jveDMVt93vU`). 틱톡은 설계상 저녁 1회(작업36)라 아침 세트에 없다 — 8/29 틱톡분은 대체 없이 남는다.
    - 부수: `FIBA 여자농구 월드컵` 미지원 등록(후보 id 8개 전부 400). **`test:league-coverage` 가 8/28 편성 유입으로 이미 빨간 상태였다** — CI 를 며칠 안 보면 이렇게 쌓인다.
    - 검증: tsc · ESLint · **테스트 41스위트 전 통과(종료 코드 기준)** · 빌드 · 워크플로 YAML 파싱 · **가드 되돌려 fail 2건 실증**(문구 하드코딩 복원 / 창 검사 무력화) · 실제 GH API 로 오늘 상황 판정 확인(schedule=중단, workflow_dispatch=통과) · CI success.

102. 🔴 EPL 빅5 를 히어로 1순위 티어로 (2026-08-29, 운영자 지정) — "이제는 프리미어리그가 더 보고 싶다. **맨유·맨시티·첼시·리버풀·아스날**은 1순위."
    - **가중치가 아니라 티어로 넣었다.** 코리안리거(26) + 프라임타임(15) 이 붙은 MLB 를 확실히 이기려면 값을 계속 올려야 하고 그러면 다른 날 선정이 통째로 흔들린다(작업83 에서 실측한 함정). `TOP_PRIORITY_CLUBS` + `compareHero` 에 월드컵 모드와 같은 구조의 티어를 하나 더 뒀다.
    - **대회는 안 가린다** — 리그·컵·친선 어디서 뛰든 맨유는 맨유다(작업83 `GLOBAL_BIG_CLUBS` 와 같은 판단). **토트넘·뉴캐슬은 일부러 뺐다**(운영자가 지목한 다섯 팀만). 늘리려면 그 Set 에 이름만 더하면 된다.
    - **🔴 티어에 repeatPenalty 를 걸면 안 된다.** 처음엔 "직전 2일 히어로면 티어 제외"로 짰다가 시뮬레이션에서 **프라임타임(22:00) 첼시가 새벽 4:30 라리가에 밀렸다** — 8/28 첼시 · 8/29 리버풀 · 8/30 첼시는 "같은 얼굴 사흘 연속"이 아닌데 걸린 것이다. 그리고 이 다섯 팀은 이틀 연속 경기가 물리적으로 없어 연속 노출 자체가 안 생긴다. 티어 안에서 후보가 둘 이상이면 `heroScore` 로 갈리고 거기에 penalty 가 들어 있다(8/29 실측: 04:00 맨시티 < 20:30 리버풀).
    - 7일 시뮬레이션: 8/29 리버풀 · 8/30 첼시 · 8/31 맨유 · 9/01 아스날 · 9/02~04 빅5 경기 없어 MLB 폴백. 같은 클럽 연속 0.
    - **부수 — `who` 가 매치업이 아니라 이름 하나인데 서술어가 옛날 그대로였다.** `첼시 열립니다`·`첼시 출격`·`첼시 옵니다`·`첼시 출전` 이 실제로 생성됐다(선수 기준으로 쓴 말이 팀에 붙은 것). 팀이면 "경기 열립니다"·"경기 시작"·"경기 있습니다"·"경기"로 가른다. 가드 2건(`test:cover-hook`·`test:shorts-title`).
    - 새 가드 5건(`test:hero-pick`) — 그중 **실데이터 검사는 날짜를 박지 않는다**(schedule.json 이 7일치라 박으면 지나가는 순간 조용히 아무것도 검사 안 한다 — 작업84 에서 겪음): "최우선 클럽 경기가 있는 날은 히어로가 반드시 그 중 하나". 티어를 되돌려 **fail 2건 실증**.
    - 검증: tsc · ESLint · 41스위트 전 통과 · 빌드.

103. 🔴 중복 검사가 정상 아침 게시를 **매일** 죽이고 있었다 (2026-08-30, 커밋 `e4c5ac1b`) — 사용자 신고 "오늘 아침 것도 안 올라갔다". 작업101 에서 넣은 날짜 중복 검사가 원인이었고, **사고가 아니라 매일 그랬다.**
    - **원인**: 세트 정의상 **저녁(D)과 다음날 아침(D+1)은 대상 날짜가 항상 같다** — 저녁이 D+1 경기를 예고하고 다음날 아침이 그 경기를 오늘로 안내하는 게 설계다. 그런데 검사가 "상대 워크플로가 최근 20시간 안에 같은 날짜를 올렸으면 중단"이라 **아침이 구조적으로 영영 안 나갔다.** 실측: 저녁 08-29 22:10 KST(대상 08-30) → 아침 08-30 07:01 KST(대상 08-30) → 스킵. cron 이 제시간에 돌아도(간격 12h35m) 20시간 창 안이라 똑같이 막힌다.
    - 🔴 **작업101 코드 주석은 "정상 저녁은 내일치라 날짜가 다르다"고 적혀 있었는데 틀렸다.** 그건 *같은 날* 아침·저녁만 비교한 것이고, 실제로 부딪히는 조합은 **어제 저녁 → 오늘 아침**이다.
    - 🔴 **테스트에 그 조합이 "반드시 확인해야 한다"고 적혀 있었는데, 대상 날짜만 계산해 보고 검사 함수를 호출하지 않은 채 끝났다.** 단언 한 줄이 빠진 게 그대로 사고가 됐다. **적어 두는 것과 단언하는 것은 다르다.**
    - **수정 ① 날짜 일치가 아니라 간격으로 본다** — `findTooCloseRun`(`MIN_GAP_HOURS = 6`). 날짜가 같은 건 정상이고 문제는 "붙어서" 나가는 것이다. 정상 세트는 12시간 이상, 2026-08-28 사고는 33분 간격이었다. 진짜 중복(같은 슬롯이 같은 날짜를 두 번)은 `findSameSlotDuplicate` 가 따로 막는다.
    - **수정 ② 🔴 스킵된 실행도 `conclusion=success` 다.** 그걸 "이미 올렸다"로 세면 **스킵이 다음 스킵을 부른다.** 이제 실제 게시 스텝(`(캐러셀|릴스|스토리|유튜브|틱톡).*(게시|업로드)`)이 success 인 실행만 센다. 🔴 `게시` 라는 단어만 보면 안 된다 — `게시 대상 채널 결정` 스텝은 스킵된 실행에서도 항상 success 라 스킵을 게시로 오판한다.
    - **수정 ③ 감시(`post-watchdog`)가 이번 스킵을 못 봤다** — "워크플로가 돌았는가"만 봐서 조용했다. 같은 게시 스텝 판정을 쓰도록 고쳤다. **"돌았다"와 "올라갔다"는 다르다.**
    - 워크플로 둘에 `actions: read` 명시(공개 레포라 지금까지 우연히 통했다). `GITHUB_RUN_ID` 로 자기 실행은 세지 않는다.
    - **복구**: `gh workflow run instagram-morning.yml` 로 8/30 당일분 4채널 게시(캐러셀 `17917295283429884` · 릴스 `18146276137545657` · 스토리 `18227795647325196` · 쇼츠 `DTEBMjKD2V4`). 대상 날짜 2026-08-30 확인.
    - 가드 6건(`test:post-cycle`, 총 17건). **세 회귀를 각각 되돌려 fail 실증**(20시간 창 복원 → 2건 실패 / 스킵을 게시로 셈 → 1건 / 느슨한 스텝 정규식 → 1건).
    - 검증: tsc · ESLint · **41스위트 전 통과(종료 코드 기준)** · 빌드 · 워크플로 3종 YAML 파싱 · **라이브 GH API 로 실제 판정 재현**(오늘 아침 통과, 오늘 저녁·내일 아침 시뮬레이션도 통과, 8/30 스킵 실행은 `posted=false` 로 정확히 걸러짐) · CI success.
    - **관측**: 내일(8/31) 아침이 **예약 실행으로** 나가는지가 판정 기준이다. 지금까지는 수동 실행으로만 나갔다.

104. 🔴 GH Actions 가 예약 발화를 대량으로 버린다 → cron 시각을 안 믿는 구조 (2026-09-01, 커밋 `f28ded3c`·`867c7ca5` 앞)
    - 사용자 신고 "컨텐츠 또 안 올라갔네". 8/31 저녁분은 KST 9/1 **00:09** 에 발화해(+7h51m) 작업101 의 사이클 창 검사에 걸려 중단됐고, 9/1 아침분은 **아예 발화하지 않았다.** 감시(`post-watchdog`)는 정상 작동해 텔레그램을 보냈다.
    - **원인은 우리 코드가 아니다.** `uptime.yml`(cron `7,37 * * * *` = 하루 48회 기대) 실측 발화 수 — 8/18~8/26 24~34회 → **8/27부터 2~6회**. `crawl-results` 도 같다. **실패·취소가 아니라 실행 자체가 생성되지 않는다**(최근 40건 40/40 success · 워크플로 19개 전부 active · `cancel-in-progress:false`). 같은 계정 `fadeby`(private, 하루 1 cron)는 8/27 이후도 매일 정상이라 **계정 차단도 아니다.** 다른 점은 이 레포가 하루 약 **110회**를 요구한다는 것뿐. 하루 1회 cron 은 대체로 살아남지만 5~12시간 밀린다. **8/27 에 GH 쪽에서 뭐가 바뀌었는지는 모른다 — 상관관계만 확실하다.**
    - **`post-catchup.yml` 신설 — 자기 cron 이 없다.** 따라잡기 전용 cron 을 만들면 그것도 같이 버려진다. 대신 **그날 살아남아 실제로 도는** `deploy`(하루 4회, 발화율 가장 안정)·`crawl-results`·`uptime` 이 끝에서 호출한다. 하나만 살아남아도 그 사이클이 구제된다.
    - **발동은 `gated=true`**(→ 대상 워크플로 env `HHS_FORCE_GATE=1`). 그래야 수동 실행 면제를 받지 않고 창·중복 검사를 다시 통과해야 게시한다. **사람 수동 실행은 종전대로 무조건 통과**(작업101 의 복구 경로 유지).
    - 🔴 **판정은 게시 게이트와 같은 함수**(`src/lib/post-catchup.ts` ↔ `check-post-cycle`). 조건이 갈리면 발동만 하고 게시는 게이트에 걸려 죽는다 — `post-watchdog` 이 같은 로직을 bash 로 따로 갖고 있다가 2026-08-30 에 실제로 어긋났던 그 실수다. 실행 조회도 `src/scripts/_post-runs.ts` 로 추출해 공유한다.
    - **cron 감축**: `uptime` `7,37`→`7` / `crawl-results` `13,43`→`13`. 요구 **110 → 62회/일**. 배포가 하루 4회뿐이라(작업92) 30분 크롤은 사이트 반영 시점을 앞당기지 못했다.
    - 🔴 **내가 낸 사고**: 잡을 끼워 넣으면서 최상위 **`jobs:` 키를 지웠다.** `deploy`·`uptime`·`crawl-results` 셋이 `Required property is missing: jobs`(HTTP 422)로 실행 불가였는데, **js-yaml 파싱은 20개 파일을 전부 ok 로 통과시켰다** — `jobs:` 가 없어도 문법은 유효하고 최상위 키가 `catchup`/`deploy` 가 될 뿐이다. `workflow_dispatch` 를 실제로 해 보고서야 드러났다. **파싱은 검증이 아니다.** 가드는 YAML 라이브러리 없이 최상위 키를 직접 훑는다(타입 없는 전이 의존성에 가드를 매달면 그게 빠지는 날 가드도 사라진다).
    - 가드 `test:post-catchup` 17건(CI). 되돌려 fail 실증: 30분 cron 복원 / `HHS_FORCE_GATE` 면제 해제 되돌림 / 호출처 하나 제거 / `jobs:` 한 줄 삭제.
    - **라이브 실측**: `deploy` dispatch → `deploy: success` + `catchup/catchup: success`, 판정 로그 "아침 이미 올림 / 저녁 창 밖 / 발동 안 함" 정확. 당일 9/1 아침분은 `gh workflow run instagram-morning.yml` 로 4채널 복구 게시.
    - **증상 오진 주의**: "게시가 안 됐다"를 코드 버그로 먼저 의심하지 말 것. `gh run list --workflow=X` 로 **발화 자체가 있었는지**부터 본다.

105. 🔴 틱톡 0 조회수 — 게시는 완벽히 정상, For You 부적격 조건 둘 제거 (2026-09-01, 커밋 `3c7db21a`·`867c7ca5`)
    - **게시가 정상이라는 걸 이번엔 증명했다.** 옛 `publish_id` 7건(8/24~8/30)을 `status/fetch` 로 재조회 → 전부 `PUBLISH_COMPLETE` + `publicaly_available_post_id` 채워짐. 문서상 그 필드는 *"공개로 게시되고 **모더레이션을 통과**해야만 반환"* 이다. oEmbed 도 200(제목·author 정상). **문제는 게시가 아니라 배포다.**
    - 🔴 **발행 직후에는 그 필드가 비어 있는 게 정상이다**(모더레이션 전). 게시 로그의 `(공개 post ID 미반환)` 을 이상 신호로 읽지 말 것 — 하마터면 그걸 근거로 오진할 뻔했다.
    - **고친 것 둘**: ①`brand_organic_toggle` 을 **한 번도 안 보냈다.** 아웃트로가 매번 "한해설 검색"으로 우리 서비스를 홍보하는데 TikTok 은 **미표기 마케팅 콘텐츠를 For You 피드 부적격**으로 명시한다 → 항상 `true`. ②`is_aigc: true` 가 **상수 고정**이었고, 후킹 이미지 183장이 전부 ChatGPT 생성물이라 뗄 수도 없었다 → **틱톡판 릴스만 AI 사진을 안 쓴다**(`noAiImage` = 날짜별 글로우·각도 그래픽 + 히어로 팀 엠블럼). `is_aigc` 는 `manifest.reelTiktokAigc` 의 사실값에서 읽는다(없으면 `true` — 라벨 누락이 더 나쁘다). **IG·유튜브판 무변경.** 부수로 BGM 시작 오프셋을 날짜로 흔든다(같은 곡 같은 구간이 매일 = 오디오 지문 동일).
    - 🔴 **조회수 API 는 막혔다. 다시 시도하지 말 것.** `video.list`·`user.info.stats` 는 **Display API 제품**에 딸려 오는데 앱 `haeseol` 에 붙은 Products 는 Login Kit + Content Posting API 둘뿐이다(콘솔 실물 확인). **스코프는 개별 체크가 아니라 제품에 딸려 온다.** 허용 밖 스코프를 authorize URL 에 실으면 TikTok 이 "문제가 발생했습니다 · scope" 로 **로그인 자체를 거부** = 재인증 불가. 실제로 그렇게 만들었다가 되돌렸다(`TIKTOK_DISPLAY_SCOPES` + `authorizeScopes()`, `TIKTOK_ENABLE_DISPLAY_API=1` 일 때만 합침). 붙이려면 Create Revision → Display API 추가 → 데모 영상 포함 앱 심사인데, 승인된 `Direct Post` 를 건드리므로 조회수 하나 때문에 돌리지 않는다. `npm run tiktok:stats`·social-stats 코드는 심사 통과하면 플래그만 켜면 동작하도록 남겨 뒀다.
    - **배제된 것**: 계정 제재 아님(앱 계정 상태에 아무 표시 없음 — 사용자 확인) · 계정 비공개 아님(`privacy_level_options` 에 PUBLIC 포함) · 규격 정상(1080x1920·30fps·AAC·15.6s·mean_volume −11.2dB).
    - 가드 `test:tiktok-policy` 10건(CI). 되돌려 fail 실증 4건(`is_aigc` 상수 / `noAiImage` 제거 / `brandOrganicToggle` 제거 / 기본 스코프에 미승인 스코프 혼입).
    - 검증: 틱톡판 릴스 실제 생성 후 ffprobe·첫 프레임 육안(AI 사진 없음, 아스톤 빌라 vs 아스날 엠블럼) · IG판 재생성해 AI 사진 유지 확인 · 현재 토큰으로 `video.list` 호출해 `scope_not_authorized` 안내 경로 실측.
    - **다음 = 코드가 아니라 실험(미완).** 저녁 자동 게시분 영상 파일을 그대로 **폰에서 손으로 업로드**(캡션 한 줄만). 손으로도 0 → 계정 문제(새 계정 판단). 조회수 나옴 → API 게시 경로·라벨 문제(= 이번에 고친 자리). **이 실험 전에는 추가 코드 레버를 쓰지 말 것.**

106. 🔴 같은 콘텐츠가 하루에 3번 게시되고 있었다 + 알림 폭풍 정리 (2026-09-02) — 사용자 신고는 "텔레그램 알림이 너무 많다"였는데, 그 알림들을 따라가니 **삼중 게시**가 나왔다. 자매 프로젝트 fadeby 가 같은 날 아침 고친 구조(`5afacd6`·`5cfdeae`)를 이식했다.
    - **사고 실측**: `2026-09-02` 아침 콘텐츠가 `33543460694`·`33543539711`·`33543566592` **세 실행에서 전부 게시**됐다(캐러셀·릴스·스토리·유튜브 각 3회, 70초 안에). 같은 날 저녁분도 `33471866337`·`33471889552` 두 실행에서 5채널 전부(25초 간격). 유튜브가 중복 업로드를 피드 배포 중단으로 처벌한다는 걸 이미 겪었는데(작업82), 그 상태를 우리 코드가 직접 만들고 있었다.
    - **🔴 원인 = 중복 게이트가 "완료된 GH 실행 이력"만 봤다.** `fetchPostRuns` 가 `status=completed` 로 조회하므로, 따라잡기 호출처 셋(deploy·crawl-results·uptime)이 크론 드리프트로 몇십 초 안에 같이 깨어나면 셋 다 dispatch 하고, 그 시점엔 **아무도 완료되지 않아** 세 실행 전부 게이트를 통과한다. 레이스 창이 실행 시간 전체(~5분)였다.
    - **수정 = 판정 기준을 실행 이력이 아니라 게시 사실로.** `data/post-log.json`(레포 커밋) 에 `날짜|슬롯|채널` 로 기록한다. 채널이 올라간 **그 순간** GitHub Contents API 로 커밋하므로 실행이 중간에 죽어도 남는다(워킹트리 커밋은 안 쓴다 — `git pull --rebase` 가 게시 도중 편성 데이터를 갈아치운다). 키에 슬롯이 반드시 들어간다: 저녁(D)과 다음날 아침(D+1)은 대상 날짜가 같은 게 정상이라 날짜만으로 묶으면 아침이 통째로 막힌다.
    - **🔴 이게 사용자가 요청한 재시도 규칙을 그대로 만든다.** `npm run post:plan` 이 (요청 채널 − 이미 올라간 채널)을 계산해 `HHS_CHANNELS` 로 넘긴다. **부분 실패면 워크플로를 통째로 다시 돌려도 빠진 것만 재시도**하고, 전부 실패면 전부 재시도한다. 남는 게 없으면 미디어 생성부터 통째로 건너뛴다. `-f only=` 는 이제 선택 사항이다.
    - **직렬화도 같이 걸었다** — post-log 가 있어도 세 실행이 **동시에** 읽으면 셋 다 "없다"를 본다. `concurrency: social-post`(아침·저녁 한 그룹, `cancel-in-progress:false`) + `timeout-minutes: 30`. 따라잡기 워크플로에도 `post-catchup` 그룹. 따라잡기 판정에 **진행 중 실행 확인**(`isWorkflowRunning`, 조회 실패는 "돌고 있다"로 봄) 추가.
    - **🔴 따라잡기가 예약을 앞지르고 있었다** — 사이클 창이 열리자마자(저녁 KST 12시) 발동해서, 2026-09-02 저녁분이 **KST 09-01 13:59** 에 나갔다. 예약 cron 은 16:18 이고 목표 게시 창은 18~19시다(그 시간대 조회수가 높다는 운영자 관측). `CATCHUP_EARLIEST_HOUR = { morning: 6, evening: 17 }` = "예약 + 통상 지연" 이 지난 뒤에만 대신 건다.
    - **알림 정리 — 이제 조치가 필요할 때만 온다.**
      - 삭제: `⏭️ 게시 건너뜀`(정상 동작이다) · `🚑 따라잡기 발동`(GH 가 예약을 대량으로 버리는 지금 이건 정상 경로다) · `✅ 편성표가 업데이트되었습니다`(하루 최대 3통, 조치 없음) · `⏳ Vercel 빌드 진행 중` · `✨ AI 관전 포인트` 매일 통지.
      - **`gemini-429` 는 알림 조건에서 뺐다** — 무료 한도가 실측 20요청/일인데 대상이 100경기 넘어 소진이 기본값이다. 넣으면 매일 ⚠️ 가 간다.
      - 게시 결과 보고는 **사이클당 한 통**(`post-log.notified`). 새로 올린 채널이 있거나 아직 안 알렸을 때만 보낸다 — "전부 이미 올라가 있어 건너뛴 재실행" 은 조용하다.
      - 감시견은 **짖는 대신 직접 돌린다**(`post-watchdog.yml` 을 bash → `npm run post:watchdog` 으로 교체). 빠진 채널 없으면 침묵 / 있으면 복구 dispatch(조용히) / 복구를 걸었는데도 여전히 빠져 있으면 **그때만** 한 통. 종전 bash 는 "게시 스텝이 하나라도 success 인가" 만 봐서 **5개 중 3개만 올라간 날을 정상으로 통과**시켰고, 문제를 봐도 "gh workflow run 하세요" 를 사람에게 미뤘다.
    - **분모의 단일 출처** `SLOT_CHANNELS`(아침 4 · 저녁 5 — 아침엔 틱톡 없음, 작업36). 종전엔 워크플로 bash·감시견·따라잡기가 각자 알고 있었다. 아침에 `-f only=tiktok` 을 주면 이제 명시적으로 실패한다(통과시키면 영영 안 올라갈 채널을 감시견이 매일 "빠졌다"고 본다).
    - **`runWithReport` 제거.** 중복 방지가 붙은 진입점은 `runChannel` 하나뿐이어야 한다 — 없는 래퍼를 남겨 두면 새 채널을 붙일 때 그쪽을 부른다(작업76 에서 `postMedia` 를 비공개로 돌린 것과 같은 판단). 가드가 이걸 검사한다.
    - **백필**: 이미 라이브에 올라간 `2026-09-02` 아침·저녁분을 `data/post-log.json` 에 시드했다. 없으면 배포 직후 첫 실행이 또 올린다.
    - 새 가드 `test:post-log` 13건(CI). **다섯 회귀를 각각 되돌려 fail 실증**(concurrency 제거 / 따라잡기 텔레그램 부활 / 중복방지 없는 래퍼 사용 / 하루 한 통 게이트 제거 / 아침 분모에 틱톡 추가). `test:post-catchup` 에 예약 앞지르기 방지 2건 추가.
    - 검증: tsc · ESLint · **전 스위트 통과(종료 코드 기준)** · 빌드 · 워크플로 20개 YAML 파싱 + 최상위 `jobs` 존재 · **실데이터 실측**(아침 09-02 → `skip_all=true` · 릴스만 지웠을 때 `channels=,reel,` · 감시견 복원 후 침묵 · 따라잡기 dry-run 발동 없음 · 429만 있는 날 인사이트 알림 없음).

107. 🔴 CLAUDE.md 가 커져서 클라우드 루틴 두 개가 죽었다 — 2주간 토픽 발행 0건 (2026-09-02) — 사용자가 "이번 주 월요일에 별 말을 안 한 것 같은데"라고 물어서 파이프라인을 열어 봤더니, 발행이 **8월 19일부터 멈춰 있었다.** 마지막 draft PR 은 8/18(#43)이다.
    - **원인은 워크플로가 아니라 문서였다.** claude.ai 루틴은 세션을 시작할 때 `CLAUDE.md` 를 통째로 읽는다. 완료 작업 기록이 135,182자까지 쌓여 파일이 **153,800자**가 되자, 루틴이 **툴 호출 한 번 만에** autocompact 를 3연속 맞고 `Autocompact is thrashing` 으로 중단됐다. 실측 로그(`cse_01Jdq95L9ru1jrLLbgLhcCDm`): `date +%F` 하나 돌린 뒤 76초 만에 첫 compact, 4분 만에 종료.
    - **시점이 정확히 맞는다**: 08-18 195,648바이트 = 마지막 성공 PR / 08-19 217,065바이트 = 19분 돌고 빈손 / 08-20 이후 매일 4~5분 만에 FAILED.
    - **주간 글감 루틴(`trig_01M1GZxh`)도 같은 이유로 08-24·08-31 실패**했다. 8/31 로그를 보면 요일 계산까지 다 끝내고 **`gh issue create` 직전에** 같은 에러로 죽었다. 그래서 이번 주 글감 이슈가 없었다.
    - **🔴 2주 동안 아무도 몰랐던 이유**: 루틴 실패는 **레포 밖 인프라**라 GH Actions 도 텔레그램도 그걸 모른다. `auto-publish-draft` 는 "열린 draft PR 이 없으면 조용히 성공"이라 정상으로 보였다. **초안이 안 올라오면 `RemoteTrigger` 로 `last_run.status` 부터 볼 것**(작업33에 이미 적어 뒀던 교훈인데, 그때는 `last_fired_at` 만 봤고 이번엔 발화는 정상이고 **실행이 실패**하는 경우였다).
    - **수정**: 완료 작업 1~106 을 **`docs/worklog.md`** 로 옮겼다(153,800 → **19,137자**, 내용은 한 글자도 안 버렸고 본문 포함 여부를 검사로 확인). `CLAUDE.md` 에는 **앞으로 유효한 것만** 둔다 — 규칙·하면 안 되는 것·다음 작업.
    - 가드 `test:claude-md-size`(40,000자 한도, CI). **옛 파일을 되돌려 fail 실증**했다. 🔴 `test.yml` `paths` 에 `CLAUDE.md`·`docs/worklog.md` 를 추가해야 한다 — 안 넣으면 **문서만 고친 커밋에서 가드가 안 돌아** 파일이 조용히 다시 불어난다(작업78 의 워크플로 paths 함정과 같은 자리).
    - **큐도 정리했다.** 루틴이 죽어 있던 동안 발행 못 한 8건의 고정일이 전부 과거(8/20~9/01)라 고정 기능이 무의미해져 있었다. 시의성이 급한 순으로 9/02~9/15 화~금 슬롯에 다시 박고 요일을 `date -d` 로 전부 검증했다. `"9월 예고글이라 8월 안에 나가야 한다"` 처럼 날짜를 넘겨 **문구 자체가 틀려진 항목** 둘은 각도를 바로잡았다.
    - **검증**: 수정 후 루틴을 수동 실행(`RemoteTrigger action:run`)해 **compact 없이** 파일 6개를 읽고 오늘 고정건(오타니 9월 복귀)을 정확히 집어 진행하는 것을 확인했다.
    - **교훈: 프로젝트 문서는 무한히 쌓는 곳이 아니다.** 매 세션이 읽는 파일이라 크기가 곧 예산이다. 끝난 일의 서술은 로그로 빼고, 지침 파일에는 앞으로 쓸 것만 남긴다.
    - **복구 검증 중 초안에서 사실 오류 하나를 잡았다.** 첫 PR(#44, 오타니)이 "다저스에는 오타니 외에 김혜성도 있어서 코리안리거 맞대결 편성으로 자주 잡힌다"고 썼는데, MLB StatsAPI 확인 결과 김혜성은 그때 **Reassigned to Minors**(40인 명단엔 있으나 마이너)였다. **우리 로스터 크롤(작업97)이 정확히 이걸 걸러내는데 루틴이 그 파일을 안 보고 있었다.** 근거 없는 SPOTV NOW 요금(9,900/19,900)도 같이 썼는데, 2026-08-03 에도 같은 수치를 "공개 페이지에 없다"는 이유로 안 쓰기로 했던 것이다.
      - 본문은 우리 편성 데이터로 검증되는 문장으로 교체했다(9/02~9/07 다저스 6경기 전부 SPOTV NOW·전부 한국어 해설·대개 11:10 시작). **이런 문장이 우리만 쓸 수 있는 문장이고 사실 오류도 안 난다.**
      - 루틴 프롬프트(`trig_01BDiRqe`)에 규칙 셋을 넣었다: ①`korean-players.json`·`schedule.json` 이 웹 검색보다 우선 ②요금은 공식 페이지로 확인 안 되면 숫자를 빼고 쓴다 ③`docs/worklog.md`·`src/data/*.json` 을 통째로 읽지 말 것(컨텍스트 절약 — 이번 사고의 재발 방지를 프롬프트에도 박았다).
      - 🔴 **자동 발행 파이프라인에는 사실 검사가 없다**(빌드 + 문체 린트뿐, 작업39 에서 사람 검수 게이트를 없앴다). 프롬프트로 줄이는 게 지금 할 수 있는 전부다.

108. 소셜 파이프라인 정리 3회전 + 🔴 감시견이 정오에 저녁을 보던 버그 (2026-09-02 오후) — 작업106·107 직후 같은 코드를 세 번 훑었다. 두 번은 중복 제거, 한 번은 진짜 버그.
    - **🔴 감시견이 정오 점검에서 저녁 사이클을 보고 있었다.** cron `7 3 * * *` 은 KST **12:07** 이고 **아침 사이클 마감**용인데, 판정이 `hour < EVENING_CYCLE_START_HOUR(12) ? morning : evening` 이라 12시가 evening 으로 떨어진다. 저녁 예약(16:18)이 오기도 전에 복구를 걸어 **낮에 내일치를 올려 버린다** — 작업106 에서 따라잡기에 대해 막은 "예약 앞지르기"와 같은 사고를, 감시견에서 다시 만들고 있었다. **옛 bash 판정도 같은 식이었는데 짖기만 해서 안 드러났다**(발동으로 바꾸는 순간 위험이 생긴 것).
      - 경계를 `MORNING_LATEST_HOUR(18)` 로 바꾸고, 복구 발동에 따라잡기와 **같은** `CATCHUP_EARLIEST_HOUR` 를 걸었다. 워크플로는 `github.event.schedule` 로 크론별 사이클을 명시해 유추 자체를 없앴다.
      - 🔴 **이 버그는 코드 리뷰가 아니라 실데이터 실행으로 잡혔다.** dry-run 을 아침·저녁 둘 다 돌려 보다가 정오에 저녁 복구가 걸리는 걸 봤다. 시각 분기는 그 시각에 실제로 돌려 봐야 한다.
    - **텔레그램 전송을 `src/scripts/_telegram.ts` 한 곳으로.** 보고·감시견이 같은 구현을 각자 갖고 있었다. 무성 실패(응답 `ok` 미검사)가 이 레포 단골 함정이라(작업61·78) 창구를 늘리지 않는 게 맞다. 가드가 `api.telegram.org` 직접 호출을 금지한다.
    - **`currentCycle()`**(`post-slot.ts`) — `getKstToday()` 뒤에 `getPostSlot(today)` 를 부르는 곳이 다섯 군데였다. 둘은 항상 같이 쓰이고 순서가 있다. 게이트·채널계획·보고·감시견·대상출력이 **같은 값**을 봐야 중복 방지가 성립하므로 한 곳으로 모았다.
    - **따라잡기가 매번 내던 API 비용 제거.** 이 스크립트는 살아남은 워크플로들이 불러 하루 20회 넘게 도는데, `fetchPostRuns` 가 워크플로당 목록 1회 + **완료 실행마다 jobs 조회 1회**라 한 번에 20건 넘게 때렸다. 거의 모든 호출의 답이 "놓친 것 없음"인데도 그랬다. post-log 와 사이클 창만으로 후보가 없으면 거기서 끝내고, **후보가 있을 때만** 이력을 조회한다. 판정 함수는 그대로라 게이트와 갈릴 여지가 없다. 실측 로그에 `실행 이력 조회 생략` 이 찍힌다.
    - **안 한 것**: 두 게시 워크플로가 82줄 겹치지만 재사용 워크플로로 합치지 않았다. 오늘 이미 크게 손댔고 **오늘 저녁이 새 코드 첫 실전**이라, 그 앞에서 구조를 또 바꾸는 건 이득보다 위험이 크다.
    - 가드 2건 추가(`test:post-log` 16건). 정오 경계를 되돌려 **fail 실증**했다.
    - 검증: tsc · ESLint · **45 스위트 FAIL 0** · 빌드 553페이지 · 워크플로 20개 · **실데이터 5경로 실측**(대상날짜·채널계획·게이트·따라잡기 빠른경로·감시견 3케이스).

109. 황희찬 샬케 글 수동 발행 + 9월 큐 채움 (2026-09-02) — 이슈 #45(복구 후 첫 주간 글감)의 1번이 **9/6 01:30 경기**라 자동 슬롯(9/3~)을 기다릴 수 없어 사람 경로로 냈다.
    - **우리 편성 데이터가 기사를 교차검증했다.** 샬케는 강등 이력이 있어 "바이에른과 코리안 더비"가 성립하는지 의심스러웠는데, `schedule.json` 에 `2026-09-06 01:30 분데스리가 샬케 vs 바이에른 뮌헨 · 쿠팡플레이 · 한국어해설 true` 가 그대로 있었다. 1부가 맞고 중계·해설까지 확정.
    - **글의 중심 사실도 우리 데이터에서 나왔다**: 이번 주 분데스리가 9경기가 전부 쿠팡플레이인데 **한국어 해설은 4경기뿐이고 그 4경기가 전부 코리안리거 경기**(정우영·황희찬+김민재·이재성·설영우). 도르트문트·라이프치히 경기엔 안 붙는다. 이런 문장은 편성을 매일 쌓는 우리만 쓸 수 있고, 웹 검색으로는 안 나온다.
    - 이슈 #45 추천 나머지 4개를 9/16·17·18·22 에 고정 배치(요일 `date -d` 검증). 예비 큐의 `coupang-play-sports-pass` 는 승격되며 **그 줄을 지웠다** — 안 지우면 다음 주에 또 제안된다.
    - **🔴 발행 시점 함정**: draft 브랜치에 커밋을 푸시하면 `pull_request: synchronize` 가 `auto-publish-draft` 를 깨워 **그 자리에서 머지·발행된다.** 오늘 PR #44(오타니)가 내가 정정 커밋을 올리자마자 그렇게 나갔다. 초안을 손보되 발행 시점을 고르고 싶으면 **브랜치에 푸시하지 말고** 로컬에서 고친 뒤 원하는 날 직접 커밋할 것.

110. 🔴 ⭐찜한 팀 + 경기 알림 푸시 (2026-09-03, 커밋 `be06b685`·`4d7db65c`·`434f2797`) — 재방문 장치가 0 이었다. 검색 유입은 매번 새로 이겨야 하는데 편성표는 매일 쓰는 물건이라, 한 번 찜하면 계속 오는 경로를 만들었다.
    - **🔴 경기가 아니라 팀을 찜한다.** 처음엔 경기 찜으로 만들다가 사용자가 "그냥 경기를 찜해봤자 의미가 없잖아"라고 지적해 갈아엎었다. 맞는 지적이다 — 경기는 수명이 하루라 다음 날 사라지고, 재방문 이유가 안 생기며, 푸시를 붙여도 매번 다시 찜해야 한다. **매치 페이지를 색인에서 뺀 것(작업 2026-08-24)과 같은 판단**인데 그걸 UI 에서 그대로 반복할 뻔했다.
    - **화면(푸시 없이도 동작)**: 홈 카드 팀명 양옆 ⭐(엠블럼 바깥, 기존 미러 배치 유지) · **내 팀 다음 경기** 섹션(날짜 탭과 무관하게 7일 편성에서 찾고 카운트다운) · **내 팀만 (N)** 필터 칩(찜이 있을 때만) · `localStorage` 라 **인앱 웹뷰에서도 작동**.
    - **푸시 4종**: 하루 전 예고 / 킥오프 60분 전 / 득점 / 종료. 문구는 사용자가 보낸 네이버 월드컵 화면 레퍼런스를 따랐다(`내일 파주 VS 대구` / `9월 4일 (금) 19:30 · 쿠팡플레이 · 한국어해설`).
    - **구조**: 발송은 Vercel 라우트 `/api/push/dispatch`(구독자·기록이 Blob 에 있고 VAPID 비밀키도 거기에만 있다), GH Actions 는 깨우기만. 깨우는 곳 둘 = `push-notify.yml`(매시 27분) + `crawl-results.yml` 마지막 스텝. **고빈도 cron 금지 가드**(`test:post-catchup`)에 걸리므로 예약은 시간당 1회가 상한이다.
    - **🔴 키 설계**: 찜 키는 `종목|팀명` 이고 **`schedule.json` 표기 그대로** 쓴다. 순위표 표기로 옮기면 alias 다리를 태우게 되고 한 글자 차이로 조용히 안 붙는다(`resultKey` 사고와 같은 자리). 종목을 앞에 두는 건 도시명 공유를 가르기 위한 것(`토론토` MLS vs MLB). 경기 키에는 채널·시각을 안 넣는다(사전방송 때문에 18:15 vs 18:30 으로 갈린다).
    - **🔴 실전 dry-run 이 잡은 버그**: `키움 0-0 SSG · 1회초` — **0-0 짜리 득점 알림**이 나갔다. 그 경기를 처음 보는 실행은 기준선이 비어 있어 `totalGoals("0-0") = 0 > -1` 이 성립한다. 종전 가드는 *시작 전* 0-0 만 막고 *진행 중 첫 조회* 는 통과시켰다. **코드 리뷰가 아니라 실데이터 실행으로 잡혔다.**
    - **🔴 `CLAUDE.md` 의 배포 서술이 틀려 있었다.** "main 푸시 시 자동 프로덕션 배포"라고 적혀 있는데 `vercel.json` 은 `git.deploymentEnabled: false` 고 실제로는 `deploy.yml` 이 Deploy Hook 으로 하루 4번만 배포한다. 이것 때문에 푸시해 놓고 라이브에 안 뜨는 걸 한참 확인했다. 즉시 배포 = `gh workflow run deploy.yml`. **그리고 그 워크플로는 훅만 쏘고 끝나므로, 워크플로 성공 ≠ 배포 완료다**(Vercel 빌드는 그 뒤 비동기).
    - **`/code-review` 가 10건을 잡았고 전부 고쳤다.**
      - 🔴 **HIGH — 알림이 배포 시점에 구워진 JSON 을 읽고 있었다.** `haeseol.com/results.json` 은 `public/` 정적 자산이라 하루 4번 배포까지 얼어붙는다. 20:15 에 끝난 경기를 20:13 크롤이 커밋해도 dispatch 는 18:10 배포본을 봐서 아직 `scheduled` 다 — 종료 알림 최대 6시간 지연, **득점 알림은 사실상 영영 안 맞는다.** `cache:"no-store"` 는 Next Data Cache 만 끄지 CDN 이 든 배포본을 못 바꾼다. → **레포 raw** 를 1순위, 배포본을 폴백으로.
      - MEDIUM: 구독자 0명일 때 조기 반환해 발송기록을 안 남겨, 첫 구독자가 최대 36시간 전 알림을 한꺼번에 받는 문제 / 한 경기의 모든 알림이 같은 `tag` 인데 `renotify` 가 없어 **킥오프 이후 득점 알림이 전부 무음**이던 문제 / 구독 버튼이 한 화면에 둘인데 상태를 서로 몰라 한쪽에서 켜도 다른 쪽이 계속 버튼을 띄우던 문제.
      - LOW: `follows` 없는 블롭 1건이 `shouldReceive` 에서 던져 **전 구독자 발송을 멈출** 수 있던 것 / 하루 전 창(1시간)이 발화 주기와 같아 예약 하나 유실 시 예고가 영구 소실되던 것 / 취소·연기 경기에 "곧 시작"이 나가던 것 / 상한 60팀에서 `slice(0,MAX)` 가 **방금 누른 키를** 잘라 무반응 클릭이 되던 것 / 두 워크플로 동시 실행 시 로그 통째 덮어쓰기 / 찜 없는 사람에게 마운트 직후 불필요한 리렌더.
      - 내가 따로 잡은 둘: `opponentOf` 가 생 문자열 비교라 **팀명 뒤 공백이면 상대로 홈 팀 이름이 뜨던 것**(순수 함수로 빼서 키 비교 + 가드), `MyTeamsSection` 기준 시각이 마운트에 얼어붙어 다음 경기로 안 넘어가던 것.
    - 🔴 **인앱 웹뷰에서는 푸시 구독이 안 걸린다.** 유입의 81%가 네이버인데 네이버 앱에서 검색해 들어오면 인앱 웹뷰다. 구독 전환 가정을 3%가 아니라 **1~1.5%** 로 봐야 한다. 찜 UI 자체(localStorage)는 인앱에서도 작동하므로, 찜이 푸시보다 도달 범위가 넓은 쪽이다.
    - 가드: `test:follows` 22건 · `test:push-notify` 24건(CI). **되돌려 fail 실증 2건**(`opponentOf` 생 비교 / `savePushLog` 를 발송 뒤로).
    - 검증: **전체 47스위트 FAIL 0**(종료 코드) · tsc · ESLint · 빌드 · **라우트 13개 로컬↔라이브 상태코드 일치** · 사이트맵 249 · robots `/match` 차단 유지 · 광고 슬롯 파리티 · **라이브 실데이터 dry-run**.
    - 시안첩(찜 11안 · 알림 11안)을 만들어 사용자 선택 대기 중. 다음 세션은 `docs/next-session.md` 부터.

111. 🔴 iOS 에서 찜이 안 눌리고 알림 자리가 비어 있던 것 (2026-09-04, 커밋 `bf96e662`) — 사용자 신고: "어제 찜 다 했는데 반영이 안 되고, 푸시도 안 오고, 알림받기도 안 보인다". **증상 셋의 원인이 전부 달랐다.**
    - **🔴 원인 1 — ⭐별 히트영역이 26px 이었다.** 아이콘 18px + `-m-1 p-1`. 그 아래 매치 페이지로 가는 **카드 전체 링크가 z-0 으로 깔려 있어서**, 손가락이 조금만 빗나가면 별이 아니라 **페이지 이동**이 일어난다. 화면이 바뀌니 사람은 찜한 줄 알고 다음 날 "반영이 안 됐다"가 된다. **마우스로는 거의 안 나는 증상이라 PC 확인만으로는 영영 못 잡는다.** iOS 최소 권장치 44px 로 넓혔다 — `after:inset-[-13px]` 로 레이아웃은 그대로 두고 히트영역만. 넓힌 영역이 팀명을 덮지만 팀명은 `pointer-events-none` 이라 그 아래 있는 건 카드 링크뿐이고, 카드 어디를 눌러도 매치로 가므로 잃는 게 없다.
    - **🔴 원인 2 — 푸시 미지원 환경에서 컴포넌트가 아무 표시 없이 통째로 사라졌다.** iOS 사파리는 **홈 화면에 추가해야 `PushManager` 가 생긴다** — "못 쓰는 환경"이 아니라 **한 단계가 남은 환경**인데 `return null` 이라 사용자가 알 방법이 없었다. 이유를 셋으로 가른다: iOS 미설치(공유 → 홈 화면에 추가) / 인앱 웹뷰(사파리·크롬으로 열기) / 그 외(종전대로 숨김). **VAPID 미설정만 조용히 숨는다** — 그건 셋업 문제라 사용자에게 보일 게 없다. iPadOS 는 UA 가 `Macintosh` 라 `maxTouchPoints` 로 가른다.
    - **원인 3 — 그 아이폰은 구독을 만든 적이 없다.** 서버 구독 2건은 전부 다른 기기에서 온 것이고, 그래서 찜 목록이 `["야구|KT"]` 하나뿐이었다. **찜은 `localStorage` 라 기기 간에 안 따라간다** — 이건 설계이고, 계정을 만들지 않는 한 안 바뀐다.
    - **토글 대기 문구 "잠시만" → "적용중"**(사용자 지시).
    - **🔴 안 도는 가드 4개를 찾았다.** `test:push-toggle` · `test:push-live` · `test:font-mixing` · `test:workflow-yaml` 이 `package.json` 과 `CLAUDE.md` 에 가드로 적혀 있으면서 **`test.yml` 에는 없었다** — 만들고 한 번도 안 돌았다. `test:safety-filter` 가 정확히 같은 이유로 방치됐던 전례가 있다(작업99). CI 에 넣었다. **안 도는 가드는 없는 가드다.**
    - **`push-live.yml` 은 예약으로 한 번도 발화하지 않았다.** 크론 4개(KST 08:05·12:05·17:05·22:05) 전부. 수동(`-f minutes=3`)으로는 정상 — `감시 대상 팀 1개 · 대상 경기 6건 · 크롤 리그 1개 [kbo]` → `변화 감지: 2026-09-03|KT|한화 종료 → dispatch(live)`. 같은 날 `push-notify`(매시 27분)는 3회, `crawl-results`(매시 13·43분)는 4회만 돌았다. **GH 예약 발화 유실이 여전하다**(작업104 와 같은 자리). 미해결.
    - 검증: `test:push-toggle` 8건(신규 2 포함) FAIL 0 · CI 전체 초록(8분) · 빌드 · **프로덕션 실측** — `inset:-13px`(CSS) · `적용중` 1 / `잠시만` 0 · `홈 화면에 추가` · `touch-manipulation` 이 라이브 번들에 실제로 박힌 것까지 확인.

112. 주간 글감 큐 세팅 + 불법중계 차단 후속글 발행 (2026-09-07, 커밋 `6e31ea13`) — 이슈 #49 추천 5개를 큐에 박고, 그중 하나를 예정일보다 일주일 당겨 수동 발행했다.
    - **배치**: 9/14(월·수동) 불법중계 대안 · 9/23 KBO 포스트시즌 · 9/24 MLB 포스트시즌 · 9/25 APBC · 9/29 쿠팡 1000만. 요일은 `TZ=Asia/Seoul date -d` 로 전수 검증. 각 줄에 **기발행글 대비 각도 가르기 주석**을 같이 적었다(KBO 는 9/03 와일드카드글, MLB 는 9/04 레이스글, 쿠팡은 9/22 스포츠패스글과 소재가 겹친다).
    - **🔴 9/14 항목을 9/07 로 당겼다.** 근거 기사가 9/2·9/4 인데 일주일 더 묵히면 시의성이 죽는다. 봇 추천 날짜를 그대로 따르면 이런 게 걸러지지 않는다 — **추천 배치는 슬롯 빈자리 기준이지 기사 신선도 기준이 아니다.** 9/14 슬롯은 비워 뒀다.
    - **글**: `sports-legal-streaming-alternatives-2026`. 헤럴드경제 9/2 단독(기자 확인 28곳 · 한 사이트 7월 78만명 · 이강인 경기일 8/24 33만명)과 문체부 5월말~7월말 긴급차단 76건(중 26건이 재차단)이 뼈대. **요금은 기사 숫자를 그대로 안 쓰고 교차확인했다** — 기사의 "쿠팡플레이 19,300원"은 일반 회원가고 **와우 회원은 12,400원**(2026-06 인상, 쿠팡 보도자료). 이 차이가 글의 핵심 논지라 확인 안 했으면 글이 틀렸다.
    - **불법 사이트 이름·접속 경로는 싣지 않는다.** 우회로 안내가 되는 순간 글의 목적과 반대가 된다.
    - 우리 데이터로 각도를 잡았다: 7일 211경기 중 KBO 는 티빙 외에 KBS N·SPOTV·SPOTV2·SBS Sports·MBC SPORTS+ 다섯 채널에 흩어져 있어 **유료방송 가입자는 추가 결제가 없다**. 한국어 해설 확인은 134/211.
    - **🔴 `statistics/categories/{id}/seasons` 로 네이버 categoryId 를 판별하지 말 것 (2026-09-07 실측).** 이제 **아무 id 에나 200 + 빈 seasons** 를 준다(`bogusxyz123` 도 200). 종전 미지원 판정이 전부 이 엔드포인트의 400 을 근거로 삼았는데 그 방법이 죽었다. 대신 **실제 경기가 있는 날짜창으로 `/schedule/games?categoryId=`** 를 던져 `result` 유무로 가른다.
    - 편성에 새로 들어온 **UEFA 유스리그**(U19, SPOTV NOW)를 `KNOWN_UNSUPPORTED` 에 추가. 9/08~9/11 창으로 후보 5개(`uefayouthleague`·`youthleague`·`uefayl`·`uclyouth`·`uefa_youth`) 전부 result 없음, 같은 창에서 `champs` 는 18경기. **`test:league-coverage` 가 이걸로 빨개져 있었다** — 코드 변경 없이 데이터만 바뀌어 실패하는 유일한 가드라, 커밋 전 전체 검증을 안 돌렸으면 CI 를 빨간 채로 밀 뻔했다.
    - 검증: tsc 0 · ESLint 0 · **CI 유닛 51종 종료코드 전수 확인**(FAIL 0) · `lint:guides` 신규 글 오류 0 · `next build` 성공 · 새 글이 프리렌더·사이트맵에 들어간 것 확인 · GH `test.yml` 초록.

113. 🔴 편성 크롤이 나흘째 죽어 있었는데 워크플로는 초록이었다 (2026-09-09, 커밋 `b3305399`) — 사용자 신고는 "오늘꺼 안 올라갔다"는 텔레그램 저녁 게시 실패 알림 하나였다. **거기서 시작해 서로 다른 원인 셋이 나왔고, 신고된 것은 그중 제일 작은 것이었다.**
    - **신고된 것 = 인스타 캐러셀 미게시.** `/media` 컨테이너 생성이 `code:-1 / error_subcode:2207032 "Fatal" / is_transient:false` 로 실패. 2207032 는 `RETRYABLE_CONTAINER_CODES`(컨테이너 status 경로)에 **이미 있었는데** `isRetryableMediaCreate`(미디어 생성 경로)가 그 배열을 안 봐서 재시도 0회로 즉사했다. 🔴 **같은 Meta 코드가 경로에 따라 다르게 분류되면 안 된다** — 두 경로가 한 코드표를 쓰도록 통합했다. 규격 위반(`PERMANENT_CONTAINER_CODES`)은 `is_transient` 가 뭐라 오든 즉시 실패로 남겼다(못 올릴 파일에 10분을 쓰지 않는다).
    - **진짜 큰 것 = `schedule.json` 이 2026-09-05 이후 한 번도 갱신되지 않았다.** 쿠팡플레이가 9/12 편성에 팀명 `null` 을 내려줬고 `trimNames` 의 `s.homeTeam.trim()` 이 `TypeError: Cannot read properties of null (reading 'trim')` 로 던져 **crawl.ts 가 7일치를 통째로 잃고 죽었다.** 🔴 **타입이 `string` 이라고 값이 문자열인 건 아니다** — 외부 API 응답을 그대로 담는 자리엔 null 이 온다. `trimNames` 를 null 안전하게 고쳐 그 행만 빈 문자열로 떨어뜨리면 `crawlAll` 의 기존 `.filter((s) => s.homeTeam && s.awayTeam)` 이 걷어낸다. 한 행 때문에 7일치를 잃지 않는다.
    - 🔴 **아무도 못 본 이유 = 파이프가 종료코드를 삼켰다.** `npm run crawl 2>&1 | tee crawl.log` 는 파이프라인 종료코드가 **tee 의 것**이라 `process.exit(1)` 이 사라진다. 편성이 안 바뀌니 커밋도 안 생겨 `updated=true` 조건에 매달린 기존 알림 셋(배포 실패·계정 차단·위생 가드)에 **하나도 안 걸렸다.** 하루 3회 × 나흘 = 12번을 초록으로 끝냈다.
      - 고침: `set -o pipefail` + 크롤 실패 전용 텔레그램 + `exit 1` 로 잡 결과에 반영(초록이면 `gh run list` 로 훑어도 또 못 본다).
      - 가드 `npm run test:workflow-pipe` 신설(CI 배선). 워크플로를 실제 파서로 읽어 **npm/node 를 파이프로 넘기는 블록에 pipefail 이 있는지** 본다. 같은 스캔이 `pro-downgrade-reminder.yml` 의 `set -uo pipefail` + `echo "$out" | grep -q` 조합도 잡아냈다 — SIGPIPE(141)가 pipefail 로 올라와 **404 인데 정상 분기로 새던** 자리다. 파일 판정으로 바꿨다.
      - 🔴 가드를 "`grep -q` 파이프 전면 금지"로 넓혔더니 무해한 곳까지 걸렸다. **pipefail 이 켜진 블록에 한해서만** 막는다 — 오탐이 나는 가드는 결국 무시된다.
    - **부수 피해 = 쇼츠 제목 중복.** 경기 0 인 날엔 후킹 재료가 없어 폴백으로 떨어지는데, 폴백의 슬롯 구분자가 **'오늘/내일' 앞머리 하나뿐**이었고 그 말을 슬롯이 아니라 게시 시점 기준으로 바꾸면서(2026-08-29, 작업104) 조용히 사라져 있었다. 크롤이 죽어 빈 날짜가 생기자 아침·저녁 제목이 글자까지 같아졌다 — **유튜브 피드 배포를 끊었던 그 중복 신호**(작업82). 폴백에 슬롯별 꼬리를 넣고 `test:shorts-title` 이 폴백 경로까지 검사하게 했다. 🔴 **구분자를 한 개만 두면 다른 이유로 그걸 건드릴 때 중복 방지가 조용히 꺼진다.**
    - **복구**: `gh workflow run crawl.yml` → 205건 · 9/09~9/15 · 9/12 도 49건 정상 · Vercel READY · 라이브 `schedule.json` `lastUpdated 2026-09-09T09:41:58Z` 확인. 캐러셀은 `instagram.yml` 통째 재실행으로 빠진 것만 올라감(`Media ID 18097139882077029`, 6장) → 저녁 5/5 완료.
    - **관측할 것**: ①`gh run list --workflow=crawl.yml` 에 빨간 게 생기면 그게 정상이다(종전엔 실패가 초록으로 숨었다) ②쿠팡플레이 null 팀명이 계속 오는지 — 오면 그 행만 빠지므로 화면은 정상이지만 그 경기는 안 보인다 ③빈 날짜가 생겨도 아침·저녁 제목이 갈리는지.
    - 검증: tsc 0 · **459 tests pass** · ESLint 0 · `next build` 성공 · GH `test.yml` 초록 · 라이브 200.

114. 🔴 Vercel Pro→Hobby 강등 검토 — CPU 는 잡았고 FOT 가 막는다 (2026-09-10, 커밋 `5332febf`·`241ce76c`) — 사용자가 "다운그레이드해야 한다고 와서" 가부를 물었다. 확인해 보니 플랜은 이미 **Pro**(2026-08-18 잠금 사고 다음 날 승격, `$20 + 부가세 $2`, 사용량 초과 청구 $0)였고 강등 요구의 근거는 계정에 없었다.
    - **🔴 계량기가 둘이고 서로 무관하다.** `Active CPU`(렌더가 태우는 CPU, 한도 4 CPU-hr)와 `Fast Origin Transfer`(응답 바이트, 한도 10GB). **2026-08-18 에 실제로 계정을 잠근 건 FOT** 다. CPU 를 아무리 줄여도 FOT 는 1바이트도 안 준다 — 렌더 횟수도 응답 크기도 그대로이기 때문. 이걸 헷갈려 "CPU 고쳤으니 내려도 된다"고 답할 뻔했다.
    - **CPU 원인 = 로더에 메모이제이션이 없었다.** Observability 실측으로 `/team/*` 하나가 계정 Active CPU 의 **71.8%**, 렌더당 **860ms**. 팀 페이지 한 장이 `loadScheduleData()` 를 **4번**(`generateStaticParams`·`generateMetadata` 2회·본문 2회) 부르고 그때마다 `schedule.json`+`worldcup.json` 을 다시 읽어 파싱·dedupe·엠블럼 매핑을 처음부터 했다. 거기에 `results-archive.json` **2.35MB** 파싱이 얹혔다. `server-data.ts` 로더 5개 + 팀·매치·리그 페이지의 팀 색인을 캐시했다. 캐시가 안전한 근거 = `public/*.json` 은 배포 번들 안 파일이라 그 배포 수명 동안 불변이고 갱신은 새 배포로만 들어온다(`git.deploymentEnabled:false`). `next dev` 에서는 캐시하지 않는다.
    - **출력 불변 증명**: 패치 전 빌드로 HTML 26장을 떠 두고 패치 후와 `cmp` — **26/26 바이트 동일**(총 7,884,084 B). 홈·팀 7·리그 3·플랫폼 2·순위 3·종목 2·`rss.xml`·`llms-full.txt` 포함. 빌드 렌더 구간(수집+생성, 440장) **49.5s → 13.2s(-73.3%)**, 같은 구간 컴파일은 22.9→22.4 로 불변. Active CPU 환산 **7.75 → 2.5~3.5 CPU-hr/월**.
    - **🔴 FOT 는 줄일 방법이 없다(전부 짚어 봤다).** ①**배포 탓 아님** — 시간별 ISR 읽기가 하루 종일 2~20MB 로 고르고 배포 시각(KST 00·06·12·18)에 봉우리가 없다. 배포를 줄여도 안 준다. ②**페이로드가 데이터 복사본이 아니다** — `FilteredScheduleView` 가 **서버 컴포넌트**라 flight 안에 `koreanCommentary` 0건·`homeEmblem` 0건·`className` 2,763건, 즉 **렌더된 엘리먼트 트리**다. Next 가 HTML+flight 두 벌을 내는 구조라 잘라낼 잉여가 아니다. ③**`/match/` 는 이미 robots 로 막혀 있고 낭비도 아니다** — 실측 트래픽의 **98%가 사람**(봇 2%). ④**봇도 못 줄인다** — Yeti 가 4일에 URL 188개를 1,469회(URL당 7.8회) 긁지만 평균 3.9분에 1회라 `Crawl-delay` 로는 총량이 안 준다. 남은 건 **카드를 덜 그리는 것**뿐이고 그건 화면이 바뀐다(사용자가 기능 변경을 금지).
    - **부가 실측**: 봇이 CPU 의 **54%**(네이버 Yeti 43.4% · bingbot 4.3% · PerplexityBot 2.8% · PetalBot 2.2% · YandexBot 1.7%). `path_type` 은 91.4%가 `background_func`. FOT 내역 = ISR 읽기 65% · 함수 25% · ISR 쓰기 11% · `/api/emblem` **1.7%**(이미지는 원인이 아니다).
    - **`npm run usage` 신설**(`src/scripts/vercel-usage.ts`). `vercel` CLI 에 usage 명령이 없어 Observability API 로 직접 뽑는다. 🔴 **Windows 는 CLI 토큰이 두 군데** 있고 `Roaming/com.vercel.cli/Data/auth.json` 은 만료본이라 그걸 읽으면 `403 invalidToken` 인데 **CLI 자체는 멀쩡히 동작해** 한참 헤맸다 — 살아 있는 건 `Roaming/xdg.data/com.vercel.cli/auth.json`. 🔴 **Observability 쿼리는 팀당 하루 500회**고 이 스크립트 1회가 70~90회를 쓴다. 넘기면 429 가 오는데 **그걸 0 으로 삼키면 "사용량이 줄었다"는 정반대 결론이 난다**(그날 실제로 전 지표가 0 으로 돌아왔다) — 그래서 429 는 재시도 없이 즉시 실패시키고 리셋 시각을 찍는다. 408(`query_timeout`)은 4일씩 쪼개고 재시도하되 **실패한 조각 수를 경고로 같이 낸다.**
    - **강등 전 준비**: Vercel 문서가 *"Pro teams will need to manually transfer any connected Stores and/or Domains"* 를 명시하고 한해설엔 둘 다 있다(Blob `hanhaeseol-push`, `haeseol.com`). 백업을 `_backup\`(레포 밖 — `hanhaeseol` 은 public)에 떴다: 푸시 구독 **3건** 전체(endpoint+p256dh+auth+follows, CLAUDE.md 의 2명에서 늘었다) · `.env.local` 사본 · Vercel 환경변수. 🔴 `NEXT_PUBLIC_DONATE_*` 6개와 `ADMIN_KEY` 는 Vercel 에만 있고 민감 표시라 `vercel env pull` 로 **못 읽어온다**(강등으로 지워지진 않는다 — 팀·프로젝트 삭제 때만).
    - **관측할 것**: `npm run usage` 로 일자별 Active CPU. 배포가 2026-09-10 16:56 KST 라 온전한 하루치는 9/11 이고 그 값은 9/12 에 다 찬다. **0.08~0.11 CPU-hr/일**이면 CPU 관문 통과 확정, 0.2 이상이면 패치가 실전에서 안 먹은 것(콜드스타트 비중 30.7%부터 볼 것).
    - 검증: tsc 0 · ESLint 0 · **가드 53종 전수 통과** · `next build` 성공 · CI `test.yml` 초록 · `deploy.yml` 성공 · `uptime.yml` 로 3사이트 200 확인.

115. 🔴 SEO 노출 확장 + Vercel Hobby 강등 완료 (2026-09-14, 커밋 `6feceb82`·`25b8d142`·`87893b8b`) — 월요일 글감 처리로 시작해 "가이드가 SEO 에 도움 되나"를 네이버 SERP 로 실측했고, 빈 쿼리 자리를 채우는 데까지 갔다.
    - **글감**: 이슈 #54 추천 5개 승인. `kbo-draft-2026-broadcast` 수동 발행(이투데이·굿경제 교차확인), 나머지 4편 `(고정: 9/30·10/01·10/02·10/06)`.
    - **가이드 판정(curl SERP)**: 가이드 타깃 쿼리 15개에서 개별 글 노출 0, 9월 글은 개별 색인 전, 허브 페이지에서 `/guide/*` 로 가는 링크 0. 뜨는 건 리그·플랫폼 허브(`쿠팡플레이 편성표` 웹문서 1위). 빈 쿼리 = `오늘 축구 중계`·`해외축구 중계 일정`·`챔피언스리그 중계`·`프로배구 중계`·`프로농구 중계`.
    - **배포(`25b8d142`)**: 종목 페이지 **개막 전 공개**(`sport-seo.ts` `preseason` — 개막 60일 전 ~ 개막 후 14일, 확인된 개막일·중계만) · `/league/v-league` 신설 · 축구 제목 `오늘 축구 중계` · 편성 0건 리그에 `emptyLeadNote` · `LEAGUE_SEO.match` 에 `ACL`·`K리그` 추가(AFC 챔스 12경기·K리그1 4경기가 리그 페이지에서 통째로 빠져 있었다).
    - 🔴 **틀린 중계사 정정**: UCL·UEL 이 "쿠팡플레이(·tvN)" 로, KBL 이 "티빙·SBS·KBS N" 으로 적혀 있었다. 실제 UCL·UEL = SPOTV NOW(2026-27 이 SPOTV 계약 마지막 시즌), KBL = CJ ENM(tvN SPORTS·티빙, 2027-28 까지).
    - 🔴 **원천 누락 둘(미해결)**: UCL 은 SPOTV NOW 공개 편성 API 에 없다(9/15~10/01 0건). 아시안게임은 `typeName` 에 대회명이 들어와 크롤러가 버린다.
    - 🔴 **커밋 이력 사고**: 다른 세션의 `sync-all.ps1` 이 커밋 전 변경 8파일을 `25b8d142 Ready Check 사업부 안내 HTML 작성` 이름으로 쓸어 가 푸시했다. 내용은 온전하다.
    - **Vercel**: 화니가 대시보드에서 Hobby 로 강등. 직후 사이트 3곳 200 · `push-notify dry` ok(구독 3) · Deploy Hook 201. 🔴 `npm run usage` 가 Observability 402 를 0 으로 채워 **전 지표 0% ✅** 를 찍었다 → 402/403 이면 멈추게 수정(`87893b8b`). Hobby 에서 되는 `v2/usage?type=requests` 30일 대역폭 11.46GB → FOT 추정 5~7GB(확정은 대시보드).
    - 검증: tsc 0 · `test:sport-seo`·`answer-lead`·`seo-meta`·`sitemap-consistency` 통과 · `next build` 성공(sport 4장 프리렌더) · 라이브 200 · IndexNow 268 URL. `test:league-coverage` 는 `Campeones Cup` 데이터 유입분으로 빨갛다(이번 변경 무관).

116. 2026 아시안게임 허브 + CI 복구 (2026-09-14, 커밋 `40438d7c`) — Hobby 유지 결정(B안) 뒤 "월드컵처럼 다 만들어, 메달 순위표도" 지시.
    - **대시보드 실측이 추정을 뒤집었다**: 30일 FOT **10/10GB** · Active CPU **8h33m/4h**(패치 전 기간 포함) · ISR Writes **244,795/200,000**. 내가 `v2/usage` 대역폭으로 낸 "FOT 5~7GB" 는 틀렸다. Hobby 에선 대시보드만 믿을 것.
    - **원천**: 일반 리그 API 에 아시안게임 없음(후보 전부 400). olympic 앱 번들 chunk 에서 `/olympic/{eventName}/countries·games·disciplines` 를 찾았다. `pageSize`(not `size`) · `koreaPlayer` 필터(첫 실행 502건 122KB → 15건 8.2KB) · 메달 0개면 `rankOrder` 전부 1 이라 재정렬.
    - **설계(FOT·ISR 한도 회피)**: `/asian-games` 1장, 매치 페이지·국기 이미지 없음, 서버는 배포본 JSON 으로 렌더·브라우저는 GitHub raw 로 갱신. 홈 `AsianGamesBanner`(D-day→개최 중→최종 순위, 10/06 자동 숨김) · PIL 생성 히어로/OG.
    - **SPOTV NOW 크롤러**: 종합대회 행은 `typeName`=대회명·`leagueName`=종목이라 전부 버려지고 있었다 → 고쳐서 편성 23경기 수집.
    - **CI**: `league-coverage` 에 `Campeones Cup`·`아이치·나고야 아시안게임` 미지원 명시(후보 id 400, 대조군 `mls` 16경기). `test.yml` 초록 복귀.
    - 검증: tsc 0 · 가드 11종 통과(`asian-games` 신설) · build 성공(`/asian-games` 정적 68KB) · 편성 재크롤 후 라이브 200·중계 23건·홈 배너 · IndexNow 270.
    - **후속(같은 날, 커밋 `b5d519e6`·`11886433`)**: ①"모든 한국 일정 들어갔나" 질문으로 전 기간 4,929경기를 대조 → 크롤 범위가 8일뿐이었고 `pageSize=300` 이 300건 넘는 9일치를 잘랐다. 전 기간 + `page` 순회로 116건(네이버 `koreaPlayer` 전수와 일치). `isKorean=Y` 는 네이버가 무시한다. ②화니 결정으로 **페이지를 한국 전 종목 전용**으로: 다른 나라 중계 목록 제거(메인 편성표 몫), 한국 경기에 SPOTV NOW 뱃지(`broadcastKey`), 제목 "한국 경기 일정·메달 순위". HTML 163→143KB.
    - 남은 확인: 개인 종목(수영·양궁·펜싱·태권도)은 `koreaPlayer` 미표시라 아직 없다 — 9/19 개막 후 재확인.

117. 토스쇼핑 쉐어링크 지면 구현 (2026-09-14) — Open API 사용 승인 통보 뒤 "정확한 스펙 확인하고 PC·모바일 시안" 요청 → 추천안대로 구현.
    - **스펙 정정**: 쉐어링크에는 **광고 소재 규격이 없다.** 애드핏 같은 배너·iframe·스크립트가 아니라 서버 대 서버 JSON API 하나이고, 주는 건 상품명·가격·정가·할인율·썸네일 URL·리뷰·품절·마감시각 + 추적 링크(`shortUrl`)뿐이다. 지면 크기는 우리가 정한다. 문서에 썸네일 픽셀 규격도 없다.
    - **규격 역할을 하는 건 운영정책이다**(`sharelink-docs.toss.im/llms-full.txt`): ①이미지 URL 외부 직접 표시·추천영역 썸네일 반복 노출·여러 상품 자동 연동·API 데이터로 별도 상품 DB = **전부 사전 확인 대상** ②"가격을 DB 에 쌓아 이커머스처럼 나열·전시하는 **커머스형 웹사이트는 승인되지 않는다**" ③플로팅 배너·자동실행 금지 ④대가성 문구는 상품 소개와 **같은 화면**에(`#ad`·`제휴 링크`만 쓰는 건 위반) ⑤10rps·조회 10,000/일·링크 10,000/일 ⑥출발지 IP 사전 등록.
    - **시안 4개를 아티팩트로 내고 화니가 D+A 채택**: D=가이드 본문 문맥형 1개(정책이 허용한다고 명시한 형태), A=홈 편성표 한 줄 띠. B(썸네일 카드 3개)는 사전 확인 전까지 보류, C(사이드 세로)는 모바일 유입이라 단독 의미 없음.
    - **구현**: `src/lib/affiliate/`(화면 쪽, `src/lib/toss/` API 클라이언트와 분리 — `test:toss` 가 `src/app` 에서의 import 를 막는다) · `toss-picks.ts`(타입·대가성 문구 상수·낡음 판정) · `embed.ts`(`:::toss <key>:::` 마커를 marked **뒤**에 치환, Tailwind 스캔 범위 밖이라 인라인 style) · `TossDealStrip.tsx`(홈) · `src/data/toss-picks.json`(빈 상태 = 아무것도 안 뜸) · `toss:pick`·`toss:refresh` 스크립트.
    - 🔴 **이미지를 한 장도 안 쓴다** — 위 사전 확인 4항목을 전부 비켜가는 유일한 방법. 저장 스키마에 이미지 필드 자체를 두지 않았다.
    - 🔴 **가격은 빌드 시점 스냅샷**이라 `checkedAt` 14일 초과면 화면이 **가격만 숨긴다**(표시광고법). 되감는 건 `toss:refresh` 뿐. 품절·마감은 저장소에서 삭제.
    - **가드 `test:toss-picks`(CI 등록)**: 대가성 문구 원문·전 지면 문구 존재·이미지 금지·`productUrl` 금지·`rel=sponsored`·fixed/sticky 금지·지면당 1개·낡은 가격 숨김·마커 잔존 금지·저장소 스키마. 🔴 **첫 실행에서 실제 결함을 잡았다** — 마커 정규식이 키를 `[a-z0-9-]+` 로 좁혀서 오타·한글 키면 패턴에 안 걸려 `:::toss 어쩌구:::` 가 본문에 그대로 찍혔다. `[^:\s]+` 로 넓혀 잡은 뒤 저장소에 없으면 지우는 방식으로 수정.
    - 검증: tsc 0(기존 js-yaml 타입 2건은 로컬 미설치분) · `test:toss`·`test:toss-picks` 통과 · `next build` 성공 · 더미 상품으로 카드 렌더·낡은 가격 숨김 실측.
    - **자격증명 PC 3대 공유(같은 날 추가)**: `.env` 는 gitignore 라 PC 마다 손으로 붙여넣어야 했다 → `src/lib/env/shared-env.ts` 가 `.env` 다음에 OneDrive `hwanee solutions\_secrets\hwanee.env` 를 읽어 **빈 변수만** 채운다(이 PC `.env`·CI Secrets 가 우선). 토스 스크립트 4개를 `dotenv/config` 에서 이 로더로 교체. `npm run secrets`(상태·값은 마스킹) / `secrets:push`(이 PC .env → 공용, 기존 키 보존 병합). 후보 경로는 `HWANEE_SECRETS_FILE` → `HWANEE_SECRETS_DIR` → `%OneDrive%` 계열 → 홈의 `OneDrive*` 훑기(회사 계정은 폴더명에 조직명이 붙는다). 가드 `test:shared-env` = 레포 안 경로 금지(public 레포) + 값 로그 금지 + 토스 스크립트의 `dotenv/config` 직접 사용 금지. **실측 검증**: `.env` 를 치우고 돌려 공용 파일만으로 세 키가 채워지는 것 확인(= 다른 PC 상황).
    - ✅ **연동 실호출 성공 (2026-09-14)**: 출발지 IP `115.95.74.147` 등록 → 토큰 발급 · 카테고리 16개 · 베스트 상품 3건 조회. 🔴 **다른 PC 는 그 PC 의 IP 를 추가 등록해야 호출된다**(업체당 10개).
    - **남은 것**: `.env`(🔴 `.env.local` 아님 — dotenv 는 `.env` 만 읽는다) 에 자격증명 3개 → `toss:check`(나가는 IP 등록) → `toss:pick` 으로 첫 상품. 상품이 없으면 지면은 계속 안 뜬다. 🔴 호출은 이 PC 에서만(Vercel·GH Actions 는 IP 비고정).
    - **지면 확장(같은 날, 화니 요청)**: 홈 상단(플랫폼 필터 아래·애드핏 위)과 매치 페이지(중계 안내 문장 아래)를 추가해 자리가 넷이 됐다. `slots` 개념 도입(`home-top`·`home-inline`·`match`) — 같은 화면인 home-top·home-inline 에 **같은 상품을 걸면 가드가 실패**한다(광고 도배로 읽힌다). 두 번째 상품 = 나이키 크루삭스. 매치는 별개 페이지라 팝콘을 공유한다. `toss:pick --slot=<자리>[=<키>|=off]`.
    - **아시안게임 배너 축소**: 100/128 → 72/92px, 히어로 폭 150/228 → 120/180. 컨테이너만 낮추면 3줄 텍스트가 뭉개져 배지·제목 크기를 같이 줄였다.
    - 🔴 **CI 3회 연속 실패 — 내가 넣은 가드 때문이었다.** `shared-env.test.ts` 에 윈도우 경로 리터럴을 박아서 리눅스 러너에서는 상대경로로 잡혀 레포 안으로 resolve 됐다(가드 로직은 정상). `os.tmpdir()` 기준으로 고침(`d808a080`, CI 초록 복귀). **경로를 다루는 테스트에 OS 고정 리터럴을 쓰지 말 것.**
    - **가격 갱신 자동화(같은 날)**: "이거 매일 바뀌는 거 아니냐"는 질문에서 출발. 맞다 — **토스 가격은 바뀌는데 우리 화면은 빌드 스냅샷이라 안 바뀐다.** 런타임 호출은 IP 고정 불가(Vercel·GH) + Hobby 한도로 막혀 있어, **이 PC 가 고정 IP 서버 역할**을 한다. Windows 작업 스케줄러 `한해설 토스 가격 갱신`(매일 09:30, `tools/toss-refresh-daily.ps1`) → `toss:refresh` → 변경 시 `toss-picks.json` 만 커밋·푸시. 원격이 앞서면 먼저 ff-only pull 하고, 작업 중 변경이 있으면 커밋을 건너뛴다. 등록 후 수동 실행 2회로 실측(종료코드 0).
    - 🔴 **빈 커밋 방지**: 첫 실행 설계로는 `lastUpdated` 타임스탬프만 바뀌어 **돌릴 때마다 커밋**이 났다. `mutated` 플래그를 둬서 가격·이름·할인율·endAt·품절·`checkedAt` 날짜 넘김이 없으면 파일을 아예 안 쓴다. (하루 한 번은 `checkedAt` 이 넘어가므로 정상적으로 커밋된다 — 그 값이 배포에 실려야 화면이 가격을 계속 보여준다.)
    - **왜 남들은 이 문제가 없나**: 승인 유형이 SNS·오픈채팅방·카페·블로그와 그 게시 자동화 플랫폼이다. 게시물은 수명이 하루라 가격이 늙을 일이 없고, 자동화 플랫폼은 고정 IP 서버에서 1시간 주기로 재조회한다(문서가 그렇게 설계하라고 명시). **상시 노출 웹페이지는 원래 대상이 아니고**, 커머스형 웹사이트 승인 불가 조항도 같은 맥락이다.

118. 디자인 시스템 전면 개편 — 원티드 몽타주 이식 (2026-09-14) — 화니 지시 "이게 너무 AI티나서 싫다. 준 design.md 토대로 싹 다 바꿔라. 실제 운영에 올린다."
    - **진단**: "AI티"의 정체는 순검정 캔버스 + 네온 뱃지(에메랄드·로즈·옐로) + 그라디언트 + `rounded-2xl` + 그림자 남용이었다. 원티드는 정반대 규칙 — 평면·헤어라인·단일 primary·타이포가 위계를 짊어짐.
    - 🔴 **1차 시도가 반려됐다**: 토큰만 갈아끼우고 "라이트/다크 전환"에 그쳤더니 "색만 바꾼 거 아니냐"는 지적. **구조(헤더·그리드·카드 해부도·여백 리듬)를 안 바꾸면 시스템 이식이 아니다.**
    - **구조 개편**: 60px sticky 헤더 + nav(언더라인 active) 신설(`SiteNav`) · 홈 히어로 신설(`HomeHero`: eyebrow pill → 2줄 디스플레이 → 볼드 서브 → 본문(핵심어만 파랑) → solid+outlined CTA, **수치는 실데이터 + 기준일**) · 컨테이너 672 → 1100px · 카드 1열 → 2열 그리드 · 카드 해부도를 잡카드처럼(상단=경기 상태, 하단 헤어라인 아래 좌=플랫폼·우=**한국어 해설(시그너처 색)**) · 빈 상태 규격(56px 원형 + 모노크롬 SVG, 이모지 제거).
    - **키 컬러 = 배경 + 파랑 + 빨강** (화니 결정). 초록·주황 전면 제거, 순위 범례 4단계는 색상이 아니라 **명도**로 분리. 찜 별도 노랑 → 파랑.
    - **타입 램프** 19단 중 14단 이식, `text-xs` 등 Tailwind 기본 사이즈 53개 파일에서 제거. 🔴 **글자 바닥 11px**(8~10px 전멸).
    - 🔴 **검증을 눈이 아니라 실측으로**: `tools/design-audit.mjs`(Playwright) 신설 — 폰360·390/태블릿/데스크톱 × 15경로(동적 포함) × 10개 항목. `npm run design:audit -- --check=<항목>`.
      - **감사기가 잡은 실제 버그**: ①날짜 탭 활성 글자가 배경과 같은 색(캡스트라이프 모드엔 pill 이 없는데 활성 글자를 어두운 색으로 바꿔 놓음) ②순위 리그 탭 반전 깨짐 ③`bg-fg-tertiary`(글자색 토큰)를 배경으로 써 대비 2.25:1 ④폰 360 배너 문구 잘림 ⑤탭 영역 24px 미만 416건 ⑥순위표 W/L/D 칩 글자 28% 불투명.
      - **감사기 자체의 오탐도 여섯 번 고쳤다**: oklch 색을 정규식으로 파싱(흰 글자가 1.23:1 로 찍힘) → 캔버스 픽셀 실측 / 조상만 훑어 슬라이딩 pill 을 못 봄 → 기하 겹침 판정 / 숨은(반응형) 요소 검사 / 인라인 링크 WCAG 예외 / 비활성 컨트롤 예외 / 컨테이너 대신 글자 기준 거터.
    - 🔴 **운영 함정 둘을 실제로 밟았다**: ①dev 서버가 떠 있는데 `npm run build` 를 돌려 `.next` 를 덮어씀 → dev 가 `MODULE_NOT_FOUND` ②죽은 dev 가 포트를 잡고 있어 새 서버가 3001 로 밀려 "로컬 안 됨"·"전 페이지 404" 로 보였다. **포트부터 확인할 것.**
    - 최종: 10개 항목 전부 0건(정적+동적 전 경로).


119. 디자인 후속 — 헤더·뱃지·히어로·모바일 인트로 (2026-09-14 저녁) — 화니가 폰으로 라이브를 보며 연속 지시.
    - **구조**: 페이지별 서브헤더(로고 + ← 편성표) 12곳 제거 · `SiteHeader`·`StickyHeader`·`GuideHeader` 삭제 · GNB 링크 오른쪽 정렬 · "해설 통계" 메뉴 제외(페이지는 유지) · `/standings` 애드핏을 리그 탭 아래(key 걸린 블록 밖).
    - **뱃지**: 한국어 = 흰 채움 `w-badge--ko` / 현지 = 검은 박스 `w-badge--local` / 종료 = 글자만 `w-badge--plain`. 카드 하단은 플랫폼 + 해설 뱃지를 붙여 오른쪽 정렬 — `FilteredScheduleView`(리그·플랫폼·종목·팀) 카드도 홈과 같은 구조로 맞춤. FAQ 의 "초록·빨강·노랑" 설명 정정.
    - **홈**: 모바일(<640px) 히어로 숨김(h1 sr-only) · 히어로 문구 교체(eyebrow 파란 하이라이트, h1 "이 경기, 한국어 해설 해주나?", 본문에 카드 뱃지) · 후원 배너 파랑 · 모바일 인트로 정지 화면(한해설 / 가로선 / 한국어 중계 편성표 + 하단 42vh 엠블럼 티커, PC 타이핑 인트로 유지).
    - 🔴 **「한국어 해설만」 버튼이 필터를 안 켰다.** 같은 경로(`/`)로 가는 `<Link>` 라 `ScheduleClient` 가 재마운트되지 않고 `?comm=` 은 마운트 때만 읽는다. 버튼이 상태를 직접 켠다.
    - 🔴 **테두리 박스 겹침 10곳.** 탭 영역 44px 을 맞추려고 일괄로 붙인 `-my-2 inline-block py-2` 가 테두리·배경 있는 박스에 붙어 그리드·줄바꿈 행에서 8px씩 겹쳤다(순위 바로가기가 화니 폰에서 발견). `after:absolute after:-inset-y-1.5` 히트영역으로 교체.
    - 🔴 **검증 부족으로 두 번 지적받았다**("전체검증을 도대체 뭘 한거야"). `design:audit` 의 `rhythm` 은 `main` 직계 자식끼리만 겹침을 봐서 **그리드 안 형제 박스 겹침을 못 잡는다.** 이번엔 Playwright 스크립트로 360·390·768·1280 × 19경로에서 형제 박스 겹침·가로 스크롤·GNB·뱃지 문구·색·필터 클릭 결과(23→12경기, 현지 0)·순위 광고 DOM 순서·인트로(첫 방문 컨텍스트)를 실측했고, 검출기가 실서버 옛 코드에서 겹침 11쌍을 잡는 것부터 확인했다. 최종 0건.
    - 🔴 `design:audit` 는 홈의 `/api/live` 폴링 때문에 `networkidle` 대기가 페이지마다 타임아웃까지 걸려 사실상 끝나지 않는다(15경로×4폭). 겹침 판정도 위 한계가 있다 — **감사기 개선 후보.**
    - **카드 레이아웃 최종(같은 날 마지막 지시)**: 플랫폼·해설 종류·종료를 카드 상단 한 줄 오른쪽으로 올리고, 폰에서는 리그명만 `min-w-0 truncate`(시간·종목·오른쪽 묶음은 `shrink-0`). 하단 줄은 하이라이트가 있을 때만. 360px 실측: 리그명이 「프…」까지 줄고 오른쪽 묶음·카드 폭 넘침 0.
    - **전체 검증·정리**: tsc 0 · `next lint` 전체 0(기존 `subset-pretendard-ui.mjs` 의 선언만 된 `runSubset` 오류를 실제 사용으로 해소) · CI 의 `test:*` 56개 전부 통과(종료 코드 판정) · `next build` 성공 · 런타임 19경로×4폭 0건 · 모바일 인트로 소멸 3.4초(웜). 안 쓰는 뱃지 변형 CSS 3개(neutral·success·warning) 제거, `--noUnusedLocals` 스캔 결과 1건 정리.
    - **최종 기능 검증(클릭 경로)**: 로컬 프로덕션 빌드(`next start`)와 라이브 haeseol.com 에서 폰 390·PC 1280 × 20개 흐름을 실제로 눌러 확인 — GNB 이동 · 히어로 CTA 2종 · 종목/해설/플랫폼 필터(카드 내용까지 대조) · 날짜 탭 · 검색+지우기 · 지난 경기 달력(아카이브 로드) · 카드→매치→뒤로 · 플랫폼 뱃지→플랫폼 페이지 · ⭐찜→내 팀 필터→해제 · 하이라이트 새 탭 · 후원 모달 전 단계 · 안내 모달 Esc · 순위 종목/리그 탭+팀 링크 · 순위 바로가기 · 리그 페이지 · 토픽 글 · 푸터 링크. **양쪽 40/40 통과, pageerror 0.** 콘솔의 `Failed to fetch RSC payload` 는 테스트가 프리페치 도중 다음 페이지로 넘어갈 때만 난다(이동 없이 8초·메뉴 클릭 후 5초 프로브에서 0건).
    - **디자인 전체 검수(같은 날, "이런 걸 내가 다 얘기해야 아냐")**: 화니가 폰에서 카드 윗줄 글자가 뱃지보다 위로 뜬 걸 발견. 원인 `items-start`. 이번엔 검수 스크립트를 따로 만들어 360·390·768·1280·1440·1536 × 15경로에서 ①한 줄 flex 행의 자식 세로 중심 차이 ②같은 줄 뱃지 높이 ③fixed 사이드 배너 ↔ 본문 겹침 ④헤더 로고 ↔ 본문 왼쪽 끝을 재고, 캡처를 직접 봤다.
      - 실제로 잡은 것: 카드 윗줄 정렬 · 뱃지 26/24/22px · 🔴 **1280px 에서 채운 사이드 배너가 필터·제목·히어로를 덮음**(본문 1100px 전환 뒤 계속 그랬다) · 거터 12/16/20px 혼재 · 리그 페이지만 672px 기둥 · 빅매치 초록 테두리·아시안게임 sky 틴트(키 컬러 위반) · `text-gray-*`/`text-white` 직접 사용 · 소개 페이지 제목이 흐린 색 + 옛 "초록·빨강·노랑" 설명 · 아시안게임 제목 "116 / 건" 줄바꿈 · 숫자 `font-mono`.
      - 🔴 `design:audit` 는 위 네 가지(행 정렬·뱃지 높이·고정 요소 겹침·거터) 중 **하나도 안 본다.** 감사기 보강 후보.
      - 검증: tsc·lint 0 · CI test 56/56 · build · 프로덕션 빌드에서 레이아웃 19경로×4폭 0건 · 기능 40/40(pageerror 0) · 인트로 정상. 남은 검수 경고는 의도된 것(읽는 글 720px 폭, FAQ 아코디언 아이콘 상단 정렬, 순위 제목·버튼 하단 정렬)과 오탐(카드·배너 안 제목)뿐.
    - **히어로 마무리(같은 날 마지막)**: eyebrow 를 박스에서 **형광펜 줄**(글자 아래 55% 만 `linear-gradient` 로 칠함, 둥근 모서리·테두리 없음)로 · 본문 "모아," 뒤 줄바꿈 · h1 「한국어 해설」을 `fg-brand-bright`(하늘색) → `brand`(오늘 편성 보기 버튼과 같은 파랑, 실측 rgb 3,102,255 일치). 첫 시안(투명도 60%·아래 45%)은 캡처에서 밑줄처럼 보여 75%·아래 55% 로 올렸다.


120. 홈 다듬기 · 스코어/전적 누락 안전망 · 푸시 유령 구독 · 아시안게임 배너 교체 (2026-09-15) — 화니가 라이브를 보며 연속 지시.
    - **인트로 엠블럼 늦게 뜸**: 이미지가 아니라 **하이드레이션 대기**가 원인. 티커가 `useEffect` 안의 로고 21개 decode 를 기다린 뒤 opacity 를 올렸다(빠른 PC 에서도 JS 979ms + 로고 1100ms + 페이드 500ms, 폰 인트로는 2.2초뿐). SSR 첫 페인트부터 CSS 페이드(`introFadeIn` 300ms)로 교체.
    - **간격·테두리**: 플랫폼 필터·검색줄 아래 `mb-6 sm:mb-8`, 카드 팀명↔최근 전적 `gap-2 sm:gap-2.5`, 모바일 전적 뱃지 13px. 🔴 날짜 탭 `variant="bordered"` 가 **라이브에서 투명**이었다 — `SmoothTabs` 베이스의 `border-transparent` 가 `border-line` 과 한 요소에 겹쳐 이겼다. 상태별로 테두리 색을 하나만 붙이게 고침.
    - 🔴 **스코어 누락(인터 5-3·ACL)**: 네이버가 `인테르 밀라노`→`인테르` 로 바꿨다. alias 7건 + `findResult` **한쪽 일치 안전망**(같은 날·대회, 홈 또는 원정이 같은 자리에서 정확히 같고 후보 경기가 하나일 때만). 실데이터 60경기의 팀명 한쪽을 훼손한 120건 전부 같은 경기로 복구, 오매칭 0. 감사는 `fuzzy:false`. 가드 `test:result-lookup`(CI).
    - 🔴 **최근 5경기 전적 누락**: 전적은 결과와 **다른 API** 라 표기가 또 갈린다(`인테르나치오날레`). `audit:aliases` 에 전적 감사를 붙여 13팀 한 번에 잡음. 전적엔 안전망이 없다(상대 정보 없음). 홈은 전적을 빌드 시점에 굽기 때문에 크롤 커밋 뒤 **배포가 한 번 더** 필요했다.
    - 🔴 **찜 해제 후 푸시 계속 옴 — 미해결.** 서버 구독 3건(크롬) 전부 9/03~04 이후 갱신 없음. 저장 경로는 정상(라이브에서 가짜 구독 POST/DELETE 200). 막은 것 = 브라우저의 구독 주소 교체로 옛 저장본이 남는 경로: `sw.js` `pushsubscriptionchange` + 페이지가 올린 주소 기억 → `previousEndpoint` → 서버가 새 저장 뒤 옛 것 삭제(`test:push-toggle` 에 가드). 진단 `push-notify.yml -f dry=true`(`subscriberDetail`: id·마지막 저장·찜) · 삭제 `-f remove=<id>`. 어느 구독이 화니 것인지 몰라 안 지웠다.
    - **아시안게임 배너 교체**: 디자인 캔버스로 시안 3종 → 화니 선택. 개막 전 = 다크 카드 + 3D 성화(SVG) + 시안 A 문구 + D-day / 개막일(9/19)부터 = 3D 금·은·동 메달 + 대한민국 메달 수·순위(GitHub raw, 첫 메달 전엔 순위 안 씀). 클릭 → `/asian-games#today`(첫 예정일 묶음, 실제 오늘에만 빨간 TODAY + 테두리). 로컬에서 세 국면을 날짜 주입 미리보기로 실측(PC 86~90px · 폰 74~94px · 잘림 0), 라이브에서 개막 전 모양·앵커 80px 확인.
    - 🔴 실수 둘(커밋 전에 잡음): ①Edit 의 `replace_all` 이 클래스 사이 공백을 먹어 `sm:mb-6flex` → 배너가 세로로 무너짐(치수 실측으로 발견) ②결과 JSON 만 되돌리려고 `git checkout -- src/data public` → 같은 폴더의 내 `sw.js` 수정까지 날아감(가드 테스트로 발견). **되돌리기는 파일을 하나씩.**
    - 검증: tsc·lint 0 · `test:result-lookup` 7/7 · `test:push-toggle` 9/9 · `test:workflow-yaml`·`test:workflow-pipe` · CI 초록 · 배포 4회 모두 라이브에서 DOM 실측으로 확인(Chrome 캡처는 계속 타임아웃이라 눈으로 본 확인은 없음).


121. 찜 해제가 서버에 안 가던 경로를 끊어 고침 · 유령 구독 3건 삭제 (2026-09-15) — 작업120 의 미해결 건.
    - **먼저 지웠다.** 화니 지시("일반 사람이 한 것 같지 않으니 다 지워라") → `push-notify.yml -f remove=<id>` 3회(`ab75e902d134`·`9c27246defab`·`c744a3077142`) → dry 재확인 `subscribers:0`. 알림은 이 시점에 멈췄다.
    - 🔴 **근본 원인 = 해제가 서버까지 가는 길이 하나뿐인데 세 군데서 끊겼다.** 실측 근거: 구독 3건의 `savedAt` 이 11일째 9/03~04 이고 찜도 그때 그대로였다 — 해제가 **한 번도** 도착하지 않았다는 뜻이다.
      ① `state !== "subscribed"` 게이트. `state` 는 마운트 때 `serviceWorker.ready` → `getSubscription()` **한 번으로만** 정해지고 다시 판정하지 않는다. 그 조회가 늦거나 실패해 `idle` 로 굳으면 그 브라우저는 찜을 풀어도 서버에 영영 못 알린다. → 게이트 제거. 구독 유무는 `putFollows` 안의 `getSubscription()` 이 그때그때 판정한다(구독 불가 환경만 뺀다).
      ② 600ms 디바운스. 별을 풀고 바로 탭을 닫으면 `clearTimeout` 으로 유실된다. → `pagehide`·`visibilitychange(hidden)`·언마운트에서 `sendBeacon` 으로 밀어낸다. beacon 은 await 가 안 돼 구독 키를 못 실으므로 **찜만 갈아끼우는 전용 라우트** `POST /api/push/follows`(endpoint 로 기존 저장본을 찾아 `follows` 만 교체, 모르는 endpoint 는 조용히 200)를 새로 뒀다.
      ③ 유실 뒤 복구 장치 없음. 클라가 구독을 못 집는 상태가 되면 사용자는 그 저장본을 스스로 못 지운다 — 화면은 "꺼짐", 알림은 계속. → **수명 상한**(`isStaleSubscription`, `STALE_SUB_DAYS = 30`): 마지막 저장이 30일을 넘긴 구독은 발송에서 **거른다**(지우지는 않는다 — 잠깐 안 들어온 사람의 알림이 영영 끊긴다). 그 브라우저가 다시 오면 그 자리에서 되살아난다.
      - 🔴 상한을 두면 **찜이 안 바뀌는 멀쩡한 구독까지** 잘린다(서버 쓰기가 아예 안 나가므로). 그래서 **하트비트** — 찜이 그대로여도 주 1회는 올린다(`HEARTBEAT_MS`, 구독자당 주 1회 쓰기라 비용 없음).
    - `dry` 응답에 `stale` 개수와 구독별 `stale:true` 를 실었다. 운영자가 "안 오는 게 정상인지"를 구분할 수 있어야 한다.
    - 가드: `test:push-toggle` 에 4건 추가(state 게이트 금지 · beacon+라우트 존재 · 발송측 신선도 · 하트비트), `notify.test.ts` 에 `isStaleSubscription` 단위 테스트. 검증 = 가드 13/13 · notify 25/25 · tsc(기존 js-yaml 타입 경고만) · lint 0 · `next build` 성공(`/api/push/follows` 생성 확인).
    - 🔴 **실기기 확인은 아직 못 했다** — 구독이 0건이라 화니가 알림을 다시 켜야 확인된다. 켠 뒤 `dry=true` 로 `savedAt` 이 갱신되는지, 찜을 풀면 `follows` 가 `[]` 가 되는지 두 가지를 볼 것.
    - **후속(같은 날, 화니 지시 둘)**
      - **푸터 알림 토글 제거.** 「알림 켜짐 · 내 팀 1개」가 푸터 메뉴 줄에 붙어 자리만 차지했다. 컨트롤은 홈 「내 팀 다음 경기」 섹션 하나로 모았다.
      - 🔴 **그런데 푸터 버튼이 찜 동기화를 겸하고 있었다** — 그냥 지우면 방금 고친 버그가 즉시 재발한다(찜 0개가 되면 「내 팀」 섹션도 사라져 동기화 주체가 없다). 그래서 구독 조작 전부를 `src/lib/push/client.ts` 로 빼고, 찜 동기화는 **UI 없는 `PushFollowsSync`** 가 전역 푸터에서 맡는다. 동기화는 버튼의 수명이 아니라 **페이지의 수명**을 따라야 한다. 가드 = 「동기화기가 전 페이지에 항상 걸려 있다」.
      - **찜하면 알림이 기본으로 켜진다**(`use-follows` 의 toggle → `ensureSubscribed`). 종전 기본값은 꺼짐이었고 켜려면 푸터까지 내려가야 했다. 🔴 **찜이 늘어날 때만** 부른다(해제에 권한 창이 뜨면 앞뒤가 안 맞는다). 🔴 그리고 `requestPermission` 이 **첫 await** 여야 한다 — 앞에 구독 조회가 끼면 사파리가 제스처 만료로 보고 조용히 거절한다. 둘 다 가드.
      - 검증: `test:push-toggle` 15/15 · CI `test:*` **57/57** · tsc·lint 0 · build.
      - ✅ **1단계 실기기 확인 완료** — 화니가 알림을 켠 뒤 dry 에서 `savedAt` 이 오늘(04:52Z)로, `follows: ["축구|우즈베키스탄"]` 로 찍혔다. 재동기 경로가 실제로 돈다.
      - ✅ **2단계까지 실기기 확인 완료 (2026-09-15).** 찜 → 해제 → **탭 즉시 닫기** 뒤 dry:
        `savedAt` 05:20:26Z(방금 갱신) · `follows: []` · `watch: []` · `subscribers: 1`.
        즉 알림은 켜진 채 찜만 비었고 그 상태에서 발송 대상이 0 이다 — 원래 고장(찜 풀었는데
        푸시 옴)이 재현되지 않는다. **beacon flush 경로가 실제로 동작한다.**
    - **첫 방문 안내 모달 (같은 날, 화니 지시)** — 시안 10개를 아티팩트로 내고 화니가 1번(알림 4종 목록)을 골랐다. 디자인은 화니가 준 레퍼런스(쿠폰 모달) 형태 — **3D 종이 카드 윗변에 걸쳐** 튀어나오고, 닫기는 카드 **밖** 오른쪽 위 원형, 가운데 정렬, 큰 풀폭 파랑 CTA, 11px 각주, 하단에 「오늘 하루 보지 않기」(KST 자정까지)·「닫기」(이번 방문만).
      - 문구·아이콘은 화니 지정: 경기 예고 / 경기 시작 1시간 전 / **득점 알림(축구공)** / **경기 종료(휘슬)**.
      - 종 아이콘은 화니가 준 PNG 를 트림 → 211×264 webp 9.2KB 로 미리 구움(`unoptimized`, 후원 아이콘과 같은 방식). 폰트는 사이트와 같은 Pretendard, 새 문구로 서브셋 재생성(121+122KB).
      - 🔴 **안 띄우는 조건이 본질이다** — 이미 구독 중 · 찜한 팀이 하나라도 있음 · 「오늘 하루」 유효 · 이번 방문에 닫음 · VAPID 미설정. 이미 아는 사람에게 뜨면 방해일 뿐이다.
      - 🔴 **인트로가 모달을 덮고 있었다(캡처로 발견).** 홈 인트로는 `z-[100]` 전체 화면이고 PC 첫 방문은 타이핑까지 4초가 넘는다. 고정 지연으로 띄우면 그 뒤에 깔려 아무도 못 본다. 사이드 배너가 쓰던 `INTRO_DONE_EVENT` 에 얹고, **인트로가 없는 페이지에서는 `[data-intro-overlay]` 유무로 판단**해 기다리지 않게 했다(이벤트만 믿으면 그 페이지에서 영영 안 뜬다).
      - 캡처로 잡은 나머지 둘: CTA 에 포커스 링이 그려져 이미 눌린 것처럼 보였다(포커스를 카드로) · 딤 40%에서 뒤 아시안게임 배너 문구가 읽혔다(65%).
      - **띄우는 곳은 홈뿐이다(화니 결정).** 처음엔 전역 레이아웃에 뒀는데, 별이 있는 화면은 편성표라 닫자마자 눌러 볼 수 있고, 네이버 검색으로 가이드 글에 바로 들어온 사람에게는 맥락 없는 모달이 이탈만 만든다.
      - CTA 는 권한→구독까지 받고 「알림이 켜졌습니다 · 이제 팀 이름 옆 별만 누르면 됩니다」로 바뀐 뒤 2.6초 후 닫힌다. 🔴 찜이 0개면 그 상태로는 알림이 안 가므로(`shouldReceive`) 다음 할 일을 그 자리에서 말해줘야 한다.
      - 🔴 **로컬 `.env` 에 VAPID 공개키가 없어 모달이 안 뜬다** — 의도된 동작이라 버그로 착각하기 쉽다. 확인은 `NEXT_PUBLIC_VAPID_PUBLIC_KEY=<더미> npm run dev` 로 주입해서 했다.
      - 검증: tsc·lint 0 · CI `test:*` **57/57** · `test:push-toggle` 15/15 · build · 360/1280 두 폭 실제 렌더 캡처.
      - 🔴 **모달을 붙이고 나서 드러난 구멍**: 알림을 켜 놓고 찜을 **다 푼** 사람은 끌 방법이 화면에서 사라진다. 컨트롤이 「내 팀」 섹션 하나뿐인데(푸터 토글을 없앴다) 그 섹션이 찜 개수로만 렌더됐다 — 작업111 에서 고친 고장("켠 사람이 끌 방법이 없다")과 같은 자리다. 찜 0개 + 구독 중이면 얇은 한 줄(「팀 이름 옆 별을 누르면 그 팀 경기 알림이 옵니다」 + 토글)로 남긴다. 가드 `test:push-toggle` 16/16.
      - **비율 조정(화니 지시, 같은 날)**: 「별 하나로 끝」 eyebrow 와 「언제든 「내 팀」에서 끌 수 있습니다」 각주 삭제 · PC 폭 344→**468px** · 알림 4종을 **PC 2열**(모바일 1열 유지, 2열에서는 가로 구분선 제거) · 설명 강제 줄바꿈 제거. 결과 PC **468×385**(종전 344×586 — 세로 34% 감소) · 폰 344×509. 못 켜는 환경 안내 각주는 남겼다(다음 할 일을 알려주는 유일한 자리).
      - **표시 지연 제거 + 「알림 받기」의 목적지 (화니 지시, 같은 날)**
        - 🔴 **라이브 실측: 모달까지 PC 7.4초 · 폰 4.2초.** 그중 인트로가 PC 6.1초 · 폰 4.0초다 — 늦은 주범은 모달 지연(0.9초)이 아니라 인트로였다. 인트로 위에 겹쳐 띄우면 인트로를 못 보게 되므로 **줄일 수 있는 건 지연뿐**이라 `DELAY_MS` 를 0 으로 뒀다(가드가 200ms 초과를 막는다).
        - 🔴 **「알림 받기」가 권한만 받고 끝나면 알림이 0건이다** — 찜한 팀이 없으면 `shouldReceive` 가 전부 거른다("알림 받기를 눌렀는데 무슨 알림이 오는 거냐" — 화니). 그래서 켠 직후 **지금 시간 기준 가장 임박한 경기**로 스크롤하고 그 카드·별을 3회 깜빡인다. 별이 어디 있는지 글로 설명하는 것보다 그 자리로 데려가는 쪽이 확실하다.
        - 구현: 카드에 `data-game-start`(KST 오프셋 포함 — 브라우저 타임존이 달라도 같은 경기를 고른다) · 강조는 `[data-star-hint]` CSS(클래스가 아니라 data 속성이라 Tailwind 빌드와 무관) · `prefers-reduced-motion` 이면 깜빡임 없이 테두리만.
        - 실측 확인: 카드 29장 중 시작 전 16장에서 18:10 한화 VS KT 를 골라 화면 중앙으로 옮기고 카드 파랑 링 + 별 두 개 헤일로까지 캡처로 확인. 가드 `test:push-toggle` 18/18.
      - 🔴 **「알림 받기」를 눌렀는데 아무 반응이 없었다 (화니, 같은 날 밤).** 거절·실패를 전부 `close()` 로 처리해서, 못 켜는 환경에서는 **모달이 아무 설명 없이 사라졌다.** 작업111 에서 세운 원칙(못 켜는 환경은 이유와 다음 할 일을 말한다)을 새 코드에서 어긴 것. 이제 실패 화면으로 넘어가 갈래별로 말한다 — `denied`(자물쇠 → 알림 → 허용) · `unavailable`(시크릿·인앱은 못 켠다) · `failed`(일반 창에서 다시) + 「별 눌러보기」 버튼(알림을 못 켜도 찜은 된다).
        🔴 **시크릿 창은 크롬이 푸시 구독을 막는다 — 실패가 정상인 환경이다.** 그 사실이 화면에 없으면 고장으로 읽힌다. 모달 확인을 시크릿으로 안내한 것이 이 혼동을 만들었다. 가드 `test:push-toggle` 19/19.
      - **켜진 뒤 화면이 너무 빨리 사라졌다(화니)** — 1.4초 → **3.4초**(`DONE_HOLD_MS`)로 늘리고, 다 읽은 사람은 기다리지 않게 「경기 보러 가기」 버튼을 뒀다(누르면 바로 닫히며 이동).
      - ✅ **첫 전환 확인 (2026-09-15 16:38 KST)** — 모달의 「알림 받기」로 구독이 **1 → 2건**이 됐다. 모달이 실제로 구독을 만든다는 첫 증거다.
      - **「닫기」를 기억하지 않게 바꿨다(화니 지시, 같은 날 밤).** 종전에는 세션에 기록해 그 방문 중 다시 안 떴다. 이제 **홈에 들어올 때마다** 뜨고, 차단 장치는 「오늘 하루 보지 않기」 하나뿐이다 — 한 번 보여주고 끝내면 안내를 안 읽은 사람이 "기능이 있는 줄 모르는" 상태로 되돌아간다. 실패 화면에서 나갈 때만 예외로 오늘을 접는다(시크릿·차단은 몇 번 봐도 결과가 같다). 가드 `test:push-toggle` 20/20.
      - 🔴 **"모달 테두리가 너무 두껍다"의 진짜 원인은 테두리가 아니었다(화니, 같은 날 밤).** computed style 실측: `outline: 2px solid rgb(212,212,216)` — `globals.css` 의 전역 `:focus-visible { outline: 2px !important }` 가 **프로그래밍 포커스**(모달 열릴 때 카드에 `tabIndex={-1}` + `focus()`)까지 잡은 것이다. 크롬은 그 포커스도 `:focus-visible` 로 취급할 때가 있다. **border 를 지워도 선이 그대로 남아 있어서** 눈으로 보면 테두리로 읽힌다.
        같이 드러난 것: **`shadow-[var(--w-shadow-pop)]` 가 computed `none`** 이었다 — 카드가 딤 위에 떠 보이지 않았고 그 자리를 포커스 링이 대신 채우고 있었다. 그림자를 인라인으로 박고, 전역 규칙에 `[data-modal-card]` 예외를 뒀다(모달 **안**의 버튼·링크는 그대로 링을 받는다 — 키보드 탐색 표시는 유지).
        🔴 **눈으로 "테두리"로 보이는 선은 border 가 아닐 수 있다.** border 를 지워도 안 없어지면 computed 로 `outline`·`box-shadow`·`ring` 을 확인할 것.

## 작업122 — 라이브 피드백 6건 (2026-09-15 저녁)

화니가 라이브 화면을 보며 준 지적을 순서대로 처리했다. 전부 **한 폭에서만 나거나 색이
사라지는 종류**라 PC 한 화면만 보면 정상으로 보인다 — 그래서 가드를 같이 넣었다.

1. **모달 문구가 단어 중간에서 잘렸다** (`다 / 시 눌러 주세요`). 기본 `word-break` 는 한글을
   글자 단위로 끊는다 → 모달 문구 전부 `break-keep`. 실측 computed `keep-all` 확인.
2. **문장 중간 줄바꿈** — 1번을 고쳐도 `시 눌러 주세요. 시크릿 창에서는` 처럼 두 문장 조각이
   한 줄에 섞였다. `break-keep` 은 단어만 지킨다. `FAIL_TEXT.body` 를 **문장 배열**로 바꿔
   문장마다 블록을 줬다. 실측(1280, 본문 폭 428px): 문장별 316·167·236·183·248·317px —
   PC 에서는 문장마다 한 줄에 선다. 390 에서는 첫 문장이 2줄이 되지만 문장 경계는 지켜진다.
3. 🔴 **켰다 끄면 안내가 다시 안 떴다.** 원인은 켜기 성공 직후의 `snoozeToday()` —
   **구독은 없는데 차단 기록만 남아** 알림이 꺼진 상태로 하루를 보냈다. 제거했다. 켜 있는
   동안은 `currentSubscription()` 게이트가 막으므로 기록이 필요 없고, 차단 장치는
   「오늘 하루 보지 않기」 하나뿐이라는 원칙(작업121)과도 그래야 맞는다.
4. **모바일 모달** — 각주(사파리·홈 화면 추가)는 `sm:` 이상만(폰에서는 카드를 밀어내고
   거기서 할 수 있는 것도 없다) · 딤을 `h-[100dvh]` + **좌우와 같은 대칭 `py`** 로 바꿔
   정중앙(종전 `inset-0` 만으로는 카드 밖 닫기 버튼 -56px·3D 종이 계산에서 빠져 GNB 를
   덮었다). 실측 카드 중심 = 화면 중심: 390×640 320/320 · 360×740 370/370 · 1280×800 400/400.
   못 켜는 환경 CTA 는 **「경기 추가하기」**(`STAR_CTA`)로 바꾸고 `close(true)` 로 끝내지 않고
   `focusNextGame()` 을 같이 부른다 — 폰에서 "별"이 무엇을 가리키는지 화면에 근거가 없었고,
   닫고 끝나면 아무 일도 안 난 것으로 보였다.
5. **카드 뱃지 묶음이 폰에서 너무 넓었다** — 리그명이 `K..` 로 잘렸다. `[플랫폼][해설]` 을
   `MetaBadges` 로 뽑아 **모바일만 카드 맨 아래 가운데(`mt-6`)**, 하이라이트가 있으면 그보다
   위 — **하이라이트가 카드 맨 아래**다(누르는 것이라 끝에 있어야 손이 간다. 처음엔 반대로 넣었다가 같은 날 정정). PC 는 상단 우측 그대로. 🔴 **상태(LIVE·종료)는 두 폭 다 상단에 남긴다**(화니 지시,
   같은 날) — 지금 열린 경기인지가 먼저 읽혀야 한다. 간격은 12px → **24px**(전적 줄과 붙어
   한 묶음으로 읽혔다).
6. **홈 「내 팀 다음 경기」가 눈에 안 띄었다** → 날짜 탭 선택 상태와 같은 신호(**흰 채움**)로.
   🔴 `bg-fg-strong` 만 얹으면 안쪽 `text-fg-secondary` 글자와 흰 채움 뱃지(`w-badge--ko`)가
   사라진다 — 「알림 차단됨」 한 줄이 실제로 그랬다. `.w-invert-surface` 가 `--w-*` 를 스코프
   에서 라이트로 뒤집어 뱃지·토글·헤어라인까지 한 번에 맞춘다(실측: 판 `oklch(1 0 0)` ·
   행 `0.962` · 한국어 뱃지가 검은 채움 + 흰 글자로 반전). 행은 `bg-muted` 로 내렸다.

가드: `src/lib/card-layout.test.ts` 신설(`npm run test:card-layout`, CI 연결) — 뱃지 마크업이
한 벌인지 · 자리가 둘인지 · 상태가 상단에 남는지 · 반전 토큰 11개가 다 있는지 · 행이
`bg-surface` 로 돌아가지 않는지. `test:push-toggle` 은 22건으로 확장(켜기가 오늘을 접지
않는지 · 문구 `break-keep` · 문장 배열 · 못 켜는 환경도 경기로 데려가는지).

배포: `gh workflow run deploy.yml` run 34957039121.

7. **편성 섹션 안내 한 줄 삭제**(「종목·해설·플랫폼으로 좁혀 보세요」, PC·모바일) — 바로 아래
   필터 줄이 같은 말을 한다. 주석으로 "다시 넣지 말 것"을 남겼다.
8. **토스 대가성 문구 가운데 정렬** — `TossDealStrip`(홈 상단·홈 인라인·매치)과 가이드 본문
   임베드(`embed.ts`) 둘 다. 문구와 위치(상품 소개 바로 아래)는 정책 사안이라 그대로다.
   실측: computed `text-align: center`(390·1280).

9. **하이라이트 순서 정정** — 5번에서 뱃지를 하이라이트 **아래**에 뒀는데 화니가 바로잡았다:
   순서는 최근전적 → 뱃지 → **하이라이트(맨 아래)**. 하이라이트는 누르는 것이라 카드 끝에
   있어야 손이 간다. 실측 DOM 순서로 확인(뱃지 top 487 < 하이라이트 top 523).
10. **「오늘의 편성」 제목 글자 삭제**(PC·모바일) — `sr-only` 로 태그만 남겼다. `#schedule` 은
    히어로 버튼 둘(「오늘 편성 보기」·「한국어 해설만」)이 때리는 앵커이고, h2 를 없애면 홈
    제목 구조가 h1 하나로 끊긴다. 앵커 동작 실측(scrollY 254/806). 여백은 필터 박스로 옮겼다
    (`mt-12 sm:mt-16`) — 안 옮기면 필터가 위 배너에 붙는다.
11. **`design:audit` 오탐 둘 수정** — `clip` 이 `sr-only` 를 잘림으로 보고(4건), `tap` 이
    `::after` 히트영역을 못 세어 모달 푸터 버튼을 8건 올리고 있었다. 문턱은 24px 유지
    (44px 로 올리면 칩·뱃지 744건). 모달 푸터 히트영역은 `-inset-y-3.5`(40→44px)로 올렸다.

### 최종 검증 (2026-09-15 저녁)

- `design:audit` **10개 항목 전부 0건** — overflow · tap · contrast · clip · typography ·
  color · rhythm · a11y · image · perf (폰 360·390 / 태블릿 768 / 데스크톱 1280 × 15경로).
- CI 가드 **58개 전부 통과** · `npm run build` 623페이지 성공 · lint 0.
- 홈 PC(1280)·모바일(390) 스크린샷 육안 확인, 가로 스크롤 0 · 페이지 에러 0.

## 작업123 — 브랜드 엔티티 정의문 추출 가능하게 (2026-09-16)

화니 질문에서 시작: AI 툴에 「한해설이 뭐야」를 물으면 헛소리를 하는데, 지인의
`월급루팡연구소` 는 제대로 답한다.

### 진단

원인이 인지도가 아니라 **이름의 자기설명력**이다. 실측 둘.

1. **비교군은 AI 가 아는 게 아니다.** 웹검색으로 `월급루팡연구소` 를 찾으면 그 브랜드
   관련 결과가 **0건**이다(나무위키 「월급 루팡」·잡플래닛·포춘코리아 등 일반 신조어
   문서만). `월급루팡` 이 학습 데이터에 박힌 유명 신조어라, 브랜드를 하나도 몰라도
   이름만 읽고 "직장인 월급루팡 콘텐츠" 라 답하면 그게 맞는 답이 된다. 운영자·시작
   시점·구독자를 물으면 똑같이 환각한다.
2. **`한해설` 은 정반대다.** 구글이 `한해`+`설` 로 쪼개 읽는다는 건 이미 2026-08-13 에
   실측돼 `layout.tsx` alternateName 주석에 있다. LLM 도 같은 이유로 `한 해설`·
   `한국어 해설 줄임말` 로 추측한다. 이름이 앵커가 못 되니 정의문이 앵커를 들어야 한다.

검색이 붙으면 실제로 맞춘다(`한해설 haeseol.com 스포츠 중계 편성표` 로 검색하면
플랫폼 10개·뱃지 의미까지 정확히 답한다). robots 의 AI 봇 허용 20개 · `llms.txt` ·
Organization `sameAs` · `/about` 정의문은 전부 이미 있었다.

🔴 **진짜 결함은 엇갈림이었다.** 정의 질문(`한해설이란?`)은 **스키마가 하나도 없는**
`/about` 의 h2 산문으로만 있었고, `FAQPage` 스키마가 도는 `/faq` 8문항에는 브랜드
정의 질문이 **없었다**. 사람은 읽는데 추출 엔진이 뽑아 갈 Q&A 구조가 없었다.

### 고친 것

- `src/lib/brand.ts` 신설 — `BRAND_DEFINITION` 이 문구 정본. 도메인·OTT4/TV6·총 10개
  플랫폼·시작 시점(2026년 2월)을 **문장 안에** 들고 있다. 맥락 의존 표현 금지(떼어져
  단독 인용된다). `public/llms.txt` 첫 줄과 같은 사실을 말해야 하고, 그 파일은 정적이라
  import 가 안 되니 플랫폼 구성이 바뀌면 양쪽을 같이 고친다.
- `/faq` 맨 앞에 「한해설이란 무엇인가요?」 추가 — 여긴 `FAQPage` 가 이미 돌아서 문항만
  넣으면 끝이다. Question 8 → 9.
- `/about` 에 `AboutPage` JSON-LD 신설. `mainEntity`·`publisher` 는
  `https://haeseol.com/#organization` **참조만** 한다(정본은 `layout.tsx` 하나).
- `/about` 정의 첫 문장에 `한해설(haeseol.com)` + 시작 시점.

🔴 **h1 은 건드리지 않았다.** `한해설 소개` 가 쿼리(`한해설이란`)와 안 맞지만,
이 페이지 제목이 `한해설` 로 시작해서 구글이 브랜드 쿼리에 홈 대신 여기를 올린 이력이
있다(2026-08-13, metadata 주석). 정의 질문은 h2 를 `FAQPage` Question 으로 옮겨 잡았다.

### 검증

- `tsc --noEmit` 0 · lint 0 · `npm run build` 623페이지 성공.
- 가드: `test:answer-lead` · `test:seo-meta` · `test:robots-meta` · `test:claude-md-size` 통과.
- 프로덕션 서버 실측: `/about` 의 `AboutPage` JSON-LD 렌더 확인,
  `/faq` 의 `"@type":"Question"` **9개** · 첫 Question 이 정의문 · 화면에
  `Q. 한해설이란 무엇인가요?` 표시 확인.

### 남은 것 (사람 몫)

- 🔴 **제3자 언급이 0이다.** 브랜드는 자사 도메인보다 제3자 출처로 6.5배 더 인용된다.
  한해설이 가진 건 우리 도메인 + 자사 SNS 3개(`sameAs`) 뿐 — 남이 "한해설은 ~다" 라고
  써 놓은 문서가 없다. 이게 코드로 못 푸는 유일한 조각이다. disquiet.io 소개,
  관련 커뮤니티에 운영자 밝히고 소개. **나무위키 자기 문서는 하지 말 것**(역효과).
- 표기를 `한해설(haeseol.com)` 로 고정 — 인스타·유튜브·틱톡 bio, 캡션. 이름 옆에 도메인이
  붙은 문장이 크롤되면 두 문자열이 한 엔티티로 묶인다.
- **재측정 2~4주 뒤**: ChatGPT·Perplexity 에 `한해설이 뭐야` / `haeseol.com 뭐야` 두 개.
  후자가 먼저 풀린다. 기준선 = 지금 둘 다 환각.

---

## 작업124 — revalidate 예산을 배포 주기에 맞춤 (2026-09-16)

Vercel Hobby 세 계량기가 전부 한도였다(대시보드 30일 실측):
FOT 10/10GB · Active CPU 8h33m/4h · ISR Writes **244,795/200,000**.

### 원인

색인 대상 페이지가 전부 `revalidate = 3600` 이었다. 그런데 데이터는 **배포 번들 안의
파일**이라 재생성해도 같은 HTML 이 나온다 — `server-data.ts` 주석이 이미 그렇게 적고
있었다. 623페이지 × 시간당 = 이론상 월 44.8만 회. 팀 페이지는 렌더당 CPU 860ms 라
Active CPU 도 같은 뿌리다.

2026-08-18(작업92)에 홈만 60 → 3600 으로 올리고 **끝까지 안 갔던 것**이다.

### 한 것

- 날짜 의존 페이지 → **21600(6h)**. `deploy.yml` 이 KST 00:10·06:10·12:10·18:10 으로
  하루 4번 배포하고 배포가 정적 페이지를 전부 다시 굽는다. 6h = 그 간격과 같은 값이라
  실제로는 거의 발화하지 않는 안전망이 된다.
  대상: 홈 · `league` · `platform` · `sport` · `team` · `commentary` · `asian-games` ·
  `rss.xml` · `llms-full.txt`(뒤 둘은 1800 이었다. `s-maxage` 도 같이 21600 으로).
- 날짜 무관 페이지 → **false**. `commentary/stats` 하나(서버 렌더에 날짜 호출이 없다).
- `guide`·`faq`·`about`·`standings` 는 애초에 `revalidate` 선언이 없다 = 이미 완전 정적.
- **매치 OG 아카이브 렌더 제거.** 현재 편성 7일치에서 못 찾으면 `schedule-archive.json`
  (978KB)을 받아 satori 로 맞춤 카드를 굽고 있었다 — 아카이브 3,179건이라 슬러그당 한 번씩.
  robots 주석 실측에서 Active CPU 최상위가 `/match/[slug]/opengraph-image` **17분**이었다.
  이제 `og-default.png` 로 308 리다이렉트한다. 공유는 경기 전후 하루에 몰리고 그 구간은
  `schedule.json` 에 있으므로 맞춤 카드가 그대로 나온다.

### 판정 기준

2~4주 뒤 Vercel 대시보드 Usage(Hobby 라 `npm run usage` 는 402). ISR Writes 가
24.5만에서 **4~5만대**로 내려가야 한다. Active CPU 도 같이 내려간다.

### 🔴 가드를 옮겼다

`deploy-budget.test.ts` 에 있던 `revalidate` 판정은 **손으로 적은 페이지 5개 목록 + 하한
3600** 이었다. 둘 다 부족했다 — 목록에 `sport`·`asian-games`·`rss.xml`·`llms-full.txt` 가
없었고, 3600 자체가 문제였다. 새 가드 `npm run test:revalidate-budget` 는 `src/app` 전체를
훑고 하한을 21600 으로 잡으며, **날짜를 안 읽는 페이지는 false 여야 한다**는 것까지 본다
(만들자마자 `rss.xml`·`llms-full.txt` 를 잡았다).

정책 정본은 `src/app/page.tsx` 의 "revalidate 정책 정본" 주석. 새 페이지를 만들 때
둘 중 하나를 고르는 규칙이 거기 있다.

### 검증

빌드 605페이지 · 가드 59개 전부 통과 · lint 0.

---

## 작업125 — 코리안리거 선수 페이지 `/player/[slug]` (2026-09-16)

### 근거

팀 페이지가 실제로 잡힌다. 네이버 30일 실측(작업89)에서 `/team/mls-로스앤젤레스-FC` 가
웹문서 **9위 · 57클릭 · 66,777노출**이었고 쿼리 형태가 `로스앤젤레스 fc 일정` 이었다.
사람들은 팀보다 **선수 이름**으로 더 많이 찾고(`손흥민 경기 중계`·`이정후 오늘 경기`)
그 답은 우리 데이터에 다 있다 — 다음 경기 · 중계 플랫폼 · **한국어 해설 여부**.

작업58 의 선수 페이지 보류 사유(득점자 288명 중 검색되는 선수가 거의 없고 야구는 선수
기록 자체가 없음)는 **코리안리거만 하면 안 걸린다.** 로스터는 작업97 에서 이미 자동화됐다.

### 한 것

- `src/lib/players.ts` — `korean-players.json`(매일 자동 갱신) 18명을 팀 인덱스에 붙인다.
  **12명이 페이지가 된다.** EFL 3명(배준호·백승호·엄지성)과 컵대회 3명(오현규=베식타스,
  황인범=포르투, 이한범=클뤼프 브뤼헤)은 순위표 리그가 없어 빠진다 — 그 리그 편성이
  없으므로 빈 페이지가 안 생긴다.
- 페이지 구성: 직답 리드 → 다음 경기 → "어디서 보나" + **팀 페이지 링크** → 최근 결과 →
  다른 코리안리거 칩 → FAQ.
- **중복 콘텐츠 방지가 설계의 핵이다.** 순위·홈원정 성적·플랫폼 분해는 팀 페이지 몫으로
  두고 여기서 다시 안 그린다. FAQ 는 팀 FAQ 에 없는 **"어느 팀 소속인가"** 를 앞세운다.
  이걸 안 가르면 주어만 바뀐 같은 페이지가 된다(매치 페이지가 저지른 실수).
- `buildPlayerLead` — [이름 + 소속 + 기준일 + 다음 경기 + 채널 + 해설 언어]. `josa()` 사용.
- **팀 페이지에 "코리안리거" 칩 추가** — 선수 페이지로 들어가는 유일한 내부 링크다.
  없으면 사이트맵에만 있는 고아가 된다(매치 페이지가 고아가 된 원인이 링크 부재였다).
- 사이트맵 + IndexNow 포함. 셋이 **같은 `playerIndexFor`** 를 쓴다 — 페이지가
  `dynamicParams=false` 라 게이트가 갈라지면 사이트맵에 404 가 올라간다.

### 🔴 만들면서 실제로 나온 버그 — 두 갈래다

`isSameTeam` 이 접두 매칭이라 **종목으로 자르지 않으면** 깨진다. 둘 다 실측 확인:

| 쓴 방식 | 결과 |
|---|---|
| `teams.find(...)` | **틀린 팀이 붙는다** — MLS 김기희 → `mlb-시애틀`, MLS 정상빈 → `mlb-세인트루이스`. 화면에 "김기희 경기 중계" 아래 MLB 경기가 깔린다 |
| `filter` + 후보 유일 | **그 2명이 조용히 사라진다** (12명 → 10명). 오보는 아니지만 페이지가 이유 없이 안 생긴다 |

`TeamEntry.sport` 주석이 경고하던 그 함정이고(도시명을 공유하는 MLS↔MLB), 유럽 선수만
보면 안 드러난다. `test:players` 가 **A(종목 어긋남)와 B(조용한 손실)를 따로** 본다.
종목 필터를 지우고 돌려 B 가 실제로 빨개지는 것까지 확인했다.

### 🔴 로스터가 낡으면 페이지가 통째로 사라진다 — 그게 설계다

`getKoreanPlayers()` 가 10일 넘으면 빈 배열을 준다(작업97). 낡은 로스터로 소속을
주장하는 것보다 페이지가 없는 편이 낫다. 사이트맵도 같은 함수를 쓰므로 같이 빈다.

### 검증

빌드 **617페이지**(605 + 12) · 가드 61개 전부 통과 · lint 0 ·
프리렌더 HTML 실측(제목 · description · h1 · 직답 리드 · canonical · 카드 4~22장 ·
FAQ 3~4문항) · 페이지 크기 65~257KB 로 같은 데이터의 팀 페이지(258~266KB)와 같은 자리.

🔴 관측 — **손흥민·이강인은 예정 경기가 0 이다**(MLS 는 Apple TV+, 라리가 편성 2건).
리드가 "앞으로 편성된 중계는 없습니다" 로 나간다. 그게 사실이고 우리 사이트가 답해야 할
것이지만, 최다 검색 이름의 페이지가 가장 얇다는 뜻이다. 2~4주 뒤 노출이 붙는지 볼 것.

---

## 작업126 — `/match/` 를 네이버·AI 봇에만 다시 열었다 (2026-09-16)

### 뒤집은 판단

2026-08-24 에 전 봇에서 막은 근거는 둘이었다. **비용**(ISR Writes 96%, Active CPU 최상위)과
**색인 가치 0**(GSC 3개월, 매치 1,330장 노출 0 클릭 0).

두 번째가 **GSC = 구글** 결론이다. 유입의 81%는 네이버고, 2026-09-07 AEO 측정에서
네이버 AI 브리핑이 인용한 페이지가 **전부 `/match/`** 였다. 구글 데이터로 네이버를 막고
있던 셈이다 — auto-memory `feedback_measure_where_traffic_is` 와 같은 실수다.

### 한 것

- `robots.txt`: **Yeti + AI 답변 봇 22개**에서 `Disallow: /match/` 제거.
  **전역(`*`) · Googlebot · bingbot · Daumoa 는 유지.** 비용 근거는 여전히 유효하고
  구글에서는 실측 가치가 0 이다. `/admin`·`/ig`·`/yt`·`/tt` 는 전 봇 그대로.
- **사이트맵은 `INCLUDE_MATCH_URLS=false` 유지.** 사이트맵은 봇별로 못 가르므로 올리면
  막아 둔 봇에게도 알리는 셈이고 크롤 양의 상한이 사라진다.
- **IndexNow 도 매치 제외 유지.** 참여 엔진이 **공유하는** 통지라 올리면 빙에게도 알려지는데
  bingbot 은 계속 차단이다 — "크롤 금지 URL 을 ping" 하는 2026-08-27 의 실수로 되돌아간다.

비용 상한은 작업124 에서 먼저 들어갔다(아카이브 매치 OG satori 렌더 제거 · revalidate 21600).
남는 비용은 아카이브 유니크 슬러그 **3,166건**의 온디맨드 SSR + ISR write 다. 종전 실측
속도(7일에 16K)면 월 6.8만이고, 작업124 뒤 예산(약 4만/20만) 위에 얹어 약 **11만/20만**.

### 🔴 되돌림 기준 — 2~4주 뒤 셋. ③이면 무조건 원복

1. 네이버 AI 브리핑 인용률 (기준선 **1/6**, 절차 `docs/seo-aeo-baseline-2026-09.md`)
2. 네이버 매치 쿼리 클릭 (기준선 **CTR 0%**)
3. Vercel 대시보드 ISR Writes · Active CPU (기준선 **244,795/200,000 · 8h33m/4h**)

원복 = 각 봇 블록에 `Disallow: /match/` 를 되돌려 넣는다. `test:robots-match` 가 어느 봇이
열려 있는지 잠그고 있으므로 그 테스트도 같이 고치게 된다.

### 🔴 전제 하나는 확인 전이다

**9/07 인용은 차단된 상태에서 일어났다.** 즉 AI 브리핑 인용은 여는 것과 무관할 수 있고,
여는 것으로 얻는 건 **네이버 웹문서 랭킹**이라는 별개 레인이다. 셋 중 값어치가 가장
불확실하고 계량기 위험은 가장 크다는 걸 알고 한 변경이다. 근거·상한·되돌림 절차는
`public/robots.txt` 의 재판정 주석에 전부 있다.

### 검증

빌드 617페이지 · 가드 **61개** 전부 통과 · lint 0 ·
robots 블록 전수 파싱으로 **차단 4 / 허용 22** 확인 · 매치 페이지 메타는 rich 매치에
`noindex` 가 없어(2,835/3,166) robots 를 열면 실제로 색인 가능한 상태임을 확인.

---

## 2026-09-21 · CLAUDE.md 에서 내린 옛 관측 항목

기한이 지난 판정 기준·완료된 관측이라 상시 지침에서 뺐다. 원인 추적용으로만 남긴다.

- **애드핏 노필 완결(작업90).** 관측은 적립금이 월 ~500원에서 오르는지 하나뿐이다 — 화면은 이미 정상이다. 작업86 결론(트래픽이 병목, 월 100만원엔 하루 20만명)은 그대로라 자릿수가 바뀔 근거는 없다.
  - **인라인 PC 는 지금 300x250** 이다(원래 728x90). 728 로 되돌리려면 유닛을 새로 만들고 `SLOTS.inline.pc` 를 바꾼 뒤 breakout(`min-[800px]:-mx-12`)과 규격별 `min-h` 를 되살려야 한다.

- 🔴 **판정 기준 (2026-08-19, 작업93)** — ①**구글 색인 54개**가 오르는지. 사이트맵을 58일 만에 다시 읽기 시작했으니(발견 848→2,164) 이게 첫 기준이다 ②네이버 "해설" 쿼리 클릭(`kbs n sports 해설` 213클릭 / CTR 7.3% 기준)이 제목 재배치로 움직이는지 ③**빙 세션 171**(구글의 2.6배)이 IndexNow 매치 추가로 느는지.

- 🔴 **오늘의 판정 기준 두 개 (2026-08-13, 작업88·89)**
  1. **내일 이후** 네이버 간단체크를 세 도메인(haeseol / chaeun / fadeby) 다시 돌려 **7/7** 인지. 오늘 ❌·⚠️ 였던 항목이 실제로 바뀌었는지 확인하는 자리다(계정당 하루 10회).
  2. **2~4주 뒤** 매치 쿼리 CTR **0%** 가 움직이는지. 움직이면 병목이 제목이었고(작업85·89), 안 움직이면 순위라 제목으로는 끝이다 — 그때 남은 레버는 권위(내부 링크·고유 데이터)뿐이다.

- **PWA 흰 번쩍 — 근본 원인 해결됨(작업51, 7/15).** 홈이 동적 렌더라 CDN 캐시가 꺼져 있던 게 원인이었고 `revalidate=60` 정적화로 엣지 즉시 서빙. SWR은 폐기(재도입 금지). **남은 확인**: 사용자 폰에서 앱 닫았다 열기 1~2회(옛 SW 교체) 후 번쩍 체감 확인. 그래도 남으면 iOS 런치스크린→웹뷰 핸드오프(OS레벨, 웹 제어 불가).

- **하이라이트 KBO 첫 실전 확인** — 작업48 가동됨. 저녁 KBO 종료 후 티빙 채널 매핑으로 자동 채워지는지 확인. 채움율 낮으면 maxResults 5→10 완화 검토.

- 틱톡 0조회수 — 캡션 스팸 신호 제거(작업54, 7/19) 후 1~2주 추이 관찰. **사용자 확인 필요: 앱에서 설정→계정 상태 + 각 영상 "추천 부적격" 표시 → 있으면 이의신청.** 안 풀리면 다음 레버 = 영상 독창성(TTS 보이스오버, AI컷→실사), inbox 수동게시 실험. 계정 warmup은 사람 몫

(2026-09-21 추가로 내림 — 둘 다 이미 라이브가 된 옛 계획: 선수 페이지는 작업125, 찜 푸시는 작업110)

- **선수 페이지 (2026-08 이후)** — 지금은 데이터가 없어서 보류(작업58 참조). EPL·분데스 개막(8/22)으로 유럽 팀 페이지가 생기면 코리안리거 허브(이정후→샌프란시스코, 손흥민→LAFC, 이강인→아틀레티코, 김민재→뮌헨)부터 검토.

- **경기 찜 푸시 알림** — 사용자 명확 요구: "⭐찜한 경기 득점 시 폰 꺼져있어도(화면off/앱닫힘) 알림"(카톡처럼). **저장소 Upstash→Vercel Blob로 변경**(별도 가입 최소화). **A단계 코드 작성됨**: `src/lib/push/store.ts`(Blob access:private, 구독1건=파일1건), `send.ts`(web-push VAPID), `/api/push/subscribe`·`/test`, `PushSubscribeButton`(푸터, VAPID 미설정시 자동숨김=현재상태). 레포 public이라 GH Actions 골 폴러 $0. **선행(사용자 셋업, 미완): ①`npx web-push generate-vapid-keys` ②Vercel 대시보드 Blob 스토어 생성(BLOB_READ_WRITE_TOKEN 자동주입) ③Vercel 시크릿 4개(NEXT_PUBLIC_VAPID_PUBLIC_KEY/VAPID_PRIVATE_KEY/VAPID_SUBJECT/PUSH_TEST_KEY).** 셋업 후 남은빌드 B(⭐찜UI=경기카드 별버튼+follows 저장)→C(시작·결과 발송 GH Actions)→D(실시간 골폴러, 득점후 30~60초·완전실시간은 무료론 불가). 플랫폼: 아이폰=설치필수, 안드/PC=설치없이 🔔버튼만. 상세 [[project_live_lineup_features]].

## 작업127 — 저녁 캐러셀 미게시 복구 + 가려져 있던 CI 빨강 6개 (2026-10-01)

- **증상**: 10/02 대상 저녁 게시에서 인스타 캐러셀만 빠짐(릴스·스토리·유튜브·틱톡은 정상).
- **원인**: 컨테이너 생성(`postMedia`)에서 Meta 가 `code:1 "An unknown error has occurred."` 를
  subcode·`is_transient` 없이 줬고, 재시도 분류에 안 걸려 0회로 죽었다. `media_publish` 전이라
  올라간 건 없었다 → `instagram.yml` 통째 재실행으로 캐러셀만 게시(중복 없음).
- **수정**: `isRetryableMediaCreate` 가 code 1·2 를 재시도. 게시(`publish`) 경로는 안 건드렸다.
- 🔴 **이 푸시로 CI 가 9/21 이후 처음 돌았고 빨갰다.** `유닛 테스트` 스텝은 `bash -e` 라
  **첫 실패에서 멈춘다** — 로그엔 1개만 보였고 로컬에서 61개를 전부 돌리니 6개였다.
  1. `schedule-quality` — SPOTV `2026 메이저리그 아메리칸리그 와일드카드 2차전 시카고 W:휴스턴` 의
     라운드 문구가 원정 팀명에 붙음. `stripEventPrefix` 가 `N차전` 을 닻으로 자른다(+ 저장된 3행 정정).
  2. `toss-picks` — `toss:refresh` 가 품절 상품을 `picks` 에서만 지우고 `slots` 는 남겼다. 같이 비우게 수정.
  3. `league-coverage` — `아세안 클럽 챔피언십` 네이버 후보 id 11개 전부 400 → 미지원 명시.
  4. `players` — 테스트의 독립 검사가 `LA다저스` ↔ `LA 다저스` 공백을 못 넘음(페이지는 정상).
  5. `hero-pick` — A매치 기간엔 클럽 경기가 없다. 실패 대신 skip.
  6. `asian-games` — 200KB 상한은 116건 시점 추정. 실측 1,084건·351KB(gzip 42KB) → 450KB.

## 작업128 — 소셜 조회수 진단 → 주인공 선정·제목·커버·영상 본문 개편 (2026-10-02)

화니 지시 "유튜브·인스타 조회수가 현저히 저조하다. 스스로 판단해서 1주일 안에 오르게 세팅해라."

- **실측(10/02)**: 유튜브 구독자 12 · 영상 287 · 총 79,703회. 최근 48편 중앙값 **118회**,
  최근 일주일은 9~82회. 인스타 팔로워 4 · 게시물 290 · 좋아요 0(조회수는 권한 없어 못 봄).
- **같은 주 유튜브 검색 실측**: 편성·일정 쇼츠도 **국가대표·대회**가 주제면 소규모 채널이
  1천~5만 회를 받는다(`대한민국 vs 중국 오늘 15시 아시안게임 축구 4강` 1.2만 ·
  `결승전은 한일전 … 일정` 5.3만 · `아시안게임 축구 방송사별 중계진` 8.6천).
  MLB 코리안리거 **결과** 영상은 수십만 회지만 전부 중계권사 하이라이트다(우리가 못 만든다).
- 🔴 **원인 1 — 주인공을 잘못 골랐다.** `heroScore` 에 국가대표 개념이 없어(월드컵만 예외)
  A매치·아시안게임이 최하 5점. 10/03 **아시안게임 남자축구 금메달전 한일전**이 후보 5위 밖이고
  히어로는 `KIA 13:40`, 10/02 A매치 베네수엘라전은 송성문 MLB 에, 10/06 우즈벡전은 `SSG` 에 밀렸다.
  → `isNationalTeamMatch` 티어(최우선 클럽보다 위). 월드컵 정렬은 그대로.
- 🔴 **원인 2 — 제목·커버가 이름 하나만 불렀다.** 대표팀 경기는 매치업·대회·시각으로 찾는다.
  `pickHeadliner` 가 원정팀을 집어 `대한민국 vs 베네수엘라` 의 주인공이 `베네수엘라` 가 되기도 했다.
  → `national-event.ts`(대회 라벨. 아시안게임 라운드는 `public/asian-games/*.json` 에서 유일
  일치만 — `남자 금메달전` → `남자축구 결승`, 상대가 일본이면 `한일전`) + 대표팀 전용 제목 풀
  (슬롯당 8) · 커버 풀(슬롯당 3) · 해시태그(`#대한민국 #한일전 #일본 #아시안게임`).
- 🔴 **원인 3 — 영상 본문을 읽을 수 없었다.** 캐러셀용 4:5 카드(글자 36px)를 9:16 에 넣어
  위아래 285px 검은 띠 + 한 장 1.8초. → `reel-list-card.ts` 9:16 목록 카드(시각 76px ·
  매치업 최대 60px · 장당 5경기 · 최대 2장 · 3.4~3.6초). 플랫폼별로 두 줄씩 들어 있던 같은
  경기를 접는다(`부산 KCC vs 창원 LG` ↔ `KCC vs LG` 도). 캐러셀 게시물은 종전 카드 그대로.
- **커버**: 대표팀 경기 날은 사진 대신 양 팀 국기 그래픽(아침의 분할 구도는 유지).
  그 외 날은 **A/B** — 대상 날짜의 일(日)이 홀수면 그래픽, 짝수면 사진(`coverArm`).
  사진 커버 287편의 결과가 위 숫자인데 사진이 원인인지 잰 적이 없어서 변수 하나만 가른다.
  판정 `npm run social:ab`(키 불필요, 이틀 지난 영상만, 팔당 6편 전엔 판정 금지).
- 국기 30개국 추가(`country-flags.ts` — 사이트 카드의 국기 폴백도 같이 늘어난다).
- 검증: 아침(10/02 베네수엘라)·저녁(10/03 한일전)·틱톡판을 로컬에서 끝까지 렌더해 프레임 확인 ·
  게시 텍스트 7종 출력 확인 · `tsc`·`lint`·`build`·테스트 62종 전부 종료코드 0.
- 🔴 **안 한 것 / 사람 몫**: ①인스타 `instagram_manage_insights` 권한(조회수를 여전히 못 본다)
  ②유튜브 Studio 트래픽 소스 확인 ③결과·기록 기반 쇼츠(코리안리거 성적·KBO 순위)는 설계만 —
  검색 실측상 수요는 그쪽이 훨씬 크다. ④로컬(Windows)에서 캔버스 이모지가 줄무늬로 깨진다
  (빅매치 카드 `🇰🇷`·스토리 `👆`). 러너(Ubuntu)에서 어떻게 나오는지 실제 업로드분으로 확인할 것.

## 작업129 — 소셜 v3 디자인 게시 적용 · 데이터 위생 경보 해소 · 글감 방향 전환 (2026-10-06)

- **소셜 v3** (화니가 시안 20여 차례 끝에 확정, 아티팩트 https://claude.ai/artifact/8ZsJ4Yh48zw2hy5eGdnuAG v21):
  1장 = TODAY/TOMORROW 마스트헤드 + 밀어서 잠금해제 유리 막대(실제 아이폰 동작: 2초 빛띠, 손잡이 한 칸에 글자 소멸, 끝에 닿으면 다음 장) ·
  2~5장 = 아이폰 알림 카드 + 서리 유리 입장권 · 공은 장마다 종목 공, 2장부터 · 아침 레드 / 저녁 블루 · Pretendard.
  `templates/social-v3/render.html` + `npm run social:v3`(Playwright 결정적 프레임 → ffmpeg). manifest 계약 그대로 →
  게시 스크립트 무수정. 워크플로는 **v3 실패 시 옛 생성 스텝으로 자동 대체 + 텔레그램 알림**.
- **썸네일 잘림 원인**: 쇼츠 썸네일·릴스 커버가 4:5 캐러셀 1장이라 9:16 틀에서 가운데만 보였다. 이제 글자·카드를
  9:16 안 4:5 띠(y 285~1635)·좌우 110 안에 두고, 캐러셀은 그 띠를 잘라 쓰고 커버·스토리·쇼츠 썸네일은 9:16 히어로.
  러너 렌더(`social-preview.yml -f design=v3`)로 피드 4:5 · 그리드 3:4 · 쇼츠 가림을 흉내 내 확인.
- **사진 셔플백** `hookBagIndex`: 게시 순번(0 = 10/06 저녁) 기반, 풀 183장 한 바퀴 전 반복 없음, 상태 파일 없음.
- **데이터 위생 경보**: `test:schedule-quality` 가 KOVO컵(SBS `KOVO컵 프로배구대회 여자부 A조`, KBS `NH농협컵 프로배구 대회`)
  파싱 실패로 크롤마다 울렸다. 파서·가드 수정 + 저장 행 5개 정정 + KOVO컵 스코어 미지원 등록 → CI 초록 복구.
- **글감 방향 전환**: "○○ 어디서 보나" 공식 폐기 → 이슈형 + **검색량 큰 이름**(`npm run keywords`) + 이슈 시점에 날짜 매칭.
  큐 10/07~10/23 교체, 클라우드 루틴 두 개(주간 글감·아침 초안) 지시문 개정. 우즈벡전 글 수동 발행, 글감 이슈 17개 닫음.
- 🔴 **실수 기록**: 시안 확인을 잘라 낸 캡처로 하다가 가로 잘림·모바일 46px 칸을 놓쳤다(화니 지적). CLAUDE.md 한도 가드를
  커밋 후에 돌려 한 번 넘긴 채 푸시했다(곧바로 정리).

## 작업130 — 지난주 알림 점검 · 쇼츠 썸네일 원인 규명 · 이슈 #75 큐 (2026-10-12)

- **알림 점검(10/05~10/12, GH Actions 로그 130개 기준 — 텔레그램 기록은 직접 못 읽는다)**:
  ①편성 크롤 데이터 위생 경보(10/05·10/06, KOVO컵 파싱) = 작업129 에서 이미 해결 ②예약 배포 1회 실패(10/11 04:28,
  Vercel Deploy Hook 이 GitHub secondary rate limit 으로 429) = 다음 회차부터 정상, 코드 조치 없음
  ③선발투수 크롤 1회 실패(10/05) = 일시 ④코리안리거 「편성 표기와 못 맞춘 팀 4건」 = CLAUDE.md 에 적힌 무해 경고.
  소셜 보고는 아침 4/4 · 저녁 5/5 전부 성공, 토픽 자동 발행 10/06~10/09 4편 정상.
- 🔴 **「썸네일이 첫 화면과 다르다」(화니가 손으로 고치고 있었다) — 원인은 유튜브 쇼츠 하나.**
  파일은 맞았다(커버 vs `reel-v3.mp4` 첫 프레임 평균 차 1.3/255). 플랫폼 실물을 받아 비교하니
  인스타 릴스 `thumbnail_url`·캐러셀 첫 장은 차 0.0, **유튜브 세로 쇼츠 썸네일만** 자동 프레임(`oar2` =
  「오늘 한눈에」 장, 차 41.2)이었다. `thumbnails.set` 으로 올린 커버는 가로 썸네일(`maxresdefault`)에만 붙는다.
  쇼츠 맞춤 썸네일은 2026-07-25 부터 **YPP 채널에만** 열렸다 → API 로는 못 고친다.
  9/28 영상의 세로 썸네일이 당시 API 로 올린 4:5 커버가 아니라 영상 첫 프레임인 것도 "사람이 골랐다"는 증거.
  → `thumb-check.yml`(KST 09:15·19:15, 게시 1시간여 뒤) + `src/scripts/social-thumb-check.ts`:
  세 채널을 insta-media 커버와 픽셀 비교, 다르거나 유튜브 미반영이면 **Studio 편집 링크**를 텔레그램으로.
  틱톡은 Display API 심사 전이라 못 보지만 `video_cover_timestamp_ms` 미지정 = 첫 프레임(API 문서).
- **이슈 #75 큐**: 추천 5개 중 4개 승인 + 5번(MLB 154경기, 검색량 18)을 글감 7번(레이예스 MVP, 17.8만)으로 교체.
  월요일 수동 1편 `coupang-play-sports-monopoly-exclusive-2026` 발행(국감 보도 4곳 교차, 쿠팡 입장은 미확인으로 명시).

## 작업131 — 유튜브 쇼츠 세로 썸네일 자동 교정 (2026-10-14)

- 화니: "왜 맨 처음 이미지를 썸네일로 못 하냐, 밀어붙여." 10/14 아침분(MD8WRIbbcaY)이 또 「미반영」.
- **실측으로 뒤집힌 것**: ①쇼츠 공개 페이지가 내보내는 건 `oar2.jpg`(HTML 확인). 자동 후보 3장은 **고정 비율이 아니다** —
  같은 16.9초 영상 5개에서 oar2 가 6.0초·9.6초로 갈렸다(yt-dlp 로 받아 30fps 프레임 매칭). 영상 쪽으로 맞추는 길은 없다.
  ②**Studio 데스크톱 썸네일 칸에 9:16 「파일 업로드」(최대 2160x3840)가 열려 있다.** 올리면 `sardefault.jpg` 가 생기고
  페이지가 그걸 낸다(커버와 차 0.8, 저장 후 20초 안). 작업130 의 "YPP 전용이라 사람 몫"은 API 한정으로만 맞았다.
  ③「동영상에서 선택」은 자유 프레임이 아니라 후보 3장(sd1~3) 중 고르기다 — 화니가 손으로 고른 건 후보 1번(oar1, 차 8.5)이었다.
- **자동화**: `src/scripts/yt-shorts-thumb-fix.ts` → `aside repl` 로 Studio 편집 화면을 열어 커버를 올리고 저장, 공개 썸네일 재확인.
  🔴 aside repl 은 `page.waitForTimeout` 이 없고 `setInputFiles` 가 세션 폴더 밖 경로를 거부한다 → 페이지 안에서 insta-media raw 를
  fetch 해 `DataTransfer` 로 file input 에 꽂는다. 이미 같으면 아무것도 안 해서 자주 돌아도 된다.
  Windows 작업 스케줄러 `한해설 쇼츠 썸네일 교정`(06:00 부터 30분마다 18시간, 로그온 시에만) — **이 PC(집)에만 등록**.
  로그 `generated/yt-shorts-thumb-fix.log`. 판정 공용 함수는 `src/lib/shorts-thumb.ts`(검사 스크립트도 이걸 쓴다, sar → oar 순).
- 검증: CLI `--force` 로 업로드→저장→공개 반영까지 1회, 작업 스케줄러 실행 2회 종료코드 0.

## 작업132 — 구글 크롤 실측 + 허브→토픽 링크 + 애드센스 코드 (2026-10-19)

- 🔴 **GSC 실측(10/19)**: 3개월 클릭 40·노출 385(3사이트 합산). 색인 **50**, 「발견됨 - 현재 색인이 생성되지 않음」 **589**
  (최종 크롤 「해당사항 없음」 = 한 번도 안 가져감). 한해설분 = 팀 83 · **토픽 63/73** · 아시안게임 23 · 선수 13.
  크롤링 통계 90일 2,229회(하루 ~25), **목적 「검색(발견)」 1% 미만**, 200 응답 97%, 평균 263ms — 기술 장애가 아니라 크롤 수요가 0 이다.
  URL 검사 「참조 페이지: 감지된 페이지 없음」. `/guide` 목록(색인됨)이 72개 글로 링크하는데도 안 가져갔다 → 링크만으로 풀리진 않는다(외부 신호가 본질, 추정).
- **허브 → 토픽 링크**: 리그·플랫폼·팀 페이지 하단 「관련 Topic」 최신 3편(`RelatedGuides` · `src/lib/guides/related.ts`).
  매칭은 제목+keywords 만(본문까지 보면 플랫폼명이 거의 모든 글에 걸린다). 맞는 글 없으면 블록 없음. 빌드 시 계산이라 부하 없음.
- **애드센스 코드**: head 에 `adsbygoogle.js` 스니펫(종전 메타 태그만, 코드 0). 화니 결정 = 자동 광고 켜도 됨. 심사 모드(광고·홍보·인트로 끄기)는 화니가 거절.
- **GSC 색인 생성 요청**(Aside, 하루 ~10건): 10/19 확인 6건 — `/postseason/kbo` · `/commentary/stats` · lg-twins · lee-kang-in-atletico-two-months · kt-2026 · coupang-play-monopoly.
  Aside 끊겨 `nlds-2026-…` · `/team/kbo-LG` · `/team/kbo-KIA` 미확인.
- 재측정 = 2~3주 뒤 GSC 「페이지」 색인 수(기준 50) · 발견됨-미색인(기준 589) · 크롤 통계 「검색」 비율(기준 <1%).
- 애드센스 재심사 요청 가능일 **10/29**. 거절 사유 「가치가 별로 없는 콘텐츠」 그대로.

## 작업133 — 전 메뉴 실측 QA · 오류 일괄 수정 (2026-10-22)

Aside 로 홈·매치·순위·토픽·리그·종목·플랫폼·팀(173장 전수)·선수·포스트시즌·아시안게임을 열어 보고 고쳤다. 콘솔 에러는 0, 문제는 전부 데이터·연결·문구였다.

- 🔴 **선발 미발표 오표시** — `crawl-starters` 가 「오늘부터 7일」로 파일을 덮어써 날짜가 넘어가면 지난 경기 선발이 사라졌다(10/20 LG-KIA: 타순표엔 선발이 있는데 「선발 매치업」은 미발표). → 이전 값과 병합(`starters/merge.ts`, 14일 보존) + 2일 전부터 재수집.
- 🔴 **팀 상세정보가 다른 종목으로** — `findTeamForSchedule` 이름 폴백에 종목 스코프가 없었다(삼성화재→KBO 삼성, 울산 현대모비스→K리그 울산, WNBA 애틀랜타→MLB). → `sport` 인자.
- 🔴 **끝난 경기 LIVE·무점수** — 배포가 GH 지연으로 몇 시간 밀리면 빌드 결과가 낡는다. 홈은 시작 24h 안·빌드가 미종료인 경기가 있으면 `/api/live` 1회, 매치 페이지는 3h 폴링 뒤 24h 까지 1회. 카드는 예상 종료+3h 지난 `live` 를 접는다.
- 🔴 **열리지 않은 KBO 포스트시즌 경기** — 티빙이 「필요 시 개최」 4·5차전을 그날까지 남긴다. `dropUnplayedAfterClinch`(와일드카드 4위 어드밴티지 포함) → 허브·편성 목록에서 빼고 매치 페이지는 「열리지 않은 경기」 안내.
- 🔴 **홈·원정 성적 무승부 과다** — 취소 경기(0:0)를 무로 셌다. `finished` 만.
- 🔴 **팀 매칭** — 순위표·편성 표기 차이(맨체스터 시티↔맨시티 등)를 alias 표(축구 리그만)로 묶음 · 접두는 단어 경계만(포르투≠포르투나) · U19·여자 제외. 팀 페이지 173→202, 서울·수원이 서울E·수원FC 경기를 잡던 것 해소.
- 🟠 매치 최근 5경기 = 카드 주인 팀 기준 점수 + 중복 제거 · 미리보기 성적은 그 경기 대회 순위표 먼저(다른 리그면 리그명) · MLB 는 지구 순위(`rankScope` 「NL 동부」) + 순위 직답은 전체 승률 · tvN 「프로농구」→`KBL` + 티빙 구단명(`canonicalNames`) · 엠블럼 없으면 이니셜 배지(사이트 로고 금지) · 종목 페이지 「다른 종목」은 `eligibleSports`(배구→/sport/baseball 404) · 아시안게임 대회 후 문구 · 컨퍼런스리그 `uecl` 연결 · 챔스 alias 6건(10/22 실측 대조) · 폴리그 파싱.
- 그대로 둔 것: 홈 히어로 문구(화니 결정 문구) · 토픽 slug `kbo-wildcard-2026-kia-doosan`(URL 변경 비용) · 카드 최근전적 좌우 반전(가운데가 최신 — 의도).

## 작업134 — 미개최 경기 푸시 차단 · 농구 순위 · 배구 엠블럼 (2026-10-22)

- 🔴 **미개최 KBO 경기는 원본에서 뺀다.** 푸시 발송·소셜 게시는 레포 `schedule.json` 을 그대로 읽어 작업133 의 사이트 필터를 안 탄다. 판정을 `kboPhantomKeysFrom`(kbo-postseason.ts) 하나로 모으고 `prune:kbo-phantoms` 가 편성 크롤 끝·결과 크롤 직후(시리즈가 끝나는 그 시점)에 `schedule.json` 에서 지운다. 아카이브는 남긴다(매치 페이지 「열리지 않은 경기」 안내용).
- 🔴 **KBL·NBA 순위 수집** — `standings.basketball` 이 비어 KBL(10/3 개막)·NBA 팀은 팀 페이지·순위가 없었다. 네이버 `statistics/categories/{kbl|nba}/.../teams`. 로고는 `team/<cat>/default/<teamId>.png`. 🔴 농구 `lastFiveGames` 는 최근→오래된(야구와 반대). NBA 순위는 컨퍼런스 단위(`rankScope` 「동부」). 팀 페이지 +16(KBL 10·NBA 6, 0경기 팀은 경기 치르면 생긴다).
  - 🔴 농구는 리그 계열로 자른다(`sameLeagueFamily`) — WNBA 「골든스테이트」·「애틀랜타」가 NBA 팀과 이름이 같다.
  - NBA 는 리그·순위 페이지가 없어 `leagueHubHref` 가 `/sport/basketball` 로 보낸다(없는 `/standings/nba` 404 방지).
- **배구 엠블럼** — `team/kovo|wkovo/default/<id>.png` 14팀, 종목이 배구일 때만(「정관장」이 KBL 과 겹친다). V리그 순위는 10/31 개막 뒤 시즌 코드가 바뀌면 수집 추가.
- **로고 조회를 종목별로** — `resolveTeamLogo(name, sport, league)`. 수기 표 「애틀랜타」·「미네소타」가 NBA 로고라 SPOTV TV MLB 짧은 표기에 NBA 로고가 붙고 있었다(기존 버그). WNBA 는 NBA 로고 금지.

## 작업135 — 홈 카드 경기 단위 · 페이지 경량화 · 미리보기 신선도 · 사실 게이트 · 농구/배구 순위 탭 (2026-10-22)

- **홈 = 경기당 카드 한 장** (`groupSameGame`, 화니 결정). 같은 날·종목·두 팀(순서·표기 무관) + 시각 차 90분 이내 = 한 경기. 대표 시각 = 가장 늦은 행(이른 쪽은 TV 사전방송). 채널별 해설은 `coverage` 에 쌍으로 남기고 카드에 [플랫폼][해설] 을 채널마다 단다. 플랫폼·해설 필터는 접은 뒤 `coverage` 로 본다. 🔴 채널이 둘 이상이면 PC 에서도 카드 아래 줄(상단 한 줄은 리그명이 잘린다) — `test:card-layout` 갱신. 히어로 「N경기 중 한국어 M경기」도 같은 단위.
- **리그·플랫폼·종목 페이지 = 오늘·내일만 카드**, 3일째부터 한 줄 목록(`FULL_CARD_DAYS`). `/sport/soccer` 1.18MB · `/platform/coupang-play` 962KB 가 원인이었다(FOT).
- **AI 미리보기 신선도** (`insights/freshness.ts`) — 생성기는 경기 2일 안 + 글이 경기일보다 3일 넘게 앞서면 다시 만든다. 화면은 4일 넘게 앞선 글을 숨긴다(데이터 미리보기가 대신).
- **토픽 사실 게이트** (`guides/fact-check.ts` · `check-guide-facts.ts` · auto-publish-draft.yml) — 이미 끝난 KBO 포스트시즌 시리즈를 진행형으로 쓴 문장이 있으면 머지 안 함 + 텔레그램. 데이터는 main 최신본으로 본다. 현재 76편 오탐 0, 10/22 삼성 글 원문은 잡힌다.
- **팀 홈·원정 성적** 아래 「한해설이 수집한 N경기 기준 (시즌 M경기 중)」.
- **홈 히어로 문구** 「[한국어] 해설인지 [현지] 해설인지」(화니 승인, 중복 단어 제거).
- **순위 페이지 농구·배구 탭** — KBL·NBA(동·서부 표 분리, 무 칸 숨김). V리그는 `isSeason=Y` 일 때만 수집(비시즌엔 지난 시즌이 현재 순위로 나간다) — 🔴 **10/31 개막 후 확인할 것**: 수집됐는지 · `lastFiveGames` 방향 · `/team/v-league-*` 생성.


### (CLAUDE.md 에서 옮김, 2026-10-22) 토스쇼핑 쉐어링크 셋업 완료 기록

  **셋업은 끝났다(2026-09-14).** Open API 사용 승인 · 키 3개 `.env` + OneDrive 공용 파일 ·
  출발지 IP `115.95.74.147` 등록 · `toss:check` 전 항목 통과 · 상품 2건 발급.
  🔴 **다른 PC 에서 쓰려면 그 PC 의 IP 를 추가 등록**해야 한다(업체당 10개, `toss:check` 가 찍어 준다).
  🔴 **호출 위치는 이 PC 로 확정.** Vercel 함수도 GH Actions 도 나가는 IP 가 고정이 아니다
  (GH 는 Azure 대역 수천 개라 10개 제한에 절대 못 들어간다). 결과 JSON 을 레포에 커밋해 쓴다.
  고정 IP 프록시는 유료라 안 쓴다.


- (CLAUDE.md 에서 옮김) `test:league-coverage` 빨강 → 2026-09-14 통과 확인(작업116 에서 정리).

## 작업136 — 실측 기반 SEO/AEO 정비: NBA 허브 · 라운드 제목 · 낡은 사실 정정 (2026-10-23)

실측(aside): GA 28일 세션 7,103 이지만 10/15~22 는 1,084(하루 ~135, 아시안게임 기간의 절반) ·
AI Assistant 8일 30세션(28일 471 → 거의 소멸) · Vercel 30일 FOT 11.74/10GB · ISR 202K/200K · CPU 5h04m/4h.
네이버 SERP 24쿼리(curl): `NBA 중계`·`한국시리즈 중계`·`플레이오프 중계`·`한국시리즈 일정`·`손흥민 경기 중계`·
`해외축구 중계 일정` 에 haeseol 0. AI 브리핑 블록 2건(쿠팡플레이 해설·스포츠 중계 편성표) 안 출처에 haeseol 0
(9월 1/6 → 0/6, 출처는 공식 방송사·블로그·카페).

- `/league/nba` 신설 — 7일 편성 리그 1위(20경기, 쿠팡플레이 한국어 해설 13)인데 404 였다. 가이드·FAQ 근거 = 쿠팡플레이 개막 보도.
- `/postseason/kbo` 제목·설명을 다음 경기 라운드로(`KBO 플레이오프 중계·일정` → 한국시리즈 땐 `2026 한국시리즈 중계·일정`).
- 직답 리드: 오늘 경기 없을 때 다음 경기 **채널**을 같은 문장에 넣음("…이고, 티빙에서 중계합니다").
- 🔴 정적 SEO 문구 낡은 사실 정정: 손흥민=토트넘 · 이강인=PSG(라리가 FAQ 는 "라리가 아님"이라고 반대로 답하고 있었다) ·
  김하성 "(현 소속팀)" · 순위 페이지 시즌 `2025-26`(데이터는 이미 2026-27). **로스터가 바뀌면 FAQ·가이드·제목의 선수 언급도 같이 볼 것.**
- 검색광고 API(`npm run keywords`)가 전 키워드 `< 10` 을 돌려준다(9월 나고야 725,500 → 18). 계정 상태 확인 필요.
- CLAUDE.md 40,058자(한도 초과, CI 빨강) → 낡은 9/14 Vercel 수치 줄여 통과.

## 작업137 — 방송사 공식 해설진 섹션 · KBO 제목 (2026-10-23)

서치어드바이저 7일: "해설" 쿼리 노출 927·클릭 91(CTR ~10%)인데 상당수가 **누가 해설하나**를 찾았다
(`mbc 야구 해설` 315 · `kbs 야구 해설` 155 · `kbsn sports 야구 해설위원 일정` CTR 44%). 페이지에 이름 0.

- `npm run crawl:commentators` → `src/data/commentators.json`. `crawl-korean-players.yml` 이 매일 같이 돈다.
  🔴 **공식 명단 페이지가 있는 방송사만** — 10/23 기준 KBS N(`kbsn.co.kr/section/index7.html`)뿐. MBC+·SBS·tvN·SPOTV 는
  공식 사이트에 명단이 없다(sbssports.co.kr 은 비공식). 생기면 `SOURCES` 에 한 줄 추가.
- 노출: `/platform/kbs-n-sports`(전 그룹) · 리그 페이지는 **가이드 중계사에 있는 방송사 × 그 종목만**(`/league/kbo`·`/league/v-league`).
  확인일 14일 넘으면 섹션이 저절로 빠진다. 경기별 배정은 편성 데이터에 없다 — 지어내지 말 것. 가드 `test:commentators`(하드코딩 금지 포함).
- KBS N 페이지는 한 `section` 안에 머리(title02)가 여럿이다 — 섹션 단위로 자르면 배구에 야구·농구가 섞인다(첫 구현 버그).
- `/league/kbo` 제목 `오늘 한국 프로야구 LIVE 일정` → `오늘 프로야구 중계·한국어 해설` (`프로야구 중계` 7일 노출 25,574 · 11위).
- 빈 상태 「전체 편성표 확인하기」 링크 20px → `after:-inset-y-3`. design:audit 경로에 kbs-n-sports·v-league·nba 추가.
- (작업137 후속) `/standings/kbl`·`/standings/nba` 단독 페이지. `/standings` 허브 탭은 한 URL 이라 `KBL 순위`·`NBA 순위` 쿼리를 받을 페이지가 없었다(30일 농구 순위 노출 0). NBA 는 컨퍼런스 분리 표, 리드 문구 「컨퍼런스별」. V리그는 10/31 개막 뒤 데이터가 생기면 연다.

### 네이버 API TLS 1.3 장애 복구 (2026-11-01)

- 증상: 2026-10-26 15:05 KST 이후 스코어 갱신 없음 · `/api/live` 0건 · `standings.json` 전 리그 0건 커밋.
- 원인: `api-gw.sports.naver.com` 이 TLS 1.3 에서 요청을 받고 응답하지 않는다. curl·Node 모두 TLS 1.2 로 제한하면 0.1초에 200. 네이버 쪽 변경 이유는 모른다.
- 수정: `naverFetch`(TLS 1.2 고정)로 호출 일원화 · 순위·전적·선발 전부 실패 시 기존 파일 유지 후 exit 1 · `uptime.yml` 수집 멈춤 감시 · `crawl-results.yml` 에 `from` 입력 추가.
- 같이 고친 것: WKBL·V리그(남녀) 스코어 수집 추가 · `2026 KBO 플레이오프 4차전 삼성:KIA` 파싱 버그와 아카이브 행 복구 · 테스트 오탐 2건(`하나은행`, 밀란 더비).

**2026-11-01 추가 실측 — 위 「원인」은 절반만 맞다.** TLS 1.2 로 되는 건 집 PC 뿐이다.
- GH 러너(미국 Microsoft): TLS 1.2·1.3 모두 12초 무응답. 같은 러너에서 `www.naver.com`·`m.sports.naver.com`·`apis.naver.com` 은 정상.
- Vercel(`icn1` 서울로 옮겨 시험): TLS 1.2 는 약 1초에 ECONNRESET, 기본 fetch 는 타임아웃. 리전 변경은 효과가 없어 되돌렸다.
- 그래서 코드 수정만으로는 `/api/live` 와 매시 수집이 살아나지 않는다. 10/25~11/01 데이터는 집 PC 에서 한 번 채운 스냅샷이다. 이후 수집 방식은 화니 결정 대기.

**2026-11-01 복구 방식.** 집 PC 작업 스케줄러 2개. `tools/naver-crawl-hourly.ps1`(매시 13분, 전용 복제본 `%LOCALAPPDATA%hanhaeseol-crawl`) · `tools/live-relay.ps1`(5분마다 깨움, 경기 있을 때만 60초 폴링 → `/api/live/ingest` → Runtime Cache TTL 30분 → `/api/live`·알림). 재등록 = `tools/register-naver-tasks.ps1`. GH 크롤은 지우지 않았다. 로컬에 `YOUTUBE_API_KEY` 가 없어 집 PC 수집분은 하이라이트 검색을 건너뛴다.

**2026-11-01 진짜 원인과 최종 복구.** 위 「클라우드 IP 차단」과 「집 PC 복구」는 틀렸거나 임시였다. 같은 GH 러너에서 실제 Chromium 은 200, 브라우저 헤더·HTTP/2 를 넣은 curl·Node 는 무응답이다. IP 가 아니라 요청 방식(지문으로 추정)으로 거른다. 화니 승인으로 GH 수집을 Chromium 경유로 옮기고(`tools/naver-browser-preload.mjs`, 끄려면 워크플로의 NODE_OPTIONS 만 뺀다), 폴러를 `live-relay.ts` 로 바꿨다. 집 PC 스케줄러 2개는 삭제했다. 네이버 공식 API 가 아니라 필터가 강화되면 다시 멈출 수 있다.

**같은 날 라인업·하이라이트 복구.** `/api/lineup`·`/api/lineup-baseball` 도 Vercel 에서 막혀 있어 중계기가 원문을 받아 Runtime Cache(14일)에 올리고 라우트가 먼저 읽는다. 지난 경기 채우기 = `gh workflow run push-live.yml -f lineup_days=14`. 하이라이트는 매시 수집이 최근 14일 빈 경기를 10건씩 돌아가며 메운다.

**2026-11-01 Vercel 사용량 절감(실측 기반).** 홈 방문 1회 prefetch RSC 12건·1.2MB(압축 해제) → 전 Link `prefetch={false}`. Vercel 에서 실패가 확정된 네이버 호출 4곳 제거. 라인업 CDN 캐시 120초→600초(없을 때 30초→300초). 중계 업로드는 매분 → 스코어·상태 변화 시 + 3분 간격. 실제 한도 수치는 대시보드에서 확인해야 한다(Hobby 는 API 로 못 잰다).

**2026-11-02 홈 전송량 실측.** 실제 전송 기준 PC 4.9MB 중 ESPN 원본 로고가 3.0MB(62%), 홈 HTML 은 53KB. 긴 class 를 다 줄여도 압축 후 1KB 라 마크업은 손대지 않았다. `proxyLogo` 가 ESPN 로고를 160px 축소본으로 받는다(228개 평균 59KB → 14KB). `SOC(790)`(샤바브 알 아흘리)는 원본부터 404.

**2026-11-02 대시보드 실측 후 추가 절감.** 30일(10/02~11/01) FOT 11.41/10GB · ISR Writes 145K/200K · Active CPU 5h/4h. 12시간 Active CPU 1위가 OG 이미지(63회 49초). 맞춤 OG 는 경기 전후 하루만. ISR 읽기 바이트는 HTML 원본 크기로 잡혀(최대 734KB) 칩 class 를 CSS 로 옮겼다. 안 쓰던 Geist 폰트 제거.

## 작업138 — 🔴 Vercel 계정 잠김(이슈 #96) · 요청 시점 렌더를 빌드로 옮김 (2026-11-14)

### 사실 (실측)

- 2026-11-14 07:33 KST `uptime.yml` 이 세 사이트 `402 DEPLOYMENT_DISABLED` 를 감지해 이슈 #96 을 열었다.
- Team API `softBlock`: `reason: FAIR_USE_LIMITS_EXCEEDED` · **`blockedDueToOverageType: fluidCpuDuration`** ·
  `blockedAt` 2026-11-14 04:27 KST · **`unpauseAt` 2026-12-14 04:27 KST**. 플랜 `hobby`, `blocked: null`.
  잠긴 동안 Deploy Hook 은 2xx 를 주지만 **배포가 안 생긴다**(마지막 READY = 02:09 KST).
- 화니 결정: **Pro 안 감(돈 0 원칙). 12/14 자동 해제를 기다리고, 다시 안 넘게 줄인다.**
- Hobby 에서 읽히는 사용량 = `GET /v2/usage?type=requests&from=<ISO .000Z>&to=…` (팀 토큰).
  함수 호출 하루 2.6~5.8천 건, 프로젝트 99~100% hanhaeseol. Observability 쿼리는 402(Pro 전용).
- 근거로 쓴 두 숫자: ①11/02 대시보드 ISR Writes 145K/30일 ≈ 하루 4,800 ≈ 함수 호출 수 → **함수 호출의
  대부분이 페이지 렌더**. ②최근 프로덕션 배포 100건(16.7일)에서 간격이 6h 를 넘은 게 28번(하루 1.7번),
  평균 1.2h 초과, 최장 8.7h — GH 가 예약 배포를 30분~2시간 늦게 깨운다. `revalidate = 21600` 이
  "거의 발화 안 하는 안전망" 이라던 전제가 틀렸다.

### 한 것

1. **`/match/[slug]` 보존 기간(14일) 안 전부 빌드** — `src/lib/match-prebuild.ts`. 189 → 448장.
   종전엔 지난 경기를 요청 때 SSR 했고 배포마다 캐시가 비워져 봇이 다시 굽게 했다(12h CPU ~75% 이던 항목).
   🔴 `dynamicParams` 는 **true 유지** — 2026-05-13 `false` 에서 Linux 빌드 한글 슬러그 전부 404 사고(커밋 40127e02·401e54c4).
2. **매치 OG 를 파일 컨벤션에서 `/og/match/[slug]` 라우트로** — 빌드 때 경기 전후 하루(66장)만 굽고 런타임은 렌더 없이 307.
   🔴 **컨벤션이 주입하던 og:image 는 한글 슬러그를 이중 인코딩**(`%25EB…`)해 구운 PNG 경로와 안 맞았다 —
   종전엔 런타임 렌더가 흡수해 보이지 않았다. 이제 페이지가 `matchOgImageUrl()` 로 단일 인코딩 주소를 직접 건다
   (전후 하루 밖은 `og-default.png`, 함수를 안 깨운다). 근거 주석 `src/lib/match-og.ts`.
3. **가이드 OG 빌드 생성**(85장, `dynamicParams=false`). 종전엔 요청마다 satori.
4. **OG 폰트·로고는 빌드 중 `public/` 을 fs 로**(`src/lib/og-assets.ts`). 종전처럼 haeseol.com 에서 받으면
   잠긴 동안(402) 빌드가 깨진다.
5. **`revalidate` 21600 → 32400(9h)** 전 페이지 + rss·llms-full. 최장 배포 간격보다 길게. 정본 주석 `src/app/page.tsx`.
6. 가드: `test:match-prebuild` 신설(CI) · `test:revalidate-budget` 하한 32400 · `robots-match`·`match-retention` 갱신.
   **`test.yml` 에 `build` 잡 신설** — Linux `next build` + OG 가 PNG 로 구워졌는지 센다.

### 검증

- 로컬 `next build` 성공(66초). 프리렌더 616 → 1,037(매치 448 · 매치 OG 66 · 가이드 OG 85), PNG 151장 전수 시그니처 확인,
  카드 1장 눈으로 확인(한글 폰트·로고 정상). `next start` 실측: 지난 경기 페이지 HIT · 한글 경기 og:image → PNG HIT ·
  목록 밖 OG 307(s-maxage 86400) · 없는 매치 404 · 14일 밖 410 · 홈·리그 `s-maxage=32400`.
- 🔴 **Windows 로컬에서 `next/og` 빌드 렌더는 안 된다** — `@vercel/og` 가 `path.join(import.meta.url, …)` 로
  file URL 을 만들어 `Invalid URL`. 로컬 확인 때만 `node_modules` 를 임시로 고쳤다가 원복했다. Linux 확인은 CI `build` 잡.
- CI 테스트 71/72 통과. `test:league-coverage` 는 변경 전에도 빨갛다(`NBA G리그`·`연령별 남자축구 국가대표팀` 매핑 없음, 데이터 쪽).
- 리뷰 에이전트 지적 반영: 빌드 중 날짜 재검사 제거(KST 자정을 넘기는 빌드가 전날 경기를 307 로 굽는 문제).

### 남은 것 · 판정

- **12/14 04:27 KST 해제 뒤** 첫 배포가 READY 인지, 세 사이트 200, #96 자동 닫힘 확인.
- 해제 후 2~4주 대시보드 Usage(30일): Active CPU 4h 아래로 들어오는지가 판정. 안 들어오면 다음 레버 =
  배포 4→2회(화니 결정) · `/api/push/dispatch` 호출(하루 ~100, 추정 월 CPU 4%) · 404 슬러그 렌더(team/league 등 `dynamicParams` true).
- 빌드 시간이 늘었다(로컬 60초대 → Vercel 실측은 해제 뒤). 빌드 시간은 Active CPU 한도 밖이다.

### 작업138 후속 — 잠금 기간 소음 정리 + 전수 점검 (2026-11-14)

에이전트 3개로 전수 점검(용량·한도 / 에러·자동화 / 레포 용량·보안). 🔴 실제 고장·시크릿 노출은 0건.

- **402 소음 3곳 정리**(해제일까지 같은 실패가 쌓이는 것):
  `push-notify.yml` 402+`DEPLOYMENT_DISABLED` → 경고 후 exit 0(하루 3~4건 빨간 실행이었다) ·
  `live-relay.ts` 차단 응답을 보면 즉시 종료(종전엔 `ingest HTTP 402` 를 3시간에 162번 삼키고 **초록**) ·
  `crawl.yml` `ACCOUNT_BLOCKED` 는 경고 + 텔레그램 생략(편성 갱신마다 같은 알림이 갈 뻔했다). 차단 추적은 uptime #96 하나.
- `league-coverage`: `NBA G리그`·`연령별 남자축구 국가대표팀` 미지원 명시(실측 근거는 테스트 주석). CI test·build 처음으로 둘 다 초록.
- 로컬 `.git` 1.2GB → 300MB: `insta-media`(force-push 브랜치) 원격 추적 reflog 만료 + `gc --prune=now`. 히스토리 재작성 없음.
- 배포 훅은 201 이지만 잠긴 동안 배포가 안 생긴다(수동 실행으로 재확인, 최신 READY 여전히 02:09).

**보류 — 판단·검증이 먼저인 것**
- `team`/`league`/`platform`/`standings` `dynamicParams=false`: 목록 밖 슬러그 SSR 을 없애지만, 한글 슬러그가
  `false` 에서 프로덕션 200 인지 **라이브 확인 기록이 없다**(`player` 는 false 로 프리렌더되지만 라이브 확인 없음,
  매치는 2026-05 같은 설정에서 전부 404 사고). **해제 뒤 `/player/<한글>` 이 200 인지 먼저 보고** 적용.
- 배포 4→2회(화니 결정): 배포마다 CDN·ISR 이 비어 전 페이지(HTML 원본 95MB)를 다시 내보낸다. FOT 계량 방식은 미확정.
- `/api/emblem` 정적화(고유 558개) · 아시안게임 허브 540KB(대회 뒤 처리는 2026-10-07 화니 결정으로 유지) ·
  허브 JSON-LD 축소 · 아카이브 JSON 월별 분할(월 +1.1MB 성장, 함수 250MB 한도는 수십 년 여유).

## 작업139 — 소셜 오게시 3건 (2026-11-20)

- 🔴 **원인 하나가 둘을 냈다: `ubuntu-latest` = Ubuntu 26.04 (2026-11-16~).** Playwright 1.59 가
  `does not support chromium on ubuntu26.04-x64` 로 설치부터 죽었다. → ①소셜 v3 렌더 8회 연속 실패,
  옛 디자인(옛 카드·옛 후킹)으로 대신 게시 ②결과·순위·선발·로스터·라이브 크롤 전부 실패(나흘).
  크로미움 쓰는 워크플로 9개를 `ubuntu-24.04` 로 고정, 가드 `test:workflow-yaml`. **러너를 올릴 땐 Playwright 지원부터.**
- **11/17 "대한민국 vs 멕시코"** = 실제 경기(U-21 친선, 천안 19:00)였지만, 같은 날 A대표 카타르전(22:30)을
  시각 순서로 이기고 히어로가 됐고 "축구 A매치" 로 라벨됐다. → 국가대표 티어 안에서 A대표 우선,
  연령별은 `연령별 대표팀 축구`(연령이 적혀 있으면 `U-21 대표팀 축구`). `isAgeGroupNational`.
- **후킹 주어 분기**: 대표팀 > 코리안리거 > **팀 대표 선수**(신규) > 팀명. 대표 선수는 게시 직전
  `npm run hero:star` 가 네이버에서 받는다 — 농구 프리뷰 `teamTopScorePlayer`(NBA)·`efficiencyTop3`(KBL),
  배구 `topPlayer.POINT`, 축구 시즌 기록 최다 득점자. WKBL 프리뷰는 비어 있어 팀명으로 돌아간다. 야구 미구현(비시즌).
  🔴 농구·배구는 `results.json` 의 gameId 가 있어야 한다 — 결과 크롤이 죽으면 조용히 팀명 주어로 떨어진다.
- 틱톡 캡션이 `pickHeroMatch` 를 직접 불러 연속 방지 감점이 빠져 있었다 → `pickHeroForDate` + 같은 분기.
- **후속(같은 날, 화니와 하나씩 확인)**:
  - 후킹 주어 분기 = 대표팀 > 코리안리거 > 팀 대표 선수(`hero:star`) > 야구 선발 맞대결(`starters.json`) > 매치업 + 순위 사실(`team-fact.ts`, 3연승·3연패↑ 또는 3위 이내) > 매치업.
    V리그 한 글자 등록명(`쇼`)은 프리뷰 `playerList` 정식 이름으로. WKBL 은 프리뷰가 비어 **직전 경기 득점 1위**(`/record`, 10점↑).
    결과 크롤이 죽어도 `/schedule/games` 로 gameId 를 직접 찾는다.
  - 히어로 서열 = 한국어 해설만 · 대표팀 > 주요 축구 = KBO·MLB 포스트시즌 > 주요 야구 > NBA > KBL = V리그 > 비주류 > WKBL.
    포스트시즌 판정 KBO = 네이버 gameId 비연도 접두(`5555…`), MLB = StatsAPI 시즌 날짜(`standings.json` `mlbSeason`).
    8/1~11/25 시뮬레이션 117일 중 20일 변경, 가을야구 날은 그대로 야구.
  - 순위 크롤에 WKBL 추가, `/standings` 농구 탭 순서 NBA·KBL·WKBL(사이트 반영은 Vercel 해제 후).
  - `social-preview.yml` 이 `hero:star` + `hook-preview.ts` 로 나갈 문장을 찍는다(게시 없음).
  - 11월 텔레그램 알림 역추적·조치는 `docs/next-session.md` 2026-11-20 절.

## 작업140 — Vercel 한도 2차 절감: 배포 하루 2회 · dispatch 조기 종료 (2026-11-20)

### 사실 (실측)
- `v2/usage?type=requests` 잠기기 전 30일: 함수 호출 하루 2.6~5.8천 · 0.5~1.1 GB-h, 99% hanhaeseol(채운 하루 ~8회).
  Hobby 는 경로별 분해가 없다(`v1/billing/charges` = `costs_not_found`). 토큰 = `vercel login` 의 `auth.json`(만료 시 기기 승인 링크로 재로그인 가능).
- 배포가 예약 4회 + **편성 크롤(crawl.yml) 하루 3회 갱신마다 훅** = 실제 하루 ~7회였다(crawl 실발화 KST ~13·18·23시).

### 한 것
1. `deploy.yml` cron 4 → 2(KST 07:20·17:10, 출근·저녁 피크 전 — 화니 지시). crawl.yml 의 배포 트리거·폴링·빌드 실패 텔레그램·IndexNow 를 `deploy.yml` 로 옮겼다. 훅 호출처 = deploy·auto-publish-draft 둘.
2. 날짜 의존 페이지 `revalidate` 32400 → **72000**(최장 간격 14h + GH 지연 2h). rss·llms-full s-maxage 도 같이. 홈 "오늘"은 클라이언트 계산이라 자정 넘김과 무관.
3. `/api/push/dispatch` 가 구독자부터 보고 0명이면 편성·결과 JSON·발송기록을 안 읽고 끝낸다(커밋 27b4061e).
4. 가드: `deploy-budget`(2회 · crawl 은 훅 금지 · deploy 가 폴링·알림 보유) · `revalidate-budget` 하한 72000.

### 남은 것
- 12/14 해제 뒤: 첫 예약 배포 로그에 READY 폴링이 찍히는지, 하루 함수 호출 수(위 API)가 11/14 이전 대비 얼마나 줄었는지.
- 편성 변경은 다음 예약 배포까지 최대 ~14h 늦게 뜬다(화니 수용).

### 작업140 후속 — 2단계 버그 감사 · 3단계 정리 (2026-11-20)

- **버그(audit:aliases 실측)**: 스코어 MISS 5(WKBL 3팀 · NBA `오클라호마` · 분데스 `글라트바흐`) + 전적 MISS 8(UCL 3 · 에레디비시 `덴하흐` · V리그 여자부 4).
  V리그 전적이 `kovo`(남자부)만 받고 있었다 → `CATEGORY_ID` 배열 지원, V리그=kovo+wkovo, WKBL 신규. 재크롤·재감사 MISS 0.
- **배포 직전 결과 크롤**: 매시 결과 크롤이 GH 예약 누락으로 하루 ~4회만 발화 → `deploy.yml` 이 `crawl-results.yml` 을 workflow_call 로 먼저 부른다(실패해도 배포).
- 워크플로 실패(11/16~19)는 전부 ubuntu-26.04 러너 건이고 11/19 고친 뒤 전부 초록. lint·tsc·전체 테스트 통과(로컬 `claude-md-size` 는 CRLF 탓, CI 정상).
- **정리**: 썸네일 PC 교정 묶음 삭제(`thumb-check.yml` · `shorts-thumb.ts` · `social-thumb-check.ts` · `yt-shorts-thumb-fix.ts` · `.ps1`) · 죽은 export 5개 삭제.
  🔴 남긴 것: `coupang-products.json`·`fetch-coupang-meta.ts`(재개 대비 결정, 작업65) · `coupang-login.ts`(수동 토큰 도구) · 토스 갱신 ps1(CLAUDE.md 재개 경로).

## 작업141 — 레포 코드 최적화(동작 변경 없음) (2026-11-30)

- **통합**: 소셜 카드 `dayOfWeekKr`·`drawCover`·`fitText` 사본(hook-card·reel-title-card·reel-bigmatch-card·shorts-title) → `instagram.ts` 한 곳.
  팀·선수·해설 페이지 `formatDate` 사본 → `schedule-utils.formatDateHeader`(덤으로 `test:font-mixing` 이 호출부를 본다).
  toss 스크립트 `kstToday` 사본 → `toss-picks.kstToday`.
- **삭제**: `getDealPick` · `teams.ts` 의 `TeamRecord`(진짜는 `types/team-record.ts`) · devDep `@types/js-yaml`(js-yaml 5 자체 타입).
- **검증**: 소셜 카드·쇼츠 제목을 main 과 바이트 비교(3일 × 전 렌더러) 동일 · lint·tsc·`test:*` 75개·빌드 통과 · 독립 점검 에이전트 2회(지적 3건 반영).
  처음부터 `tsc --noUnusedLocals` 위반 0 — 레포는 이미 깨끗했다. 커밋 `51de8c0`·`dab369b`·`a4b942c`.
- 🔴 **남긴 것(판단 보류)**: `src/data/team-names.ts` 의 `findKoreanTeamName`·`LEAGUE_NAME_MAP`(참조 0, src/data 라 미변경) ·
  `toss/api.ts` 의 `getCategoryBest`·`getTodayDeals`(엔드포인트 목록) · 쿠팡 수동 스크립트 2개(작업140 결정 그대로) ·
  `naverGet` 3벌(throw/null·success 검사 계약이 달라 합치면 동작이 바뀐다).
- 배포: 계정 잠금 중이라 12/14 해제 뒤 첫 예약 배포(07:20)에 같이 나간다.

## 작업142 — Topic 글감 자동 큐 등록 (2026-12-01)

- **문제**: 글감 루틴(월 06:30)·아침 초안 루틴(화~금 06:30)·자동 발행은 다 살아 있는데, 그 사이 **사람 승인(큐 세팅)** 이 빠져
  11/06 뒤로 발행 0. Topic 은 뉴스형이라 미리 써 둘 수 없다 — 잠금 해제(12/14) 시점의 글감이 그 주에 바로 큐로 들어가야 한다.
- **한 것**: `notify-ideas.yml` 이 [글감] 이슈가 열리면 「✅ 추천」 섹션을 읽어 화~금 항목을 `(고정: 날짜)` 로 메인 큐 끝에 커밋한다.
  `src/lib/guides/auto-queue.ts`(파서·규칙) · `src/scripts/auto-queue-ideas.ts`(`npm run ideas:auto-queue`, `--dry`) · 가드 `test:auto-queue`(CI).
  규칙 = 화~금만(요일은 날짜로 계산) · `AUTO_QUEUE_FROM` 2026-12-15 이후 · 지난 날짜·기존 큐/발행 slug·같은 날 고정 있음 제외.
  실제 이슈 #85·90·95·97·99·100 본문 6개로 파싱 확인(표기가 주마다 다르다: 굵게·백틱 slug·🔴·`(월, 수동)`).
  텔레그램 알림이 「큐에 자동 등록 N개」 또는 실패를 같이 알린다.
- **후속(같은 날, 화니 결정): 월요일도 자동.** 글감 루틴을 월 06:30 → **일 20:3x KST** 로 당기고, 초안 루틴·`auto-publish-draft` 를
  **월~금**으로 넓혔다. auto-queue 는 `(월, 수동)` 표기를 무시하고 월~금을 올린다. `AUTO_QUEUE_FROM` = 2026-12-14(잠금 해제 당일 04:27,
  첫 초안 06:30). 흐름 = 12/13(일) 저녁 이슈 → 큐 등록 → 12/14(월) 06:30 초안 → 06:40 머지·배포.
- 🔴 확인할 것: 12/13(일) 저녁 「큐에 자동 등록」 텔레그램 · 12/14(월) 아침 새 `/guide/` 글.
- **후속: 글감 선정에 이목 기준(화니 지시).** `docs/routine-prompts/weekly-ideas.md` 에 이목 점수(사람 크기·사건 크기·확산·신선도 각 0~2) · 6점 미만 추천 금지 · 센 글감을 주 초반에 · 제목 규칙(22~34자, 센 이름·숫자 앞, 반전·질문형, 낚시 금지)을 넣었다. 검색량 참고표는 content-plan 의 실측치.
- **후속(12/02): 루틴 직접 교체 시도 → 불가 실측.** ①사람이 만든 루틴 `update_trigger` 거절 ②에이전트가 만든 루틴 세션 = 레포 미부착·add_repo 없음·GitHub API 403 ③레포 붙인 상시 세션 + 일정 = 토큰 push 권한은 있으나 자동 지시라 push 거부(안전장치). 만든 루틴 2개 삭제·세션 보관.
  → 정본 프롬프트를 `docs/routine-prompts/`(weekly-ideas · morning-draft, README 에 일정)로 두고 화니가 붙여 넣는다. 루틴이 GraphQL(`gh pr/issue create`) 403 을 맞으므로 REST 로 바꿔 적었다.
  auto-queue 의 옛 루틴 차단(마커)은 걷고 **오늘 이전 날짜 제외**로 바꿨다 — 루틴을 안 고쳐도 화~금은 그대로 돈다.
