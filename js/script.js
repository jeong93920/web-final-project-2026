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

// ===== 헤더 숨기기 =====
// 아래로 스크롤하면 헤더를 숨기고, 위로 올리면 다시 보여줌
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', function () {
  const nowScroll = window.scrollY;

  if (nowScroll > lastScroll && nowScroll > 100 && !gnb.classList.contains('open')) {
    header.classList.add('hide');
  } else {
    header.classList.remove('hide');
  }

  lastScroll = nowScroll;
});

// ===== 마우스 커서 =====
// 마우스가 있는 기기(PC)에서만 동작
const cursor = document.querySelector('#cursor');

if (window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('mousemove', function (e) {
    gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.3 });
  });

  // 링크, 버튼 위에 올리면 커서 크게
  const hoverTargets = document.querySelectorAll('a, button');
  hoverTargets.forEach(function (item) {
    item.addEventListener('mouseenter', function () {
      cursor.classList.add('hover');
    });
    item.addEventListener('mouseleave', function () {
      cursor.classList.remove('hover');
    });
  });

  // 버튼에 마우스를 올리면 버튼이 마우스 쪽으로 살짝 끌려옴 (자석 효과)
  const magnetBtns = document.querySelectorAll('.btn');
  magnetBtns.forEach(function (btn) {
    btn.addEventListener('mousemove', function (e) {
      const rect = btn.getBoundingClientRect();
      // 버튼 가운데에서 마우스가 얼마나 떨어져 있는지
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.4 });
    });
    btn.addEventListener('mouseleave', function () {
      gsap.to(btn, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' });
    });
  });

  // 메뉴 카드 위에서는 DRAG 표시
  const menuCards = document.querySelectorAll('.menu-card');
  menuCards.forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      cursor.classList.add('drag');
    });
    card.addEventListener('mouseleave', function () {
      cursor.classList.remove('drag');
    });
  });
}

// ===== GSAP 모션 =====
gsap.registerPlugin(ScrollTrigger);

// 1) 첫 화면 : 큰 글자가 아래에서 올라오고, 빵들이 튀어나옴
gsap.from('.hero-title .line span, .sub-title .line span', {
  yPercent: 100,
  duration: 1.2,
  ease: 'power4.out',
  stagger: 0.15
});

gsap.from('.float-item', {
  scale: 0,
  rotation: -90,
  duration: 1.2,
  ease: 'back.out(1.7)',
  stagger: 0.1,
  delay: 0.4
});

// 2) 마우스를 움직이면 빵들이 조금씩 다른 거리로 따라 움직임
const floatItems = document.querySelectorAll('.float-item');

window.addEventListener('mousemove', function (e) {
  // 화면 가운데를 0으로 해서 -0.5 ~ 0.5 사이 값
  const moveX = e.clientX / window.innerWidth - 0.5;
  const moveY = e.clientY / window.innerHeight - 0.5;

  floatItems.forEach(function (item) {
    const speed = item.dataset.speed;
    gsap.to(item.querySelector('img'), {
      x: moveX * 60 * speed,
      y: moveY * 60 * speed,
      duration: 1
    });
  });
});

// 3) 스크롤을 내리면 빵들이 각자 다른 속도로 위로 올라감
floatItems.forEach(function (item) {
  gsap.to(item, {
    y: -150 * item.dataset.speed,
    ease: 'none',
    scrollTrigger: {
      trigger: item.closest('section'),
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });
});

// 4) .reveal 요소들이 화면에 들어오면 아래에서 올라오며 나타남
const reveals = document.querySelectorAll('.reveal');

reveals.forEach(function (el) {
  gsap.from(el, {
    y: 60,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 88%'
    }
  });
});

// 5) 숫자가 0부터 올라가는 카운트
const counts = document.querySelectorAll('.count');

counts.forEach(function (el) {
  const number = { value: 0 };

  gsap.to(number, {
    value: el.dataset.count,
    duration: 2,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 85%'
    },
    onUpdate: function () {
      el.textContent = Math.round(number.value);
    }
  });
});

// 6) 푸터의 큰 로고가 아래에서 올라옴
gsap.from('.footer-logo span', {
  yPercent: 100,
  duration: 1.2,
  ease: 'power4.out',
  scrollTrigger: {
    trigger: '.footer',
    start: 'top 85%'
  }
});

// 7) 벤토 크루아상 : 스크롤에 맞춰 빙글 돌기
if (document.querySelector('.bento-cut')) {
  gsap.to('.bento-cut img', {
    rotation: 360,
    ease: 'none',
    scrollTrigger: {
      trigger: '.bento-cut',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });
}

// 8) 오븐 타임 : PC에서는 세로 스크롤을 하면 타임라인이 가로로 지나가고, 선이 노랗게 채워짐
const dailyWrap = document.querySelector('.daily-wrap');

if (dailyWrap) {
  const mm = gsap.matchMedia();

  mm.add('(min-width: 1025px)', function () {
    // 타임라인 전체 길이에서 화면 너비만큼 뺀 거리
    function getDistance() {
      return dailyWrap.scrollWidth - window.innerWidth;
    }

    const dailyMotion = gsap.timeline({
      scrollTrigger: {
        trigger: '.daily',
        start: 'top top',
        end: function () {
          return '+=' + getDistance();
        },
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true
      }
    });

    // 0초에 두 애니메이션을 같이 시작
    dailyMotion.to(dailyWrap, { x: function () { return -getDistance(); }, ease: 'none' }, 0);
    dailyMotion.to('.daily-progress', { scaleX: 1, ease: 'none' }, 0);
  });
}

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
