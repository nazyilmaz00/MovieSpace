// Aktif kullanıcıyı çek
let activeUser = JSON.parse(localStorage.getItem('moviespace_active_user')); //let kullanıldu çünkü değişken değeri değişebilir

// Giriş yapılmamışsa giriş sayfasına yönlendir
if (!activeUser) {
    alert('Bu sayfayı görüntülemek için önce giriş yapmalısınız.');
    window.location.href = 'girisyap.html';
} else {
    // Form alanlarını giriş yapan kişinin bilgileriyle doldur
    document.getElementById('username').value = activeUser.username;
    document.getElementById('fullname').value = activeUser.fullname;
    document.getElementById('birthdate').value = activeUser.birthdate;
}

// Değişiklikleri Kaydetme
const profileForm = document.getElementById('profileForm');

profileForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const newUsername = document.getElementById('username').value.trim().toLowerCase(); //tüm harfler küçük
    const newFullname = document.getElementById('fullname').value.trim(); //baş son boşluklar silinir
    const newBirthdate = document.getElementById('birthdate').value;
    const newPassword = document.getElementById('password').value;

    let users = JSON.parse(localStorage.getItem('moviespace_users')) || [];

    // Kullanıcı adı değiştiyse başka biri tarafından alınmış mı kontrol et
    if (newUsername !== activeUser.username) {
        const isTaken = users.some(u => u.username === newUsername);
        if (isTaken) {
            alert('Bu kullanıcı adı zaten kullanılıyor! Lütfen başka bir tane seçin.');
            return;
        }
    }

    // Ana listede bu kullanıcıyı bul ve güncelle
    const userIndex = users.findIndex(u => u.username === activeUser.username);
    if (userIndex !== -1) {
        users[userIndex].username = newUsername;
        users[userIndex].fullname = newFullname;
        users[userIndex].birthdate = newBirthdate;

        // Sadece yeni şifre alanı doluysa şifreyi değiştir
        if (newPassword.trim() !== '') {
            users[userIndex].password = newPassword;
        }

        // Hem ana listeyi hem aktif kullanıcıyı güncelle
        activeUser = users[userIndex];
        localStorage.setItem('moviespace_users', JSON.stringify(users));
        localStorage.setItem('moviespace_active_user', JSON.stringify(activeUser));

        document.getElementById('password').value = ''; // Şifre kutusunu temizle
        alert('Bilgileriniz başarıyla güncellendi!');
    }
});

// Çıkış Yapma
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', function (e) {
        e.preventDefault();
        localStorage.removeItem('moviespace_active_user');
        window.location.href = 'girisyap.html';
    });
}
