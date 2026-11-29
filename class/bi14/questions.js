// 사이트 문항 1~8. 학생 화면(index.html)과 교수 화면(board.html)이 함께 씀. 문항 글과 보기는 여기서만 고침.
// 월요일(11-30) 덱 week14-1-story 가 문항 1~4, 수요일(12-02) 덱 week14-2-place 가 문항 5~8.
// 문항 글 · 보기의 원문: 같은 폴더의 q_mon.md, q_wed.md
//
// 보기 순서: options 배열 순서가 곧 화면의 (가)(나)(다)(라) 순서.
//   순서를 바꾸려면 배열 안의 { ... } 덩어리를 통째로 옮기면 됨. 글자 (가)~(라)는 자리 순서대로 자동으로 붙음.
//   id(F6 등)는 답안 저장 · 정답 판정에 쓰이므로 바꾸지 않음 (apps-script/Code.gs 의 CHOICES 와 같아야 함).
// 정답, 보기별 설명, 업종별 정답값은 이 파일에 두지 않음 (서버 코드에만 있고, 교수 화면이 비밀번호를 넣은 뒤 받음).

window.CLASS_TITLE = "빅데이터와 비즈니스인텔리전스 · 수업 응답";
window.STUDENT_URL = "hjkang-rep.github.io/class/bi14";

// 학생 화면은 한 묶음(네 문항)씩 보여 줌. from 날짜부터 그 묶음을 먼저 보여 줌
window.GROUPS = [
  { name: "월요일 문항 1~4", short: "월 1~4", qs: [1, 2, 3, 4], from: "2026-11-30" },
  { name: "수요일 문항 5~8", short: "수 5~8", qs: [5, 6, 7, 8], from: "2026-12-02" }
];

window.QUESTIONS = [
  {
    q: 1,
    tab: "첫 문장",
    type: "choice",
    layout: "text1",
    title: "치킨전문점 보고서 A를 결론이 먼저 오도록 고쳐 쓸 때, 맨 앞에 올 문장은?",
    help: "보고서 A는 한 순서대로 쓴 다섯 문장(덱의 문항 1 장)",
    options: [
      { id: "T4", label: "① 2025년 2분기 치킨전문점 매출은 938.0억 원이었다." },
      { id: "M8", label: "③ 같은 기간 결제 건수는 8.1% 줄었고, 건당 금액은 8.2% 올랐다." },
      { id: "Q2", label: "④ 상권 구분별로는 전통시장이 -0.99%p로 매출을 가장 크게 끌어내렸다." },
      { id: "F6", label: "⑤ 매출은 거의 그대로지만 결제 건수가 줄고 있으므로, 가격을 더 올리기 전에 결제 건수를 되살리는 방안을 먼저 검토해야 한다." }
    ]
  },
  {
    q: 2,
    tab: "결론 문장",
    type: "choice",
    layout: "text1",
    title: "치킨전문점 보고서의 결론 문장으로 가장 알맞은 것은?",
    help: "근거 칸의 숫자: 매출 -0.6%, 결제 건수 -8.1%, 건당 금액 +8.2%, 전통시장 -0.99%p, 관광특구 +0.68%p(관광특구 매출 +12.7%)",
    options: [
      { id: "D7", label: "치킨전문점의 2026년 2분기 매출은 932.6억 원, 결제 건수는 2,454,100건, 건당 금액은 38,001.8원이다." },
      { id: "K3", label: "치킨전문점은 가격 인상 덕분에 매출을 지켰으므로, 가맹 본부는 가격을 더 올린다." },
      { id: "W9", label: "치킨전문점 매출은 1년 전과 거의 같지만(-0.6%) 결제 건수가 8.1% 줄었으므로, 가격을 더 올리기 전에 결제 건수를 되살리는 방안을 먼저 검토해야 한다." },
      { id: "H1", label: "치킨전문점 매출은 모든 상권 구분에서 줄었으므로, 가맹 본부는 새 매장을 내지 않는다." }
    ]
  },
  {
    q: 3,
    tab: "그림 제목",
    type: "choice",
    layout: "text1",
    title: "상권 구분별 기여 막대 그림(관광특구 +0.68, 골목상권 -0.12, 발달상권 -0.15, 전통시장 -0.99, 단위 %p)의 결론형 제목으로 알맞은 것은?",
    help: "덱의 그림을 보고 고름. 막대의 숫자와 제목이 맞는지 봄",
    options: [
      { id: "R5", label: "상권 구분별 기여(%p)" },
      { id: "B2", label: "관광특구가 치킨전문점 매출을 가장 크게 움직였다" },
      { id: "N7", label: "치킨전문점 매출을 가장 크게 끌어내린 곳은 전통시장(-0.99%p)" },
      { id: "J4", label: "치킨전문점 매출은 모든 상권 구분에서 줄었다" }
    ]
  },
  {
    q: 4,
    tab: "내 결론",
    type: "make",
    board: "story4",
    title: "내 업종의 근거 숫자와 결론 문장",
    help: "내작업/w14_story.sql의 [1], [3], [4] 결과와 내작업/w14_보고서.md의 결론, 그림 제목을 옮김. 치킨전문점은 예로 풀었으므로 목록에 없음",
    fields: [
      { key: "industry", label: "1. 업종", kind: "select", source: "IND" },
      { key: "growth_sales", label: "2. 매출 증감률(%)", kind: "number", unit: "%", req: true, dec: 1, example: "예: -0.6", note: "[1]의 증감률" },
      { key: "growth_count", label: "3. 결제 건수 증감률(%)", kind: "number", unit: "%", req: true, dec: 1, example: "예: -8.1", note: "[3]의 건수_증감률. 줄었으면 앞에 - 를 붙임" },
      { key: "top_seg", label: "4. 가장 크게 움직인 구분 ([4]의 기여_pp 부호를 떼고 가장 큰 구분)", kind: "radio", source: "SEGS" },
      { key: "sentence", label: "5. 결론 문장", kind: "text", minLen: 15, maxLen: 200, example: "한 문장. 숫자 한두 개, 끝에 할 일" },
      { key: "fig_title", label: "6. 그림 제목 하나", kind: "name", minLen: 10, maxLen: 80, example: "결론형 제목" }
    ]
  },
  {
    q: 5,
    tab: "작년 매출",
    type: "choice",
    layout: "text1",
    title: "[3]을 실행하면 맨 위에 오는 상권(증감률 1위)의 2024년 치킨전문점 매출은 어느 범위일까?",
    help: "[3]은 [2]의 맨 아래 ORDER BY를 증감률 DESC로 바꾼 쿼리. [2]의 매출 상위 10곳의 작년 매출은 43.2억~105.5억 원. 실행하기 전에 고름",
    options: [
      { id: "K7", label: "10억 원 이상" },
      { id: "R2", label: "1억 원 이상 10억 원 미만" },
      { id: "T5", label: "1천만 원 이상 1억 원 미만" },
      { id: "M9", label: "1천만 원 미만" }
    ]
  },
  {
    q: 6,
    tab: "HAVING",
    type: "choice",
    layout: "code1",
    title: "[5]의 HAVING ____ 빈칸에 넣어 작년(2024년) 매출이 10억 원 이상인 상권만 남기는 것은?",
    help: "실행하지 말고 읽어서 고름. 10e8 = 10억",
    options: [
      { id: "B6", code: "HAVING SUM(당월_매출_금액) >= 10e8" },
      { id: "D1", code: "HAVING SUM(CASE WHEN 기준_년분기_코드 BETWEEN 20241 AND 20244\n                THEN 당월_매출_금액 END) >= 10" },
      { id: "S8", code: "HAVING 매출_억 >= 10" },
      { id: "W3", code: "HAVING SUM(CASE WHEN 기준_년분기_코드 BETWEEN 20241 AND 20244\n                THEN 당월_매출_금액 END) >= 10e8" }
    ]
  },
  {
    q: 7,
    tab: "확인 목록",
    type: "choice",
    layout: "text1",
    title: "아래 입지 제안 문단이 확인 목록 중 지키지 않은 것은?",
    help: "검토할 문단(수업용 예): 치킨전문점의 새 점포 후보로 삼전역 3번 상권을 제안한다. 이 상권의 매출은 37.7억 원으로 540곳 중 12위이고, 26.2% 늘었다. 건당 금액은 43,770원이다. 다만 자료에 점포 수가 없어 점포 한 곳당 매출은 알 수 없다.",
    options: [
      { id: "C4", label: "결론(제안하는 상권)이 맨 앞에 없다" },
      { id: "L8", label: "숫자에 기간이 빠졌다" },
      { id: "P2", label: "과장 표현이 있다" },
      { id: "Y5", label: "한계 한 줄이 없다" }
    ]
  },
  {
    q: 8,
    tab: "내 입지",
    type: "make",
    board: "place8",
    title: "내 업종의 입지 제안(짝 검토 뒤 고친 판)",
    help: "내작업/w14_place.sql의 [5], [6], [7] 결과와 내작업/w14_보고서.md의 입지 제안 칸으로 채움. 치킨전문점은 예로 풀었으므로 목록에 없음",
    fields: [
      { key: "industry", label: "1. 업종", kind: "select", source: "IND" },
      { key: "base", label: "2. 작년 매출 기준(억 원)", kind: "radio", source: "BASES", note: "[7]로 고른 기준" },
      { key: "area", label: "3. 제안하는 상권", kind: "name", minLen: 2, maxLen: 40, example: "[6]의 상권 이름을 그대로 복사" },
      { key: "sales25", label: "4. 그 상권의 2025년 매출(억 원)", kind: "number", unit: "억 원", req: true, pos: true, dec: 1, example: "예: 37.7", note: "[6]의 매출_억" },
      { key: "growth", label: "5. 그 상권의 증감률(%)", kind: "number", unit: "%", req: true, dec: 1, example: "예: 26.2", note: "[6]의 증감률. 줄었으면 앞에 - 를 붙임" },
      { key: "rank", label: "6. 매출 순위", kind: "number", unit: "위", req: true, integer: true, min: 1, example: "예: 12", note: "[6]의 순위" },
      { key: "para", label: "7. 입지 제안 문단(고친 판)", kind: "text", minLen: 60, maxLen: 500, example: "보고서의 입지 제안 칸" },
      { key: "fix", label: "8. 짝 검토 뒤 고친 곳", kind: "name", minLen: 10, maxLen: 150, example: "한 줄. 고치지 않았으면 그 까닭" }
    ]
  }
];

// 문항 4 의 구분, 문항 8 의 기준 (apps-script/Code.gs 의 SEGS · BASES 와 같아야 함)
window.SEGS = ["발달상권", "골목상권", "관광특구", "전통시장"];
window.BASES = ["1", "5", "10", "50"];

// ▼▼▼ 업종 목록 시작 (계산 스크립트가 채움. 손으로 고치지 않음) ▼▼▼
// 문항 4 · 8 업종 61개 (서비스_업종_코드_명 그대로, 가나다순. 62개에서 예로 푼 치킨전문점을 뺌)
window.IND = [
  "PC방", "가구", "가방", "가전제품", "가전제품수리", "골프연습장",
  "네일숍", "노래방", "당구장", "문구", "미곡판매", "미용실",
  "반찬가게", "부동산중개업", "분식전문점", "서적", "섬유제품", "세탁소",
  "수산물판매", "슈퍼마켓", "스포츠 강습", "스포츠클럽", "시계및귀금속", "신발",
  "안경", "애완동물", "양식음식점", "여관", "예술학원", "완구",
  "외국어학원", "운동/경기용품", "육류판매", "의료기기", "의약품", "인테리어",
  "일반교습학원", "일반의류", "일반의원", "일식음식점", "자동차미용", "자동차수리",
  "자전거 및 기타운송장비", "전자상거래업", "제과점", "조명용품", "중식음식점", "철물점",
  "청과상", "치과의원", "커피-음료", "컴퓨터및주변장치판매", "패스트푸드점", "편의점",
  "피부관리실", "한식음식점", "한의원", "핸드폰", "호프-간이주점", "화장품",
  "화초"
];
// ▲▲▲ 업종 목록 끝 ▲▲▲

// 숫자 읽기: "12.5", "12.50", "12.5%", "0.65%p", "-4.2", 유니코드 빼기 기호로 쓴 -4.2, "12,5"(쉼표 소수점), "1,234.5"(천 단위 쉼표), "37.7억 원", "12위"
// 읽을 수 없으면 null. 학생 화면이 이 함수로 읽은 값을 저장하고, 원문도 함께 보냄.
window.parseNumber = function (raw) {
  if (raw === null || raw === undefined) return null;
  var s = String(raw).normalize ? String(raw).normalize("NFKC") : String(raw);
  var dash = new RegExp("[" + [0x2212, 0x2012, 0x2013, 0x2014, 0x2015, 0xFE63, 0xFF0D].map(function (c) { return String.fromCharCode(c); }).join("") + "]", "g");
  s = s.replace(dash, "-");   // 여러 가지 빼기 · 대시 기호를 - 로
  s = s.replace(/\s+/g, "").replace(/(퍼센트포인트|%포인트|%p|%P|퍼센트|%|억원|억|원|개사|개|곳|위)$/g, "").replace(/%/g, "");
  if (/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, "");
  else if (/^[+-]?\d*,\d+$/.test(s)) s = s.replace(",", ".");
  if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(s)) return null;
  var v = Number(s);
  return isFinite(v) ? v : null;
};
