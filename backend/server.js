const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json()); // Arayüzden gelecek verileri okuyabilmek için

// 1. WampServer MySQL Bağlantı Ayarları
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // WampServer varsayılan kullanıcı adı
    password: '', // WampServer varsayılan şifre boştur
    database: 'fittrack_db' // phpMyAdmin'deki veri tabanı adı
});

// Veri tabanına bağlanmayı dene
db.connect((err) => {
    if (err) {
        console.error('Veri tabanına bağlanırken hata oluştu:', err);
        return;
    }
    console.log('FitTrack MySQL Veri Tabanına Başarıyla Bağlandı! 🚀');
});

// 2. API: Dışarıdan Kalori/Yemek Verisi Alıp Veri Tabanına Kaydetme (POST)
app.post('/api/kalori-ekle', (req, res) => {
    const { yemek_adi, kalori } = req.body;
    const sqlQuery = "INSERT INTO kalori_takip (yemek_adi, kalori) VALUES (?, ?)";

    db.query(sqlQuery, [yemek_adi, kalori], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(200).json({ message: 'Veri başarıyla kaydedildi!', id: result.insertId });
    });
});

// API: Kullanıcı Kayıt Etme (POST)
app.post('/api/kayit-ol', (req, res) => {
    const { eposta, sifre } = req.body;

    // E-postanın '@' işaretinden önceki kısmını kullanıcı adı olarak ayarla
    const kullanici_adi = eposta.split('@')[0];

    // Önce bu e-posta adresi zaten kayıtlı mı kontrol et
    const checkEmailQuery = "SELECT * FROM kullanicilar WHERE eposta = ?";

    db.query(checkEmailQuery, [eposta], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });

        if (results.length > 0) {
            return res.status(400).json({ error: 'Bu e-posta adresi zaten kayıtlı!' });
        }

        // E-posta yoksa yeni kullanıcıyı ekle
        const insertQuery = "INSERT INTO kullanicilar (kullanici_adi, eposta, sifre) VALUES (?, ?, ?)";
        db.query(insertQuery, [kullanici_adi, eposta, sifre], (err, result) => {
            if (err) return res.status(500).json({ error: err.message });

            res.status(200).json({ message: 'Kayıt başarıyla tamamlandı!' });
        });
    });
});

// API: Kullanıcı Giriş Yapma (GÜNCELLENDİ - Tüm profil verilerini dönecek şekilde)
app.post('/api/giris-yap', (req, res) => {
    const { eposta, sifre } = req.body;

    // Veri tabanında bu kullanıcıyı ara (Yeni eklediğimiz sütunları da çekeceğiz)
    const sqlQuery = "SELECT id, kullanici_adi, boy, kilo, yas, hareket_seviyesi, hedef FROM kullanicilar WHERE eposta = ? AND sifre = ?";

    db.query(sqlQuery, [eposta, sifre], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (results.length > 0) {
            // Başarılı girişte frontend'in kullanıcının profil durumunu anlaması için tüm user nesnesini dönüyoruz
            res.status(200).json({
                message: 'Giriş başarılı!',
                user: results[0]
            });
        } else {
            res.status(401).json({ error: 'Hatalı e-posta veya şifre girdiniz!' });
        }
    });
});

// API: Doğrudan Veritabanından Anlık Profil Kontrolü (YENİ EKLENDİ - program.html için)
app.get('/api/profil-kontrol/:id', (req, res) => {
    const kullaniciId = req.params.id;
    const sqlQuery = "SELECT boy, kilo, yas, hareket_seviyesi FROM kullanicilar WHERE id = ?";

    db.query(sqlQuery, [kullaniciId], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (result.length > 0) {
            res.status(200).json(result[0]);
        } else {
            res.status(404).json({ message: "Kullanıcı bulunamadı" });
        }
    });
});

// API: Profil Bilgilerini Güncelleme
app.post('/api/profil-guncelle', (req, res) => {
    const { kullanici_id, boy, kilo, yas, hareket_seviyesi, hedef } = req.body;

    const sqlQuery = `
        UPDATE kullanicilar 
        SET boy = ?, kilo = ?, yas = ?, hareket_seviyesi = ?, hedef = ? 
        WHERE id = ?
    `;

    db.query(sqlQuery, [boy, kilo, yas, hareket_seviyesi, hedef, kullanici_id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(200).json({ success: true, message: 'Profil başarıyla güncellendi!' });
    });
});
// API: İletişim Formu Kaydı
app.post('/api/iletisim', (req, res) => {
    const { ad, eposta, mesaj } = req.body;
    const sqlQuery = "INSERT INTO iletisim (ad, eposta, mesaj) VALUES (?, ?, ?)";

    db.query(sqlQuery, [ad, eposta, mesaj], (err, result) => {
        if (err) {
            return res.status(500).json({ success: false, error: err.message });
        }
        res.status(200).json({ success: true, message: 'Mesajınız başarıyla alındı!' });
    });
});
// API: Su Hedefini Hesapla ve Kaydet
app.post('/api/su-hedefi-olustur', (req, res) => {
    const { kullanici_id, cinsiyet, boy, kilo } = req.body;

    // Basit su hesaplama formülü: Kilo * 35ml
    const suHedefi = Math.round(kilo * 35);

    const sql = "UPDATE kullanicilar SET cinsiyet = ?, boy = ?, kilo = ?, gunluk_su_hedefi = ? WHERE id = ?";
    db.query(sql, [cinsiyet, boy, kilo, suHedefi, kullanici_id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, hedef: suHedefi });
    });
});

// API: Su Ekleme
app.post('/api/su-ekle', (req, res) => {
    const { kullanici_id, miktar } = req.body;

    // Veritabanında içilen_su sütununu güncelle
    const sql = "UPDATE kullanicilar SET icilen_su = icilen_su + ? WHERE id = ?";

    db.query(sql, [miktar, kullanici_id], (err, result) => {
        if (err) {
            console.error("Su ekleme hatası:", err);
            return res.status(500).json({ success: false, error: err.message });
        }
        res.status(200).json({ success: true, message: 'Su başarıyla eklendi!' });
    });
});


// Sunucuyu 3000 portunda başlat
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Arka plan sunucusu http://localhost:${PORT} adresinde çalışıyor.`);
});