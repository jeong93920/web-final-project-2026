# 기획서

## 1. 주제 · 브랜드명 · 타깃

- **주제** : 브랜드 소개 사이트 (동네 베이커리)
- **브랜드명** : 밀레 베이커리 (MILLE BAKERY)
  - '밀레(mille)'는 프랑스어로 '천'이라는 뜻으로, 반죽을 천 번 접는 마음으로 빵을 굽는다는 의미로 지었습니다.
  - 매일 새벽에 천연발효종으로 빵을 굽는 작은 동네 빵집이라는 설정입니다. (가상 브랜드)
- **타깃**
  - 동네에서 매일 먹을 빵을 찾는 20~40대
  - 빵 나오는 시간을 미리 알고 방문하고 싶은 사람
  - 단체 주문, 케이크 예약 등을 문의하고 싶은 사람

## 2. 페이지 구성 (섹션 4개 이상)

### 공통
- 헤더 : 로고, GNB(브랜드 / 메뉴 / 하루 / 매장 안내 / 문의하기), 다크모드 버튼
- 푸터 : 매장 정보, 영업시간, 저작권 표시

### 메인 페이지 (index.html)

| 순서 | 섹션 | 내용 | 디자인 |
| --- | --- | --- | --- |
| 1 | 히어로 | 메인 문구 + 메뉴 보기/문의하기 버튼 | 화면 가득 배경 이미지 |
| 2 | 브랜드 소개 | 밀레 베이커리 이야기, 숫자로 보는 밀레 | 왼쪽 이미지 + 오른쪽 글 2단 |
| 3 | 시그니처 메뉴 | 대표 빵 6가지 | 좌우로 넘기는 슬라이더 |
| 4 | 밀레의 하루 | 반죽부터 빵이 나오기까지 시간 순서 | 가로 타임라인 |
| 5 | 매장 안내 | 주소, 영업시간, 휴무일 + 빵 나오는 시간 모달 | 정보 박스 + 이미지 |

섹션마다 카드 그리드를 반복하지 않도록 2단, 슬라이더, 타임라인, 정보 박스로 다르게 구성합니다.

### 문의하기 페이지 (contact.html)
- 이름, 이메일, 연락처, 문의 유형, 문의 내용 입력
- 제출하면 입력값 확인 후 성공 모달 표시 (실제 전송은 하지 않음)

## 3. 사용할 라이브러리와 이유

| 라이브러리 | 사용 위치 | 이유 |
| --- | --- | --- |
| Swiper | 메인 - 시그니처 메뉴 | 메뉴가 6개라 한 화면에 다 보여주면 길어져서, 슬라이더로 넘겨 보게 하려고 사용 |
| AOS | 메인 · 문의하기 섹션 | 스크롤할 때 섹션이 자연스럽게 나타나게 해서 빵집의 따뜻한 분위기를 살리려고 사용 |

## 4. 필수 요건 배치 계획

| 요건 | 배치 위치 | 계획 |
| --- | --- | --- |
| 반응형 | 두 페이지 전체 | PC / 태블릿(1024px 이하) / 모바일(768px 이하) 세 단계로 나누고, 모바일에서는 GNB를 햄버거 메뉴로 바꿈 |
| 다크모드 | 헤더 오른쪽 버튼 | 버튼 클릭 시 body에 dark 클래스를 붙였다 떼서 CSS 변수 색상이 바뀌게 함 (두 페이지 모두) |
| 모달 | 메인 - 매장 안내 / 문의하기 - 제출 후 | 메인에서는 '빵 나오는 시간' 모달, 문의하기에서는 성공 모달. 닫기 버튼, 바깥 배경 클릭으로 닫힘 |
| 폼 에러 확인 | 문의하기 폼 | 이름, 이메일, 연락처, 문의 내용 필수. 이메일과 연락처는 형식 검사, 잘못되면 입력칸 아래에 빨간 에러 메시지 |
| 라이브러리 | 메인 메뉴 슬라이더, 스크롤 애니메이션 | Swiper로 메뉴 슬라이드, AOS로 섹션 등장 애니메이션 |

---

# 결과물

- 메인 페이지 : https://jeong93920.github.io/web-final-project-2026/
- 문의하기 페이지 : https://jeong93920.github.io/web-final-project-2026/contact.html

### 파일 구성

```
web-final-project-2026
├── index.html      메인 페이지
├── contact.html    문의하기 페이지
├── css
│   └── style.css   두 페이지 공통 스타일 (reset, 색상 변수, 반응형)
└── js
    ├── script.js   공통 기능 (햄버거 메뉴, 다크모드, 모달, 맨 위로 버튼, Swiper·AOS 실행)
    └── contact.js  문의 폼 유효성 검사
```

### 추가로 넣은 기능

- 모달은 닫기 버튼, 바깥 배경 클릭, ESC 키 모두로 닫을 수 있고, 모달이 열려 있는 동안에는 뒤 화면이 스크롤되지 않습니다.
- 스크롤을 400px 넘게 내리면 오른쪽 아래에 맨 위로 가기(TOP) 버튼이 나타납니다.
- 문의 폼에서 에러가 난 칸에 다시 입력하기 시작하면 에러 메시지가 바로 사라집니다.

---

# 코드 설명

## 문항 1. 다크모드 토글 흐름

다크모드는 `js/script.js`의 `toggleDark` 함수와 `css/style.css`의 `body.dark` 색상 변수로 만들었습니다.
흐름은 **버튼 클릭(이벤트) → toggleDark 함수 실행 → body에 dark 클래스 추가/제거 → CSS 변수 값이 바뀌면서 색상 변경** 순서입니다.

### 1) 이벤트 연결 - 어떤 요소에 어떤 이벤트를 걸었는지

`index.html`과 `contact.html`의 헤더에 똑같이 다크모드 버튼을 넣었습니다.

```html
<button type="button" class="theme-btn" id="themeBtn">다크모드</button>
```

`js/script.js`에서 이 버튼을 id로 찾아 `themeBtn` 변수에 담고, `click` 이벤트가 일어나면 `toggleDark` 함수가 실행되도록 연결했습니다.

```js
const themeBtn = document.querySelector('#themeBtn');   // 22번째 줄: id가 themeBtn인 버튼 선택

themeBtn.addEventListener('click', toggleDark);         // 35번째 줄: 클릭하면 toggleDark 실행
```

- 이벤트 대상 요소 : `#themeBtn` (헤더의 다크모드 버튼)
- 이벤트 종류 : `click`
- `script.js`를 두 페이지 모두 `</body>` 바로 앞에서 불러오기 때문에, 메인과 문의하기 페이지 둘 다 같은 코드로 동작합니다.

### 2) 함수 동작 - toggleDark가 하는 일

```js
function toggleDark() {
  document.body.classList.toggle('dark');                 // ① body에 dark 클래스를 붙이거나 뗀다

  // 지금 모드에 맞게 버튼 글자 바꾸기
  if (document.body.classList.contains('dark')) {         // ② 지금 dark 클래스가 있으면
    themeBtn.textContent = '라이트모드';                   //    버튼 글자를 '라이트모드'로
  } else {                                                // ③ 없으면
    themeBtn.textContent = '다크모드';                     //    다시 '다크모드'로
  }
}
```

① 페이지 전체 색을 바꿔야 하니까 가장 바깥에 있는 `body`에 클래스를 붙입니다.
② ③ 클래스를 바꾼 다음 `contains('dark')`로 지금 어떤 상태인지 확인해서, 버튼에 '다음에 누르면 바뀔 모드'가 보이도록 글자를 바꿉니다.

### 3) JS에서 클래스를 추가·제거하는 방식

`classList.toggle('dark')`를 사용했습니다. toggle은 클래스가 **없으면 추가하고, 있으면 제거**합니다.
그래서 `add`와 `remove`를 if문으로 나눠 쓰지 않아도 버튼 하나로 켜고 끌 수 있습니다.

| 클릭 횟수 | body 태그 상태 | 버튼 글자 |
| --- | --- | --- |
| 처음 (클릭 전) | `<body>` | 다크모드 |
| 1번 클릭 | `<body class="dark">` | 라이트모드 |
| 2번 클릭 | `<body class="">` | 다크모드 |

새로고침하면 body에 dark 클래스가 없는 처음 상태로 돌아갑니다. (과제 기준에서 새로고침 시 초기화 허용)

### 4) CSS에서 dark 클래스로 색이 바뀌는 원리 (JS와 CSS 연결)

`css/style.css`에서 색상을 직접 쓰지 않고 `:root`에 **CSS 변수**로 만들어 두었습니다. (배경 `--bg-color`는 크림색, 포인트 `--point-color`는 빵 껍질 같은 갈색)

```css
:root {
  --bg-color: #faf6f0;
  --sub-bg-color: #f1e8dc;
  --card-color: #ffffff;
  --text-color: #3b2f26;
  --muted-color: #7a6a5c;
  --point-color: #b8692d;
  ...
}
```

그리고 `body.dark`(= body에 dark 클래스가 붙었을 때)에서 **같은 이름의 변수 값만 어두운 색으로 다시 정했습니다.**

```css
body.dark {
  --bg-color: #1f1a16;
  --sub-bg-color: #2a231e;
  --card-color: #352d27;
  --text-color: #f3ece4;
  --muted-color: #c2b5a7;
  --point-color: #e0a065;
  ...
}
```

헤더, 섹션, 카드, 폼, 모달 같은 요소들은 전부 `background-color: var(--bg-color);`, `color: var(--text-color);`처럼 변수로 색을 가져옵니다.
JS가 body에 `dark` 클래스를 붙이면 `body.dark` 선택자가 적용되면서 변수 값이 바뀌고, 변수를 쓰는 모든 요소의 색이 한 번에 바뀝니다.
body 안에 있는 요소들은 body의 변수 값을 물려받기 때문에 요소마다 다크모드 스타일을 따로 쓸 필요가 없습니다.

또 `body`, `.header`, `.footer` 등에 `transition: background-color 0.3s`를 넣어서 색이 갑자기 바뀌지 않고 부드럽게 바뀌도록 했습니다.

### 정리

| 단계 | 파일 | 코드 |
| --- | --- | --- |
| 이벤트 | `index.html`, `contact.html` / `js/script.js` | `#themeBtn` 버튼에 `addEventListener('click', toggleDark)` |
| 함수 | `js/script.js` | `toggleDark()` 실행 |
| 클래스 변화 | `js/script.js` | `document.body.classList.toggle('dark')` |
| 색상 변화 | `css/style.css` | `body.dark`에서 `--bg-color` 등 변수 값 변경 → `var()`를 쓰는 요소 전체 색 변경 |

---

## 문항 2. 반응형 영역 설명 - 헤더 GNB (햄버거 메뉴)

화면 너비에 따라 모양이 바뀌는 영역으로 **헤더의 GNB 메뉴**를 골랐습니다.
PC에서는 메뉴가 가로로 한 줄로 보이고, 모바일(768px 이하)에서는 메뉴가 숨겨지고 햄버거 버튼을 눌러야 세로로 펼쳐집니다.

### 1) HTML 구조

```html
<header class="header">
  <div class="inner header-inner">
    <h1 class="logo"><a href="index.html">MILLE<span>BAKERY</span></a></h1>
    <nav class="gnb" aria-label="주 메뉴">
      <ul class="gnb-list">
        <li><a href="index.html#about">브랜드</a></li>
        <li><a href="index.html#menu">메뉴</a></li>
        <li><a href="index.html#daily">밀레의 하루</a></li>
        <li><a href="index.html#visit">매장 안내</a></li>
        <li><a href="contact.html">문의하기</a></li>
      </ul>
    </nav>
    <div class="header-btns">
      <button type="button" class="theme-btn" id="themeBtn">다크모드</button>
      <button type="button" class="menu-btn" id="menuBtn" aria-label="메뉴 열기">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </div>
</header>
```

- `header.header` 안의 `div.header-inner`가 로고(`h1.logo`), 메뉴(`nav.gnb`), 버튼 묶음(`div.header-btns`)을 감쌉니다.
- 메뉴는 `nav.gnb` > `ul.gnb-list` > `li` > `a` 구조입니다.
- `button.menu-btn`은 햄버거 버튼이고, 안의 `span` 3개가 세 줄 선이 됩니다.

### 2) 기본(PC) 스타일

`css/style.css`의 기본 스타일(PC 기준) 중 헤더 부분입니다. 주석은 설명을 위해 README에만 달았습니다.

```css
.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;   /* 로고 - 메뉴 - 버튼을 양 끝으로 벌림 */
  height: 70px;
}

.gnb-list {
  display: flex;                    /* li를 가로로 나란히 */
}

.gnb-list li {
  margin: 0 18px;                   /* 메뉴 사이 간격 */
}

.menu-btn {
  display: none;                    /* PC에서는 햄버거 버튼 숨김 */
}
```

### 3) 미디어쿼리에서 바뀌는 속성

**태블릿 `@media (max-width: 1024px)`**

| 선택자 | 속성 | PC | 태블릿 | 이유 |
| --- | --- | --- | --- | --- |
| `.gnb-list li` | `margin` | `0 18px` | `0 10px` | 화면이 좁아져도 메뉴가 한 줄에 들어가도록 간격을 줄임 |

**모바일 `@media (max-width: 768px)`**

| 선택자 | 속성 | 바뀌기 전 | 모바일 | 화면 변화 |
| --- | --- | --- | --- | --- |
| `.menu-btn` | `display` | `none` | `block` | 햄버거 버튼이 나타남 |
| `.header-btns` | `display`, `align-items` | (없음) | `flex`, `center` | 다크모드 버튼과 햄버거 버튼을 가로로 나란히 세로 가운데 정렬 |
| `.gnb` | `display` | (기본 block) | `none` | 가로 메뉴가 사라짐 |
| `.gnb` | `position`, `top`, `left`, `width` | (없음) | `absolute`, `70px`, `0`, `100%` | 메뉴가 열리면 헤더(높이 70px) 바로 아래에 화면 너비만큼 펼쳐짐 |
| `.gnb` | `background-color`, `border-bottom` | (없음) | `var(--bg-color)`, `1px solid var(--line-color)` | 펼쳐진 메뉴 뒤의 내용이 비치지 않게 배경색을 넣음 |
| `.gnb.open` | `display` | - | `block` | JS가 open 클래스를 붙이면 메뉴가 보임 |
| `.gnb-list` | `flex-direction` | `row` (기본값) | `column` | 메뉴가 가로 → 세로 한 줄씩으로 바뀜 |
| `.gnb-list li` | `margin` | `0 10px` | `0` | 세로 메뉴에서는 좌우 간격이 필요 없어서 없앰 |
| `.gnb-list li` | `border-top` | (없음) | `1px solid var(--line-color)` | 메뉴 항목 사이에 구분선 |
| `.gnb-list a` | `display`, `padding` | inline, 없음 | `block`, `16px 20px` | 글자뿐 아니라 줄 전체를 눌러도 이동되게 터치 영역을 넓힘 |

아래는 `css/style.css`의 모바일 미디어쿼리 중 헤더 부분만 가져온 것입니다.

```css
@media (max-width: 768px) {
  .header-btns {
    display: flex;
    align-items: center;
  }

  .menu-btn {
    display: block;
    margin-left: 12px;
    padding: 4px;
  }

  .gnb {
    display: none;
    position: absolute;
    top: 70px;
    left: 0;
    width: 100%;
    border-bottom: 1px solid var(--line-color);
    background-color: var(--bg-color);
  }

  .gnb.open {
    display: block;
  }

  .gnb-list {
    flex-direction: column;
  }

  .gnb-list li {
    margin: 0;
    border-top: 1px solid var(--line-color);
  }

  .gnb-list a {
    display: block;
    padding: 16px 20px;
  }
}
```

`.gnb`의 `position: absolute`는 `.header`에 `position: sticky`가 있어서 헤더를 기준으로 위치가 잡힙니다. 그래서 스크롤을 내려도 메뉴가 헤더 바로 밑에 붙어서 열립니다.

### 4) 햄버거 버튼과 연결 (js/script.js)

```js
const menuBtn = document.querySelector('#menuBtn');
const gnb = document.querySelector('.gnb');

function toggleMenu() {
  gnb.classList.toggle('open');       // 메뉴 보이기/숨기기
  menuBtn.classList.toggle('active'); // 버튼 모양 ≡ ↔ X
}

menuBtn.addEventListener('click', toggleMenu);
```

`.menu-btn.active`일 때는 첫 번째·세 번째 `span`을 `transform: rotate(45deg)`, `rotate(-45deg)`로 돌리고 두 번째 `span`을 `opacity: 0`으로 숨겨서 X 모양이 되게 했습니다.

### 5) 화면 변화 정리

| 화면 | 모양 |
| --- | --- |
| PC (1025px 이상) | 로고 / 메뉴 5개 가로 한 줄 / 다크모드 버튼. 메뉴 사이 간격 36px |
| 태블릿 (769~1024px) | PC와 같은 가로 메뉴지만 간격이 20px로 줄어듦 |
| 모바일 (768px 이하) | 로고 / 다크모드 버튼 + 햄버거 버튼만 보임 → 햄버거를 누르면 헤더 아래로 메뉴가 세로로 펼쳐지고, 버튼이 X로 바뀜. 메뉴를 누르면 다시 닫힘 |
