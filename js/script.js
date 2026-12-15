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

// 3) .reveal 요소들이 화면에 들어오면 아래에서 올라오며 나타남
const reveals = document.querySelectorAll('.reveal');

reveals.forEach(function (el) {
  gsap.from(el, {
    y: 30,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 88%'
    }
  });
});

// 4) 숫자가 0부터 올라가는 카운트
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

// 6) 오븐 타임 : PC에서는 세로 스크롤을 하면 타임라인이 가로로 지나가고, 선이 노랗게 채워짐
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
