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

// ===== 모달 =====
const modal = document.querySelector('#modal');
const modalClose = document.querySelector('#modalClose');
const timeBtn = document.querySelector('#timeBtn');

function openModal() {
  modal.classList.add('show');
  document.body.classList.add('no-scroll'); // 모달 뒤 화면이 스크롤되지 않게
}

function closeModal() {
  modal.classList.remove('show');
  document.body.classList.remove('no-scroll');
}

modalClose.addEventListener('click', closeModal);

// 어두운 배경을 눌러도 닫히게
modal.addEventListener('click', function (e) {
  if (e.target === modal) {
    closeModal();
  }
});

// ESC 키로도 닫히게
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && modal.classList.contains('show')) {
    closeModal();
  }
});

// 메인 페이지에만 있는 '빵 나오는 시간 보기' 버튼
if (timeBtn) {
  timeBtn.addEventListener('click', openModal);
}

// ===== 맨 위로 버튼 =====
const topBtn = document.querySelector('#topBtn');

// 400px 넘게 내려오면 버튼 보이기
window.addEventListener('scroll', function () {
  if (window.scrollY > 400) {
    topBtn.classList.add('show');
  } else {
    topBtn.classList.remove('show');
  }
});

topBtn.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== 라이브러리 =====
// AOS : 스크롤할 때 요소가 나타나는 애니메이션
AOS.init({
  duration: 800,
  once: true
});

// Swiper : 메인 페이지 시그니처 메뉴 슬라이더 (메인에만 있음)
if (document.querySelector('.menu-swiper')) {
  const menuSwiper = new Swiper('.menu-swiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev'
    },
    // 화면 너비에 따라 보이는 개수 바꾸기
    breakpoints: {
      769: {
        slidesPerView: 2
      },
      1025: {
        slidesPerView: 3
      }
    }
  });
}
