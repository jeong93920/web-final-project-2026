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

// ===== 크루아상 한 입씩 먹기 (메인에만 있음) =====
const breadBtn = document.querySelector('#breadBtn');
const breadText = document.querySelector('#breadText');

// 먹은 횟수(0~4)에 맞춰 보여줄 문장
const breadTexts = [
  '크루아상을 눌러서 먹어보세요.',
  '하나에 버터가 23g 들어가요.',
  '버터를 세 번 접어서 결을 만들어요.',
  '반죽은 48시간 동안 재워요.',
  '부스러기만 남았네요. 한 번 더 누르면 새 빵이 나와요.'
];
let bite = 0;

function eatBread() {
  bite = bite + 1;

  // 다 먹었으면 처음으로
  if (bite > 4) {
    bite = 0;
  }

  breadBtn.className = 'bread bite-' + bite;
  breadText.textContent = breadTexts[bite];
}

if (breadBtn) {
  breadBtn.addEventListener('click', eatBread);
}

// ===== GSAP 모션 =====
gsap.registerPlugin(ScrollTrigger);

// 1) 첫 화면 : 큰 글자가 아래에서 올라오고, 빵들이 서서히 나타남
gsap.from('.hero-title .line span, .sub-title .line span', {
  yPercent: 100,
  duration: 1.2,
  ease: 'power4.out',
  stagger: 0.15
});

gsap.from('.float-item', {
  scale: 0.6,
  opacity: 0,
  duration: 1.2,
  ease: 'power3.out',
  stagger: 0.1,
  delay: 0.4
});

// 2) 스크롤을 내리면 빵들이 각자 다른 속도(data-speed)로 위로 올라감
const floatItems = document.querySelectorAll('.float-item');

floatItems.forEach(function (item) {
  gsap.to(item, {
    y: -80 * item.dataset.speed,
    ease: 'none',
    scrollTrigger: {
      trigger: item.closest('section'),
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });
});

// 3) 오븐 타임 : 스크롤을 내리면 시간이 하나씩 왼쪽에서 나타남
const dailyItems = document.querySelectorAll('.daily-item');

dailyItems.forEach(function (item) {
  gsap.from(item, {
    x: -40,
    opacity: 0,
    duration: 0.8,
    scrollTrigger: {
      trigger: item,
      start: 'top 85%'
    }
  });
});

// 4) 폴라로이드 사진이 한 장씩 나타남 (메인에만 있음)
if (document.querySelector('.polaroid-list')) {
  gsap.from('.polaroid', {
    opacity: 0,
    duration: 0.5,
    stagger: 0.2,
    scrollTrigger: {
      trigger: '.polaroid-list',
      start: 'top 75%'
    }
  });
}

// 5) 푸터의 큰 로고가 아래에서 올라옴
gsap.from('.footer-logo span', {
  yPercent: 100,
  duration: 1.2,
  ease: 'power4.out',
  scrollTrigger: {
    trigger: '.footer',
    start: 'top 85%'
  }
});

// ===== Swiper : 메뉴 카드 슬라이더 (메인에만 있음) =====
if (document.querySelector('.menu-swiper')) {
  const menuSwiper = new Swiper('.menu-swiper', {
    slidesPerView: 'auto',
    spaceBetween: 20,
    freeMode: true,
    grabCursor: true,
    scrollbar: {
      el: '.swiper-scrollbar',
      draggable: true
    }
  });
}
