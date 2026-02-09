document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('regForm');
  const nameEl = document.getElementById('fullname');
  const emailEl = document.getElementById('regEmail');
  const passEl = document.getElementById('regPassword');
  const pass2El = document.getElementById('regPassword2');
  const errEl = document.getElementById('regError');
  const backBtn = document.getElementById('backToHome');

  function loadUsers() {
    try {
      const raw = localStorage.getItem('shoe_users');
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }

  function saveUsers(users) {
    localStorage.setItem('shoe_users', JSON.stringify(users));
  }

  backBtn.addEventListener('click', function () { window.location.href = 'home.html'; });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    errEl.style.display = 'none';
    const name = nameEl.value.trim();
    const email = emailEl.value.trim().toLowerCase();
    const pass = passEl.value;
    const pass2 = pass2El.value;

    if (!name || !email || !pass || !pass2) {
      errEl.textContent = 'Please fill all required fields.';
      errEl.style.display = 'block';
      return;
    }

    if (pass.length < 6) {
      errEl.textContent = 'Password must be at least 6 characters.';
      errEl.style.display = 'block';
      return;
    }

    if (pass !== pass2) {
      errEl.textContent = 'Passwords do not match.';
      errEl.style.display = 'block';
      return;
    }

    const users = loadUsers();
    const exists = users.find(u => u.email === email);
    if (exists) {
      errEl.textContent = 'An account with that email already exists. Please login.';
      errEl.style.display = 'block';
      return;
    }

    // Save user (demo: plaintext password)
    users.push({ name: name, email: email, password: pass, createdAt: Date.now() });
    saveUsers(users);

    alert('Account created successfully. You can now log in.');
    window.location.href = 'login.html';
  });
});
