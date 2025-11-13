const password = document.getElementById('password');
const toggleBtn = document.getElementById('toggleBtn');
const form = document.getElementById('loginForm');

toggleBtn.addEventListener('click', function() {
  if (password.type === 'password') {
    password.type = 'text';
    toggleBtn.textContent = '🙈';
  } else {
    password.type = 'password';
    toggleBtn.textContent = '👁️';
  }
});

form.addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Login berhasil!\nUsername: ' + document.getElementById('username').value);
});
