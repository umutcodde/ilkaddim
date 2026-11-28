# İlkAddım

İlkAddım — Azərbaycanda 14–60 yaş arası istifadəçilər üçün sadə, təhlükəsiz və lokal başlanğıc fitness MVP-si.

## Nə edir?

- **Fərdi plan:** yaş, boy, çəki, yağ faizi (opsional), hədəf və aktivlik səviyyəsinə görə
- **Hesablama:** BMI, BMI kateqoriyası, gündəlik kalori hədəfi, su norması
- **3 pulsuz məşq proqramı:** Ev başlanğıc, Zal başlanğıc, Yağ azaltma/kondisiya
- **3 pulsuz yemək planı:** Arıqlama, Balanslı saxlama, Əzələ/artım
- **Premium (demo):** 4 həftəlik detallı zal/ev/menyu planları — 7 AZN/ay
- **4 dil:** AZ / EN / RU / TR
- **Responsive dizayn:** mobil və desktop

## Vacib qeyd

Bu sayt tibbi məsləhət vermir. 14–17 yaş, xroniki xəstəlik, zədə, hamiləlik və ya həkim məhdudiyyəti olan hallarda mütəxəssislə məsləhətləşin.

Premium/ödəniş axını bu MVP-də **demo**dur. Real ödəniş üçün backend/payment inteqrasiyası lazımdır.

## Lokal işə salmaq

Sadə üsul: `index.html` faylını brauzerdə aç.

Lokal server:

```powershell
cd "C:\Users\MSI\OneDrive\Belgeler\Default Project"
python -m http.server 8000
```

Sonra: [http://localhost:8000](http://localhost:8000)

## GitHub-a paylaşmaq və GitHub Pages-də publish

### 1) Repo yarat

GitHub-da yeni repo yarat: `ilkaddim` (Public).

### 2) Faylları yüklə

Əgər `git` quraşdırılıbsa:

```powershell
cd "C:\Users\MSI\OneDrive\Belgeler\Default Project"
git init
git add .
git commit -m "Initial İlkAddım MVP"
git branch -M main
git remote add origin https://github.com/umutcodde/ilkaddim.git
git push -u origin main
```

`git` yoxdursa: GitHub repo səhifəsində **Add file → Upload files** ilə bu qovluqdakı faylları yüklə.

### 3) GitHub Pages aktiv et

Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.

`main` branch-ə push olduqdan sonra Actions workflow avtomatik deploy edəcək.

Sayt URL-i belə olacaq:

```text
https://umutcodde.github.io/ilkaddim/
```

### 4) SEO/linkləri yenilə

Deploy etdikdən sonra bu fayllarda `umutcodde` yazısını real GitHub username ilə əvəz et:

- `index.html` (canonical, og:url, og:image, twitter:image, JSON-LD)
- `robots.txt` (Sitemap)
- `sitemap.xml` (loc)

## Fayl strukturu

```text
.
├── .github/workflows/pages.yml   # GitHub Pages deploy
├── app.js                        # Hesablama, dil, proqramlar, demo abunəlik
├── favicon-32.png
├── favicon-192.png
├── favicon-512.png
├── index.html                    # Əsas səhifə + SEO meta
├── og-image.png                  # Sosial paylaşım şəkli
├── README.md
├── robots.txt
├── sitemap.xml
└── styles.css                    # UI, animasiya, responsive
```

## Növbəti inkişaf

- Backend + real auth (Supabase/Firebase)
- Real ödəniş inteqrasiyası / manual Leobank təsdiqi
- İstifadəçi hesabında plan/progress saxlama
- Video/GIF hərəkət texnikaları
- Müxtəlif SEO landing səhifələri (AZ/RU)
- Mütəxəssis (məşqçi/dietoloq) məzmun yoxlaması
