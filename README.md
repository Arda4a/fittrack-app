# 🎯 FitTrack - Premium Nutrition & Vision (2026)

FitTrack, teknolojiyi sağlıkla birleştirerek modern dijital sağlık standartlarını belirleyen, yapay zeka destekli bir kalori ve beslenme takip platformudur. Kullanıcıların hedeflerine (Kilo Verme, Kas Yapma, Form Koruma) göre dinamik beslenme programları sunar ve tüketilen besinleri anlık olarak veritabanına işler.

---

## 🚀 Proje Mimarisi

Proje, yüksek performans ve sunucusuz (serverless) ölçeklenebilirlik amacıyla **Frontend** ve **Backend** olarak iki bağımsız mimariye ayrılmıştır:

* **📂 /frontend:** Kullanıcı arayüzünü barındıran statik web sayfaları (HTML5, CSS3, Modern JavaScript). Güneş/Ay ikonu ile entegre, tarayıcı hafızasıyla (`localStorage`) senkronize çalışan akıllı **Açık/Koyu Tema** desteğine sahiptir.
* **📂 /backend:** API isteklerini karşılayan, kalori verilerini işleyen ve veri tabanına güvenli şekilde kaydeden Node.js / Express.js sunucu katmanı.

---

## 🛠️ Kullanılan Teknolojiler

* **Frontend:** HTML5, CSS3 (Custom Variables & Glassmorphic Design), Vanilla JavaScript, FontAwesome 6, Plus Jakarta Sans & Poppins Google Fonts.
* **Backend:** Node.js, Express.js, MySQL (Veri tabanı entegrasyonu).
* **Barındırma (Deployment):** Vercel (Frontend), Render (Backend).

---

## 💻 Yerel Kurulum ve Çalıştırma

Projeyi kendi bilgisayarınızda test etmek için:

1. Bu depoyu klonlayın:
   ```bash
   git clone [https://github.com/KULLANICI_ADI/fittrack-app.git](https://github.com/KULLANICI_ADI/fittrack-app.git)
