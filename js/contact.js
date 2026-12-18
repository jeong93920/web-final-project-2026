// ===== 문의 폼 유효성 검사 =====
const contactForm = document.querySelector('#contactForm');
const userName = document.querySelector('#userName');
const userEmail = document.querySelector('#userEmail');
const userPhone = document.querySelector('#userPhone');
const userMessage = document.querySelector('#userMessage');

// 이메일, 전화번호 형식
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^01[0-9]-?[0-9]{3,4}-?[0-9]{4}$/;

// 에러 메시지 보여주기
function showError(input, message) {
  const errorMsg = input.parentElement.querySelector('.error-msg');
  errorMsg.textContent = message;
  input.classList.add('error');
}

// 에러 메시지 지우기
function clearError(input) {
  const errorMsg = input.parentElement.querySelector('.error-msg');
  errorMsg.textContent = '';
  input.classList.remove('error');
}

function checkForm() {
  let isValid = true;

  // 이름
  if (userName.value.trim() === '') {
    showError(userName, '이름을 입력해 주세요.');
    isValid = false;
  } else {
    clearError(userName);
  }

  // 이메일
  if (userEmail.value.trim() === '') {
    showError(userEmail, '이메일을 입력해 주세요.');
    isValid = false;
  } else if (!emailPattern.test(userEmail.value.trim())) {
    showError(userEmail, '이메일 형식이 올바르지 않아요. (예: hello@oddcrumb.com)');
    isValid = false;
  } else {
    clearError(userEmail);
  }

  // 연락처
  if (userPhone.value.trim() === '') {
    showError(userPhone, '연락처를 입력해 주세요.');
    isValid = false;
  } else if (!phonePattern.test(userPhone.value.trim())) {
    showError(userPhone, '연락처 형식이 올바르지 않아요. (예: 010-1234-5678)');
    isValid = false;
  } else {
    clearError(userPhone);
  }

  // 문의 내용
  if (userMessage.value.trim().length < 10) {
    showError(userMessage, '문의 내용을 10자 이상 입력해 주세요.');
    isValid = false;
  } else {
    clearError(userMessage);
  }

  return isValid;
}

contactForm.addEventListener('submit', function (e) {
  e.preventDefault(); // 실제로 전송되지 않게 막기

  if (checkForm()) {
    openModal();
    contactForm.reset();
  }
});

// 다시 입력하기 시작하면 빨간 에러 표시 지우기
const formInputs = [userName, userEmail, userPhone, userMessage];

formInputs.forEach(function (input) {
  input.addEventListener('input', function () {
    if (input.classList.contains('error')) {
      clearError(input);
    }
  });
});
