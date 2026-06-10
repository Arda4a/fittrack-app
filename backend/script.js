const profileTrigger = document.getElementById('profile-trigger');
const modalOverlay = document.getElementById('modal-overlay');
const registerForm = document.getElementById('register-form');
const startBtn = document.getElementById('start-btn');
const proBtn = document.getElementById('pro-btn');
const proModal = document.getElementById('pro-modal');

// 1. Kayıt Pop-up Tetikleyici
profileTrigger.addEventListener('click', () => {
    const user = localStorage.getItem('currentUser');
    if (!user) {
        modalOverlay.classList.remove('hidden');
    } else {
        alert("Sisteme zaten " + user + " olarak kayıtlısınız.");
    }
});

// 2. Form Kaydetme
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const uName = document.getElementById('username').value;
    const data = {
        name: uName,
        age: document.getElementById('age').value,
        weight: document.getElementById('weight').value
    };
    localStorage.setItem(uName, JSON.stringify(data));
    localStorage.setItem('currentUser', uName);

    modalOverlay.classList.add('hidden');
    document.getElementById('welcome-text').innerText = "Hadi Başlayalım..";
    alert("Hesap başarıyla oluşturuldu!");
});

// 3. Pro Mod Şifre Kontrolü
proBtn.addEventListener('click', (e) => {
    e.preventDefault();
    proModal.classList.remove('hidden');
});

function checkProPass() {
    const p = prompt("Aktivasyon şifresini girin (İpucu: 1234):");
    if (p === "1234") {
        document.body.classList.add('pro-mode');
        proModal.classList.add('hidden');
        alert("Premium özellikler ve yeni tema aktif edildi!");
    } else {
        alert("Yanlış şifre.");
    }
}

function closePro() { proModal.classList.add('hidden'); }

// 4. Hedef Seçimi
startBtn.addEventListener('click', () => {
    const goal = prompt("Hedefiniz nedir? (Kilo Alma / Kilo Verme / Kilo Koruma)");
    if (goal) {
        alert(goal + " hedefiniz kaydedildi. Veritabanındaki size uygun programlar listeleniyor...");
    }
});