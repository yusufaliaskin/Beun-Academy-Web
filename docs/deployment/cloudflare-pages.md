# Cloudflare Pages Free Dağıtım Rehberi

Bu doküman, **BEÜN Academy Web** statik tanıtım sitesinin ayrı bir GitHub deposu üzerinden **Cloudflare Pages Free** ortamına nasıl bağlanacağını ve yönetileceğini adım adım açıklar.

---

## 1. Mimari Özeti

- **Tür:** Tamamen statik React + TypeScript + Vite SPA (`dist/`)
- **Backend / Veritabanı:** v1 sürümünde **yok** (Supabase veya sunucu tarafı gizli anahtar gerekmez).
- **SPA yönlendirme:** `public/_redirects` → `/* /index.html 200`
- **Güvenlik ve önbellek başlıkları:** `public/_headers`
- **CI doğrulama:** `.github/workflows/ci.yml` (`npm ci`, `typecheck`, `lint`, `test`, `build`, `dist` artifact yükleme)

---

## 2. GitHub Deposunu Hazırlama

1. Mobil uygulama deposundan **bağımsız** yeni bir GitHub deposu oluşturun (ör. `beun-academy-web`).
2. Bu klasördeki projeyi `main` dalına gönderin:
   ```bash
   git add .
   git commit -m "chore: initial web project setup"
   git branch -M main
   git remote add origin https://github.com/<KULLANICI_VEYA_ORG>/beun-academy-web.git
   git push -u origin main
   ```
3. Push sonrasında GitHub Actions üzerindeki **CI** iş akışının yeşil (başarılı) geçtiğini doğrulayın.

---

## 3. Cloudflare Pages Projesini Oluşturma

1. [Cloudflare Dashboard](https://dash.cloudflare.com/) hesabınıza giriş yapın.
2. Sol menüden **Workers & Pages** → **Create** → **Pages** → **Connect to Git** yolunu izleyin.
3. GitHub hesabınızı yetkilendirin ve `beun-academy-web` deposunu seçin.
4. Derleme (Build) ayarlarını aşağıdaki gibi girin:
   - **Project name:** `beun-academy` (isteğe göre özelleştirilebilir; varsayılan URL `https://beun-academy.pages.dev` olur)
   - **Production branch:** `main`
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. **Environment variables** bölümüne aşağıdaki değişkeni ekleyin:
   - `NODE_VERSION` = `22` (GitHub Actions CI ile aynı LTS sürümü)
6. **Save and Deploy** butonuna basın.

---

## 4. İsteğe Bağlı Ortam Değişkenleri

Tüm değişkenler **isteğe bağlıdır** ve yalnızca derleme sırasında kullanılır:

| Değişken | Amaç | Varsayılan |
| --- | --- | --- |
| `NODE_VERSION` | Cloudflare derleme Node.js sürümü | `22` (önerilir) |
| `VITE_SITE_URL` | Kanonik URL (`canonical`, Open Graph meta etiketleri) | Tanımsız / yapılandırılabilir |
| `VITE_ADMIN_PANEL_URL` | Gelecekteki Admin Panel bağlantısı (`https://` zorunlu) | Boş (gizli) |

> **Önemli:** İstemci tarafında `VITE_*` değişkenleri derleme çıktısına açık olarak gömülür. Bu alanlara **asla** gizli anahtar (API secret, token vb.) eklemeyin.

---

## 5. Önizleme (Preview) Dağıtımları

- `main` dışındaki her branch ve her Pull Request için Cloudflare Pages otomatik olarak benzersiz bir önizleme URL'si üretir (`https://<commit-veya-branch>.beun-academy.pages.dev`).
- İnceleme ve QA doğrulamaları bu önizleme adresleri üzerinden `main` birleştirmesinden önce yapılabilir.

---

## 6. Özel Alan Adı (Custom Domain) ve HTTPS

1. Cloudflare Pages projenizde **Custom domains** → **Set up a custom domain** adımına girin.
2. Nihai alan adınızı yazın (ör. `academy.example.edu.tr` veya kurumsal alt alan adı).
3. DNS kaydı Cloudflare üzerinde otomatik CNAME olarak eklenir (veya harici DNS sağlayıcısına verilen CNAME değeri tanımlanır).
4. **SSL/TLS** modunun **Full (strict)** olduğundan ve Edge Certificates altında **Always Use HTTPS** seçeneğinin açık olduğundan emin olun.
5. Özel alan adı doğrulandıktan sonra:
   - **SSL/TLS → Edge Certificates → HSTS** ayarını kademeli olarak etkinleştirin.
   - `VITE_SITE_URL` ortam değişkenini nihai `https://...` alan adıyla güncelleyin ve yeniden dağıtım tetikleyin.
   - `public/robots.txt` içindeki `Sitemap:` satırını ve `public/sitemap.xml` içindeki `<loc>` URL'lerini nihai alan adıyla güncelleyin.

---

## 7. Dağıtım Sonrası Hızlı Kontrol Listesi

- [ ] `/` ve tüm alt rotalar (`/hakkinda`, `/ozellikler`, `/uygulama-ekranlari`, `/indir`, `/surumler`, `/haberler`, `/sss`, `/destek`, `/gizlilik`, `/kullanim-kosullari`) doğrudan yenilendiğinde `200 OK` dönüyor mu?
- [ ] `https://<alan-adi>/robots.txt` ve `https://<alan-adi>/sitemap.xml` erişilebilir mi?
- [ ] Tarayıcı geliştirici araçlarında `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` ve `Content-Security-Policy` başlıkları görünüyor mu?
- [ ] Android `v0.1.3` indirme butonu doğrudan doğrulanmış GitHub Release APK dosyasına yönlendiriyor mu?
- [ ] `VITE_ADMIN_PANEL_URL` boşken Admin Panel bağlantısı tamamen gizli mi?
- [ ] Tarayıcı konsolunda CSP ihlali veya 4xx/5xx hatası var mı?
