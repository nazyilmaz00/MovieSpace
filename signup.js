const signupForm = document.getElementById('signupForm');

signupForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const fullname = document.getElementById('fullname').value.trim();
    const birthdate = document.getElementById('birthdate').value;
    const username = document.getElementById('username').value.trim().toLowerCase();
    const password = document.getElementById('password').value;

    let users = JSON.parse(localStorage.getItem('moviespace_users')) || [];

    if (users.some(user => user.username === username)) {
        alert('Bu kullanıcı adı zaten alınmış! Lütfen başka bir tane seçin.');
        return;
    }

    const newUser = {
        fullname: fullname,
        birthdate: birthdate,
        username: username,
        password: password
    };

    users.push(newUser); //users dizisinin sonuna yeni kişiyi ekler
    localStorage.setItem('moviespace_users', JSON.stringify(users)); //localstorage'a kaydeder
    localStorage.setItem('moviespace_active_user', JSON.stringify(newUser)); //en son üyeyi aktif kullanıcı yapar

    alert('MovieSpace\'e hoş geldin, ' + fullname + '!');
    window.location.href = 'hesabim.html'; //hesabım sayfasına yönlendirir
});
