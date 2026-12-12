// ===== 모바일 햄버거 메뉴 =====
const menuBtn = document.querySelector('#menuBtn');
const gnb = document.querySelector('.gnb');
const gnbLinks = document.querySelectorAll('.gnb-list a');

function toggleMenu() {
  gnb.classList.toggle('open');
  menuBtn.classList.toggle('active');
}

menuBtn.addEventListener('click', toggleMenu);

// 메뉴 링크를 누르면 메뉴 닫기
gnbLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    gnb.classList.remove('open');
    menuBtn.classList.remove('active');
  });
});

// ===== 다크모드 =====
const themeBtn = document.querySelector('#themeBtn');

function toggleDark() {
  document.body.classList.toggle('dark');

  // 지금 모드에 맞게 버튼 글자 바꾸기
  if (document.body.classList.contains('dark')) {
    themeBtn.textContent = '라이트모드';
  } else {
    themeBtn.textContent = '다크모드';
  }
}

themeBtn.addEventListener('click', toggleDark);
