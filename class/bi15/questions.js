// 사이트 문항. 학생 화면(index.html)과 교수 화면(board.html)이 함께 씀. 문항 글과 보기는 여기서만 고침.
// 월요일(12-07) 덱 week15-1-all 이 문항 1~4. 수요일(12-09) 덱 week15-2-review(기말고사 대비 개념 정리)가 문항 5~8.
//   문항 5~8 은 apps-script/Code.gs 의 문항 설정 · 정답 자료에도 같은 번호로 있음
// 문항 글 · 보기의 원문: 같은 폴더의 q_mon.md(문항 1~4), q_wed.md(문항 5~8)
//
// 보기 순서: options 배열 순서가 곧 화면의 (가)(나)(다)(라) 순서.
//   순서를 바꾸려면 배열 안의 { ... } 덩어리를 통째로 옮기면 됨. 글자 (가)~(라)는 자리 순서대로 자동으로 붙음.
//   id(D4 등)는 답안 저장 · 정답 판정에 쓰이므로 바꾸지 않음 (apps-script/Code.gs 의 choices 와 같아야 함).
// 글(title, help, label, note) 안의 `…` 는 화면에서 고정폭(코드 · 열 이름)으로 보임. help 의 \n 은 줄바꿈.
// 정답, 보기별 설명, 업종별 정답 값은 이 파일에 두지 않음 (서버 코드에만 있고, 교수 화면이 비밀번호를 넣은 뒤 받음).

window.CLASS_TITLE = "빅데이터와 비즈니스인텔리전스 · 수업 응답";
window.STUDENT_URL = "hjkang-rep.github.io/class/bi15";

// 학생 화면은 한 묶음씩 보여 줌. from 날짜부터 그 묶음을 먼저 보여 줌 (문항이 없는 묶음은 건너뜀)
window.GROUPS = [
  { name: "월요일 문항 1~4", short: "월 1~4", qs: [1, 2, 3, 4], from: "2026-12-07" },
  { name: "수요일 문항 5~8", short: "수 5~8", qs: [5, 6, 7, 8], from: "2026-12-09" }
];

window.QUESTIONS = [
  {
    q: 1,
    tab: "[2] 업종 수",
    type: "choice",
    layout: "small",
    title: "[1]에서 서울 62개 업종 전체의 2026년 2분기 매출 증감률은 +3.3%. [2]를 실행하면 62개 업종 중 증감률이 3.3%보다 큰 업종은 몇 개쯤일까?",
    help: "[2]는 [1]에 업종 열과 `GROUP BY`를 더해 업종마다 한 행을 내고, 증감률이 큰 순으로 정렬함\n실행하기 전에 고름",
    options: [
      { id: "D4", label: "약 10개" },
      { id: "Y8", label: "약 30개" },
      { id: "A5", label: "약 50개" },
      { id: "J7", label: "62개 모두" }
    ]
  },
  {
    q: 2,
    tab: "[4] 유형",
    type: "choice",
    layout: "small",
    title: "[3]은 업종마다 결제 건수와 건당 금액이 늘었는지 줄었는지로 네 유형 중 하나를 붙임. [4]를 실행하면 업종 수가 가장 많은 유형은?",
    help: "[4]는 [3]의 62행을 유형별로 묶어 업종 수와 매출 변화 합(억)을 냄\n실행하기 전에 고름",
    options: [
      { id: "V6", label: "둘 다 늘어남" },
      { id: "E4", label: "건수만 늘어남" },
      { id: "U1", label: "건당만 늘어남" },
      { id: "L9", label: "둘 다 줄어듦" }
    ]
  },
  {
    q: 3,
    tab: "건수",
    type: "choice",
    layout: "text1",
    title: "서울 전체 결제 건수는 4.3% 늘었는데, 62개 업종 중 34개는 결제 건수가 줄었음. 이것을 가장 잘 설명하는 것은?",
    help: "고른 뒤 [4-건수]의 결과(건수 변화가 큰 업종 위 5행과 서울 전체 건수 변화)로 확인함",
    options: [
      { id: "G8", label: "[1]의 계산이 틀렸음" },
      { id: "H2", label: "건수가 늘어난 업종 몇 개의 증가 폭이 줄어든 업종들의 감소 폭을 모두 더한 것보다 큼" },
      { id: "P9", label: "2026년에 새 업종이 생겼음" },
      { id: "Z5", label: "건당 금액이 올라 건수도 늘어난 것으로 계산됨" }
    ]
  },
  {
    q: 4,
    tab: "내 업종 위치",
    type: "make",
    board: "bi15q4",
    title: "[5]를 내 업종으로 바꿔 실행하고, 결과 한 행과 결론 먼저 단락으로 채움",
    help: "[5]에서 업종 이름 한 줄만 내 업종으로 바꿈. 업종 이름은 [2] 결과 창에서 복사\n순위 · 유형 · 기여는 [5] 결과의 `순위`, `유형`, `기여_pp` 칸을 그대로 옮김\n단락은 순위와 서울 전체(+3.3%) 견줌, 유형, 기여, 할 일 한 마디 순서",
    fields: [
      { key: "industry", label: "1. 업종", kind: "select", source: "IND", note: "62개 중 고르기" },
      { key: "rank", label: "2. 증감률 순위", kind: "number", unit: "위", req: true, integer: true, min: 1, max: 62, example: "정수", note: "62개 중. [5]의 `순위`" },
      { key: "type", label: "3. 유형", kind: "radio", source: "TYPES", note: "네 가지 중 고르기. [5]의 `유형`" },
      { key: "contrib", label: "4. 서울 전체 변화에 기여(%p)", kind: "number", unit: "%p", req: true, dec: 2, min: -10, max: 10, example: "소수 둘째 자리", note: "[5]의 `기여_pp`. 소수 둘째 자리. 줄었으면 앞에 -" },
      { key: "para", label: "5. 결론 먼저 한 단락", kind: "text", minLen: 30, maxLen: 300, example: "보고서_추가의 단락", note: "30~300자. 채점하지 않음" }
    ]
  },
  // 수요일(12-09) 덱 week15-2-review: 문항 5(비율의 분자와 분모), 6(증감 분해와 기여), 7 · 8(실습 파일 w15_concepts.sql 의 [2] · [3])
  {
    q: 5,
    tab: "건당 금액",
    type: "choice",
    layout: "small",
    title: "한 업종의 상권 세 곳(A, B, C)의 매출과 결제 건수. 세 상권을 합한 업종 전체의 건당 금액(만 원)은?",
    help: "실행하지 않고 아래 결과 창의 숫자로 손 계산함",
    code: "상권  매출_만  건수\nA     1800     1200\nB     1000     400\nC     200      50",
    options: [
      { id: "B3", label: "2.67" },
      { id: "F2", label: "1.50" },
      { id: "M6", label: "1.82" },
      { id: "R9", label: "0.55" }
    ]
  },
  {
    q: 6,
    tab: "기여의 합",
    type: "choice",
    layout: "small",
    title: "한 업종의 시간대 세 구분 결과 창. 업종 전체의 작년 매출은 세 구분의 합인 750.0억 원. 구분마다 기여(%p)를 구해 더하면 업종 전체의 매출 증감률(%)은?",
    help: "실행하지 않고 아래 결과 창의 숫자로 손 계산함\n기여(%p) = 구분의 변화 × 100 ÷ 업종 전체의 작년 매출",
    code: "시간대  작년_억  이번_억  증감률\n점심    360.0    396.0    10.0\n저녁    240.0    228.0    -5.0\n그 밖   150.0    180.0    20.0",
    options: [
      { id: "C5", label: "8.3" },
      { id: "H8", label: "7.2" },
      { id: "K2", label: "25.0" },
      { id: "X7", label: "6.7" }
    ]
  },
  {
    q: 7,
    tab: "[2] 건당 두 값",
    type: "make",
    board: "bi15two",
    reveal: true,   // 답이 하나라 교수 화면의 정답 표시 단추를 켬
    title: "w15_concepts.sql의 [2]를 실행하고, 커피-음료 2025년 3분기의 건당_합나눔과 건당_행평균을 결과 창의 값 그대로 적음",
    help: "블록 [2]를 `SELECT`부터 `;`까지 선택해 실행. 결과 1행\n실행하기 전에 두 값이 같을지, 다르면 어느 쪽이 클지 파일의 `예측:` 줄에 먼저 적음",
    fields: [
      { key: "sumdiv", label: "1. 건당_합나눔(원)", kind: "number", unit: "원", req: true, dec: 1, min: 0, max: 1000000, example: "소수 첫째 자리", note: "결과 창의 `건당_합나눔` 칸 그대로. 소수 첫째 자리" },
      { key: "rowavg", label: "2. 건당_행평균(원)", kind: "number", unit: "원", req: true, dec: 1, min: 0, max: 1000000, example: "소수 첫째 자리", note: "결과 창의 `건당_행평균` 칸 그대로. 소수 첫째 자리" }
    ]
  },
  {
    q: 8,
    tab: "[3] 기여 합",
    type: "make",
    board: "bi15two",
    reveal: true,   // 답이 하나라 교수 화면의 정답 표시 단추를 켬
    title: "w15_concepts.sql의 [3]을 실행하고, 62개 업종의 기여_합과 서울_증감률을 결과 창의 값 그대로 적음(소수 둘째 자리)",
    help: "블록 [3]을 `SELECT`부터 `;`까지 선택해 실행. 결과 1행\n실행하기 전에 두 값이 같을지 파일의 `예측:` 줄에 먼저 적음",
    fields: [
      { key: "csum", label: "1. 기여_합(%p)", kind: "number", unit: "%p", req: true, dec: 2, min: -100, max: 100, example: "소수 둘째 자리", note: "결과 창의 `기여_합` 칸 그대로. 소수 둘째 자리" },
      { key: "seoul", label: "2. 서울_증감률(%)", kind: "number", unit: "%", req: true, dec: 2, min: -100, max: 100, example: "소수 둘째 자리", note: "결과 창의 `서울_증감률` 칸 그대로. 소수 둘째 자리" }
    ]
  }
];

// 문항 4 의 유형 (apps-script/Code.gs 의 SPEC.lists.TYPES 와 같아야 함. 문항 2 의 보기와 같은 순서)
window.TYPES = ["둘 다 늘어남", "건수만 늘어남", "건당만 늘어남", "둘 다 줄어듦"];

// ▼▼▼ 업종 목록 시작 (site_answers_by_industry.csv 의 업종 열. 손으로 고치지 않음) ▼▼▼
// 문항 4 업종 62개 (서비스_업종_코드_명 그대로, 가나다순. Code.gs ANSWER_DATA.answers["4"] 의 이름과 같음)
window.IND = [
  "PC방", "가구", "가방", "가전제품", "가전제품수리", "골프연습장",
  "네일숍", "노래방", "당구장", "문구", "미곡판매", "미용실",
  "반찬가게", "부동산중개업", "분식전문점", "서적", "섬유제품", "세탁소",
  "수산물판매", "슈퍼마켓", "스포츠 강습", "스포츠클럽", "시계및귀금속", "신발",
  "안경", "애완동물", "양식음식점", "여관", "예술학원", "완구",
  "외국어학원", "운동/경기용품", "육류판매", "의료기기", "의약품", "인테리어",
  "일반교습학원", "일반의류", "일반의원", "일식음식점", "자동차미용", "자동차수리",
  "자전거 및 기타운송장비", "전자상거래업", "제과점", "조명용품", "중식음식점", "철물점",
  "청과상", "치과의원", "치킨전문점", "커피-음료", "컴퓨터및주변장치판매", "패스트푸드점",
  "편의점", "피부관리실", "한식음식점", "한의원", "핸드폰", "호프-간이주점",
  "화장품", "화초"
];
// ▲▲▲ 업종 목록 끝 ▲▲▲

// 숫자 읽기: "12.5", "12.50", "12.5%", "0.65%p", "-4.2", 유니코드 빼기 기호로 쓴 -4.2, "12,5"(쉼표 소수점), "1,234.5"(천 단위 쉼표), "37.7억 원", "12위", "25행"
// 읽을 수 없으면 null. 학생 화면이 이 함수로 읽은 값을 저장하고, 원문도 함께 보냄.
// -0(결과 창의 -0.0 등)은 0으로 읽음.
window.parseNumber = function (raw) {
  if (raw === null || raw === undefined) return null;
  var s = String(raw).normalize ? String(raw).normalize("NFKC") : String(raw);
  var dash = new RegExp("[" + [0x2212, 0x2012, 0x2013, 0x2014, 0x2015, 0xFE63, 0xFF0D].map(function (c) { return String.fromCharCode(c); }).join("") + "]", "g");
  s = s.replace(dash, "-");   // 여러 가지 빼기 · 대시 기호를 - 로
  s = s.replace(/\s+/g, "").replace(/(퍼센트포인트|%포인트|%p|%P|퍼센트|%|억원|억|원|개사|개|곳|위|행)$/g, "").replace(/%/g, "");
  if (/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, "");
  else if (/^[+-]?\d*,\d+$/.test(s)) s = s.replace(",", ".");
  if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(s)) return null;
  var v = Number(s);
  return isFinite(v) ? v + 0 : null;   // -0 + 0 = 0
};
