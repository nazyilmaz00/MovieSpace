const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const username = document.getElementById('kullanici-adi').value.trim().toLowerCase();
    const password = document.getElementById('sifre').value;

    const users = JSON.parse(localStorage.getItem('moviespace_users')) || [];

    const matchedUser = users.find(u => u.username === username && u.password === password);

    if (matchedUser) {
        localStorage.setItem('moviespace_active_user', JSON.stringify(matchedUser));
        window.location.href = 'hesabim.html';
    } else {
        alert('Kullanıcı adı veya şifre hatalı!');
    }
});
