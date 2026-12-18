// 저장해 둔 모드가 다크모드면 화면이 그려지기 전에 dark 클래스 붙이기
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
}

// 뒤로 가기로 돌아오면 예전 화면이 그대로 나오기 때문에 새로고침해서 모드 맞추기
window.addEventListener('pageshow', function (e) {
  if (e.persisted) {
    location.reload();
  }
});
