const activeUser = JSON.parse(localStorage.getItem('moviespace_active_user')); // tarayıcıda kayıtlı veri kontrolü
const hesabimLink = document.getElementById('hesabimLink'); //değişkeni hesaba atama
const authLinks = document.getElementById('authLinks');  //değişkeni giriş yap üye ol kısmına atama

if (activeUser) {
    // Giriş yapılmışsa: Hesabım görünsün
    if (hesabimLink) hesabimLink.style.display = ''; //css dosyasını çalıştırır
    if (authLinks) authLinks.style.display = 'none';  //css dosyasını çalıştırmaz
} else {
    // Giriş yapılmamışsa: Hesabım gizlensin
    if (hesabimLink) hesabimLink.style.display = 'none';  //css dosyasını çalıştırmaz
    if (authLinks) authLinks.style.display = '';  //css dosyasını çalıştırır
}
