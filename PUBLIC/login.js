// Login handling that requires prior registration
document.addEventListener('DOMContentLoaded', function () {
	const form = document.getElementById('loginForm');
	const emailEl = document.getElementById('email');
	const passEl = document.getElementById('password');
	const errEl = document.getElementById('loginError');
	const backBtn = document.getElementById('backBtn');
	const forgot = document.getElementById('forgotLink');

	function loadUsers() {
		try { const raw = localStorage.getItem('shoe_users'); return raw ? JSON.parse(raw) : []; } catch (e) { return []; }
	}

	function setSession(email) { localStorage.setItem('shoe_user', JSON.stringify({ email, loggedAt: Date.now() })); }

	backBtn.addEventListener('click', function () { window.location.href = 'home.html'; });

	forgot.addEventListener('click', function (e) {
		e.preventDefault();
		const addr = emailEl.value.trim();
		if (!addr) return alert('Enter your email to reset password.');
		alert('A password reset link would be sent to ' + addr + ' (demo).');
	});

	form.addEventListener('submit', function (e) {
		e.preventDefault();
		errEl.style.display = 'none';
		const email = (emailEl.value || '').trim().toLowerCase();
		const pass = passEl.value || '';

		if (!email || !pass) {
			errEl.textContent = 'Please enter both email and password.';
			errEl.style.display = 'block';
			return;
		}

		if (pass.length < 6) {
			errEl.textContent = 'Password must be at least 6 characters.';
			errEl.style.display = 'block';
			return;
		}

		const users = loadUsers();
		const user = users.find(u => u.email === email);
		if (!user) {
			errEl.innerHTML = 'No account found for that email. <a href="registra.html">Register first</a>';
			errEl.style.display = 'block';
			return;
		}

		if (user.password !== pass) {
			errEl.textContent = 'Invalid password.';
			errEl.style.display = 'block';
			return;
		}

		// Successful login
		setSession(email);
		window.location.href = 'home.html';
	});
});

