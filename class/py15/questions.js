// 사이트 문항. 학생 화면(index.html)과 교수 화면(board.html)이 함께 씀. 문항 글과 보기는 여기서만 고침.
// 월요일(12-07) 덱 week15-1-all 이 문항 1~4, 수요일(12-09) 덱 week15-2-review 가 문항 5~8.
//   문항 5 · 6은 1부형 쌍둥이 T01 · T07의 문제 장, 문항 7 · 8은 2부형 쌍둥이 T11 · T13의 결과를 냄.
//   문항 6의 코드 상자는 줄 번호를 글에 넣고(덱과 같은 1~11), 빈 줄 뒤에 '실행 결과 (터미널)'과 Traceback을 이어 둠.
// 문항 글 · 보기의 원문: 같은 폴더의 q_mon.md(1~4), q_wed.md(5~8)
//
// 보기 순서: options 배열 순서가 곧 화면의 (가)(나)(다)(라) 순서.
//   순서를 바꾸려면 배열 안의 { ... } 덩어리를 통째로 옮기면 됨. 글자 (가)~(라)는 자리 순서대로 자동으로 붙음.
//   id(A6 등)는 답안 저장 · 정답 판정에 쓰이므로 바꾸지 않음 (apps-script/Code.gs 의 choices 와 같아야 함).
// code 는 문항 아래 코드 상자, codeStart 는 덱과 같은 줄 번호의 첫 번호(없으면 줄 번호 없이).
// 정답, 보기별 설명, 정답 숫자는 이 파일에 두지 않음 (서버 코드에만 있고, 교수 화면이 비밀번호를 넣은 뒤 받음).

window.CLASS_TITLE = "파이썬 15주차 · 수업 응답";
window.STUDENT_URL = "hjkang-rep.github.io/class/py15";

// 학생 화면은 한 묶음씩 보여 줌. from 날짜부터 그 묶음을 먼저 보여 줌 (문항이 없는 묶음은 건너뜀)
window.GROUPS = [
  { name: "월요일 문항 1~4", short: "월 1~4", qs: [1, 2, 3, 4], from: "2026-12-07" },
  { name: "수요일 문항 5~8", short: "수 5~8", qs: [5, 6, 7, 8], from: "2026-12-09" }
];

window.QUESTIONS = [
  {
    q: 1,
    tab: "새 파일 수",
    type: "choice",
    layout: "small",
    title: "a1_three.py는 업종 세 개가 든 리스트를 for 문으로 돌며 make_report를 부름. make_report는 한 번 불릴 때마다 엑셀 파일 하나와 그림 파일 하나를 저장함. 실행이 끝나면 내작업 폴더에 새로 생기는 파일은 몇 개일까?",
    options: [
      { id: "A6", label: "1개" },
      { id: "C3", label: "2개" },
      { id: "E7", label: "3개" },
      { id: "V8", label: "6개" }
    ]
  },
  {
    q: 2,
    tab: "찍는 숫자",
    type: "choice",
    layout: "small",
    title: "아래 코드에서 names에는 업종 이름이 155개 들어 있음. 마지막 줄이 찍는 숫자는?",
    code: "rows = []\nfor name in names:\n    s = summary(name)\nrows.append(s)\ntable = pd.concat(rows)\nprint(len(table))",
    options: [
      { id: "H4", label: "0" },
      { id: "S2", label: "1" },
      { id: "Z7", label: "155" },
      { id: "L5", label: "오류로 멈춤" }
    ]
  },
  {
    q: 3,
    tab: "남는 업종 수",
    type: "choice",
    layout: "small",
    title: "for 문 안에 if n < 10: / continue를 넣어 회사가 10곳보다 적은 업종을 건너뜀. 155개 업종 중 표에 남는 업종은 몇 개쯤일까?",
    options: [
      { id: "K6", label: "약 10개" },
      { id: "T5", label: "약 55개" },
      { id: "C8", label: "약 100개" },
      { id: "R4", label: "155개 모두" }
    ]
  },
  {
    q: 4,
    tab: "w15_all 결과",
    type: "make",
    board: "py15q4",
    reveal: true,   // 답이 하나라 교수 화면의 정답 표시 단추를 켬
    title: "w15_all.py를 완성해 실행하고 업종 이름에 의약품 제조업을 입력함. 세 칸에 숫자를 냄",
    help: "(1)과 (2)는 내작업/w15_업종비교.xlsx의 '10곳 이상' 시트, (3)은 터미널에 나온 순위 줄을 봄",
    fields: [
      { key: "n", label: "(1) 업종 수", kind: "number", integer: true, unit: "개", req: true, min: 0, max: 500, example: "정수", note: "'10곳 이상' 시트의 업종 수" },
      { key: "loss", label: "(2) 적자 회사 비율(%)", kind: "number", unit: "%", req: true, dec: 1, min: 0, max: 100, example: "소수 첫째 자리", note: "'10곳 이상' 시트에서 적자 회사 비율이 가장 높은 업종의 비율(%). 소수 첫째 자리까지" },
      { key: "rank", label: "(3) 의약품 제조업의 순위", kind: "number", integer: true, unit: "위", req: true, min: 1, max: 200, example: "정수", note: "터미널의 '의약품 제조업: ○개 업종 중 ○위' 줄의 순위" }
    ]
  },
  {
    q: 5,
    tab: "행 수",
    type: "choice",
    layout: "small",
    title: "다음 코드의 출력은?",
    code: "t = pd.DataFrame({\"종목코드\": [\"000101\", \"000102\", \"000103\"],\n                  \"회사명\": [\"갑\", \"을\", \"병\"]})\ns = pd.DataFrame({\"종목코드\": [\"000101\", \"000101\", \"000103\", \"000104\"],\n                  \"업종\": [\"A\", \"B\", \"A\", \"C\"]})\nm = t.merge(s, on=\"종목코드\", how=\"left\")\nprint(len(m))",
    codeStart: 1,
    options: [
      { id: "P8", label: "3" },
      { id: "X6", label: "4" },
      { id: "D2", label: "5" },
      { id: "U7", label: "2" }
    ]
  },
  {
    q: 6,
    tab: "멈추는 곳",
    type: "choice",
    title: "아래 코드(왼쪽 숫자는 줄 번호)를 실행했더니 아래 Traceback이 나옴. 오류 없이 표가 출력되게 고치는 방법은?",
    code: " 1  import pandas as pd\n 2\n 3\n 4  def top_n(table, n):\n 5      \"\"\"표와 개수 n을 받아 영업이익률 상위 n개 회사 표를 돌려줌\"\"\"\n 6      top = table.sort_values(\"영업이익율\", ascending=False).head(n)\n 7      return top[[\"회사명\", \"영업이익률\"]]\n 8\n 9\n10  t = pd.DataFrame({\"회사명\": [\"갑\", \"을\"], \"영업이익률\": [3.0, 5.0]})\n11  print(top_n(t, 1))\n\n실행 결과 (터미널)\nTraceback (most recent call last):\n  File \"/workspaces/ddwu-python-2026/내작업/test.py\", line 11, in <module>\n    print(top_n(t, 1))\n          ~~~~~^^^^^^\n  File \"/workspaces/ddwu-python-2026/내작업/test.py\", line 6, in top_n\n    top = table.sort_values(\"영업이익율\", ascending=False).head(n)\n          ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n  ...(pandas 안쪽 줄 줄임)...\nKeyError: '영업이익율'",
    boardFont: 17,   // 코드와 Traceback이 길어 교수 화면에서만 조금 작게
    options: [
      { id: "Y3", label: "6줄의 \"영업이익율\"을 \"영업이익률\"로 고침" },
      { id: "K8", label: "11줄의 top_n(t, 1)을 top_n(t, 3)으로 고침" },
      { id: "G4", label: "7줄의 \"영업이익률\"을 \"영업이익율\"로 고침" },
      { id: "W7", label: "4줄의 def top_n(table, n)을 def top_n(t, n)으로 고침" }
    ]
  },
  {
    q: 7,
    tab: "숫자 두 칸",
    type: "make",
    board: "py15q7",
    reveal: true,
    title: "w15_r2.py의 빈칸 ___에 기호를 넣어 적자 회사 비율이 20% 미만인 업종만 남기고 실행함. 출력된 두 숫자를 냄",
    fields: [
      { key: "n", label: "(1) 남은 업종 수", kind: "number", integer: true, unit: "개", req: true, min: 0, max: 500, example: "정수", note: "터미널의 '남은 업종 수:' 줄의 숫자" },
      { key: "total", label: "(2) 남은 업종의 회사 수 합계", kind: "number", integer: true, unit: "곳", req: true, min: 0, max: 5000, example: "정수", note: "터미널의 '남은 업종의 회사 수 합계:' 줄의 숫자" }
    ]
  },
  {
    q: 8,
    tab: "맞은 경우 수",
    type: "make",
    board: "py15q8",
    reveal: true,
    title: "w15_r4.py의 loss_rate 몸통을 완성해 실행함. 마지막 줄 '맞은 경우 ○ / 4'의 숫자를 냄",
    fields: [
      { key: "right", label: "맞은 경우 수(0~4)", kind: "number", integer: true, unit: "", req: true, min: 0, max: 4, example: "0~4 정수", note: "터미널 맨 아래 줄 '맞은 경우 ○ / 4'의 ○" }
    ]
  }
];

// 숫자 읽기: "13.1", "13.10", "13.1%", "-4.2", 유니코드 빼기 기호로 쓴 -4.2, "13,1"(쉼표 소수점), "1,234"(천 단위 쉼표), "12개", "12곳", "3위", "31.1조 원"
// 읽을 수 없으면 null. 학생 화면이 이 함수로 읽은 값을 저장하고, 원문도 함께 보냄.
window.parseNumber = function (raw) {
  if (raw === null || raw === undefined) return null;
  var s = String(raw).normalize ? String(raw).normalize("NFKC") : String(raw);
  var dash = new RegExp("[" + [0x2212, 0x2012, 0x2013, 0x2014, 0x2015, 0xFE63, 0xFF0D].map(function (c) { return String.fromCharCode(c); }).join("") + "]", "g");
  s = s.replace(dash, "-");   // 여러 가지 빼기 · 대시 기호를 - 로
  s = s.replace(/\s+/g, "").replace(/(퍼센트|%|조원|조|억원|억|원|개사|개|곳|위)$/g, "").replace(/%/g, "");
  if (/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, "");
  else if (/^[+-]?\d*,\d+$/.test(s)) s = s.replace(",", ".");
  if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(s)) return null;
  var v = Number(s);
  return isFinite(v) ? v : null;
};
