# Best Think veb-saytı — Claude üçün iş qaydaları

Mənbə: ChatGPT-dən təhvil sənədi (7 noyabr 2026). Kodla uyğun gəlməyən yer olsa, kod əsasdır və fərq istifadəçiyə bildirilir.

## Sayt nədir
- Best Think Konsaltinq — Azərbaycanda vergi, mühasibat, kadr və konsaltinq xidmətləri. Sayt Azərbaycan dilindədir.
- Məqsəd: xidmətləri aydın təqdim etmək, qiymət təklifi və pulsuz konsultasiya müraciətləri toplamaq. Bloq, kalkulyatorlar və faydalı məlumatlar köməkçi bölmələrdir.
- Canlı sayt: https://besthink.az/ — hostinq GitHub Pages, branch `main`.

## İstifadəçi ilə iş
- İstifadəçi proqramçı deyil. Cavab Azərbaycan dilində, qısa, sadə, texniki terminsiz olsun.
- **`main`-ə push = sayt dərhal canlıya çıxır.** Əvvəl dəyişikliyi göstər (ekran şəkli ilə), istifadəçi açıq şəkildə “reala göndər” deməyincə `main`-ə push etmə.
  - **İstisna — yeni xəbər (bloq məqaləsi):** istifadəçi xəbərin mətnini və hər iki şəklini (üz qabığı + mətndaxili banner) təsdiqlədikdən sonra xəbəri birbaşa canlıya göndər; ekran şəkli ilə ayrıca təsdiq istəmə. Bu istisna yalnız qaydaya uyğun yeni xəbər əlavə etməyə aiddir; dizayn və ya kod dəyişikliyinə aid deyil.
- Canlıya göndərdikdən sonra GitHub Actions-ın nəticəsini yoxla və bildir.
- Təsdiqlənmiş dizaynı qoru. Kiçik, yoxlanıla bilən dəyişikliklər et.

## Texniki quruluş
- Statik HTML/CSS/JavaScript. Ortaq `header.html` və `footer.html` dinamik yüklənir.
- `script.js` — ortaq funksiyalar, formalar, kalkulyatorlar, bloq filtrləri. Dəyişiklik bir neçə səhifəyə təsir edir.
- `style.css` — əsas dizayn. Footer: `footer-v2.css` (açıq fon, tennis kortu fotosu `assets/footer-tennis.webp`, kartda şüar “Think best, move fast.”, aşağıda loqo rəngli böyük BEST THINK). Köhnə `footer-growth.css` və `hero-growth.css` artıq qoşulmur. Footerdəki forma pəncərələrinin (müraciət və təklif) qatlarını pozma.
- Workflow `.github/workflows/pages-and-dvx-sync.yml`: push, əl ilə başlatma, saatlıq DVX yoxlaması və deploy. DVX parser və son xəbərlər yoxlamalarını özü işlədir (`scripts/test-*.mjs`).
- Formalar Google Apps Script-ə bağlıdır. Apps Script kodu bu repoda deyil.
- `README.txt` köhnədir, cari təlimat kimi istifadə etmə.

## Dizayn
- Ağ / açıq mavi fon, tünd göy mətn, mavi və ölçülü yaşıl vurğular.
- Rənglər: navy `#0c1d36`, blue `#2466d3`, pale `#f5f8fc`, text `#13233e`. Şrift: Inter (ehtiyat Segoe UI, Tahoma, Arial).
- Mənbə keçidləri mavi və aydın seçilən olsun. Görünən mətn qısa ola bilər (“Marja.az”), keçid dəqiq məqaləyə aparmalıdır.

## Yeni bloq məqaləsi
- Lazım olanlar: əsas başlıq, kart üçün qısa başlıq, kateqoriya, istifadəçinin verdiyi tarix, mətn, əsas şəkil, lazım olsa mətndaxili şəkil, mənbələr.
- **Göndərilən mətni dəyişmə** — söz, rəqəm, məna. Hüquqi uyğunsuzluq şübhəsi varsa, ayrıca bildir.
- Tarixi özbaşına bugünkü tarixlə əvəz etmə.
- Kartı `blog.html`-ə əlavə et; ana səhifə son üç məqaləni `home-latest-blogs.js` ilə tarixə görə götürür.
- Yeni məqaləni `sitemap.xml`-ə əlavə et (sayt axtarışı da ondan istifadə edir).
- Məqalə səhifəsinin sonunda `related-blogs.js` qoşulmalıdır (səhifədə `<base href="../">` varsa `related-blogs.js`, yoxdursa `../related-blogs.js`). Skript `blog.html`-dəki kartlardan `data-blog-categories` üzrə ən uyğun 3 xəbəri “Oxşar xəbərlər” bölməsində avtomatik göstərir; əlavə iş tələb etmir.
- Ətraflı xəbər qaydaları claude.ai-dakı “WEB-site xəbərlər” layihəsindədir (`claude/xeber-qaydalari.md`).
- Bloq kateqoriyaları çoxseçimlidir; ikinci klik seçimi ləğv edir; “Hamısı” düyməsi yoxdur.

## Qəbul edilmiş qərarlar (istifadəçinin seçimi — dəyişmə)
- Təklif forması: ətraflı rejim + alternativ “Mənimlə əlaqə saxlanılsın” (ad, mövzu, telefon, e-poçt).
- “Sorğunuzun xülasəsi” vergi öhdəliklərindən sonra, mobil nömrədən əvvəl; məlumat daxil olduqca yenilənir.
- Vergi mükəlləfiyyətində ilk seçim “Bilmirəm”; başqa seçimlə qarşılıqlı ləğv olunur.
- Təklif pəncərəsinin kənarına klik pəncərəni bağlamır, onun daxilini başa sürüşdürür.
- Müraciət uğurlu olanda görünən təsdiq mesajı mütləqdir.
- Xidmətlərdə hər xidmətin öz FAQ-ı (başlanğıcda bağlı); ümumi FAQ bloku çıxarılıb. Sonda “Qiymət təklifi al” və “Pulsuz konsultasiya” banneri.
- Ana səhifədə yalnız altı sahə: İstehsal; Ticarət; Xidmət; Kənd təsərrüfatı; Turizm və ictimai iaşə; Texnologiya xidmətləri.
- Əməkdaşlığın dörd mərhələsi adi kartlarla (kitab variantı ləğv edilib), faydalardan əvvəl.
- Haqqımızda: təsisçi və təhsil məlumatı yoxdur; “Müəssisənin siyasəti” qalır.
- Konsultasiya şərtləri kiçik “Şərtlərlə tanış olun” keçidi ilə açılır, başlanğıcda bağlı.
- Banner hündürlüyü ilə illüstrasiya ölçüsü ayrı-ayrı dəyişdirilir.

## Sonradan əlavə edilənlər (Claude ilə)
- **Şəkillər:** saytda yüngül `.webp` nüsxələr göstərilir (eni maks. 1600, keyfiyyət 82). Orijinal PNG/JPG saxlanılır — `og:image`/`twitter:image` (link önizləməsi) onlara baxır. Yeni şəkil əlavə edəndə də belə et.
- **WhatsApp düyməsi:** `script.js` sonunda və `style.css` sonunda; nömrə 994502280036, sağ aşağı küncdə; telefonda kalkulyator banneri açıq olanda gizlənir.
- **Statistika:** hər səhifənin `<head>` hissəsində Google tag `GTM-TZTF3S72` (Tag Manager). İçində Google Analytics `G-RT4WLX3NMS` quraşdırılıb. Yeni səhifə yaradanda bu kodu da əlavə et.
- **Müraciət statistikası:** müraciət uğurla göndəriləndə `script.js`-dəki `trackLead()` GTM-ə `generate_lead` hadisəsi göndərir (`form_name`: contact/quote, `lead_purpose`). GTM-də bu hadisə üçün GA4 teqi, GA-da isə “key event” istifadəçi tərəfindən qurulmalıdır.
- **Formaların spam qoruması:** formalarda gizli `company_site` tələ sahəsi (footer.html, kalkulyator.html), `script.js` sonunda `formToken` (`bt-form-2026`) və `formElapsed` əlavə edilir. Google Apps Script-də `checkSpam()` yoxlayır: tələ doludursa və ya 3 saniyədən tez göndərilibsə səssiz atılır; nişan yoxdursa “səhifəni yeniləyin”; e-poçt başına 10 dəqiqədə 5, saatda ümumi 60 limit. Nişanı dəyişsən, hər iki tərəfdə dəyiş.
- **Google Apps Script (formaların serveri):** istifadəçinin 3-cü Google hesabında (script.google.com/u/2) “Untitled project”, fayl `Code.gs`. Deployment ID `AKfycbyHMNj-...`. Dəyişiklikdən sonra: Deploy → Manage deployments → qələm → New version → Deploy (heç vaxt “New deployment” yox — URL dəyişər). Kodu istifadəçi özü yapışdırır; Claude-un oraya girişi yoxdur.
- **E-poçt:** `info@besthink.az` → ImprovMX (pulsuz) vasitəsilə istifadəçinin Gmail-inə yönləndirilir. DNS Smarthost.az-dadır (MX: mx1/mx2.improvmx.com, TXT SPF). DNS xidməti yenilənib, bitmə vaxtı iyul 2027 (istifadəçinin məlumatı, 22.12.2026; əvvəlki tarix 16-01-2027 idi). A sətirlərinə (GitHub Pages) toxunma.
- **Google üçün şirkət məlumatı:** `index.html`-də `application/ld+json` (AccountingService): ad, telefon, e-poçt, ünvan, iş saatları (B.e.–Cümə 09:00–18:00), Instagram. Poçt indeksi məlum deyil — əlavə edilməyib.
- **Google işarələri (06.12.2026):** `xidmetlerimiz.html`-də FAQPage (sual-cavablardan), hər bloq məqaləsində NewsArticle `application/ld+json`. Yeni məqalə və ya yeni sual-cavab əlavə edəndə bu bloku da əlavə et/yenilə.
- **Ayrı xidmət səhifələri (canlıda, 12.12.2026):** `vergi-ucotu.html`, `muhasibat-ucotu.html`, `kadr-karguzarligi.html`, `huquq-xidmetleri.html`, `meslehet-xidmetleri.html`, `diger-xidmetler.html`. Mətn və FAQ `xidmetlerimiz.html`-dən götürülüb (orada dəyişsə, burada da dəyiş). Hər birində öz başlığı, təsviri, Service + BreadcrumbList + FAQPage işarələri var. Menyuda “Xidmətlərimiz” altında açılan siyahı (`header.html`, stil `style.css` sonunda), ana səhifə kartlarında və footerdə keçidlər bu səhifələrə aparır. `xidmetlerimiz.html` ümumi səhifə kimi qalır.
- `script.js` və ya `style.css` dəyişəndə bütün səhifələrdəki `?v=` versiya yazısını yenilə, yoxsa ziyarətçilər köhnə faylı görər.

## Sürət və yoxlama qeydləri (21.12.2026)
- Ana səhifədəki 4 hərəkətli mərhələ şəkli artıq yüngül `.webp`-dir (`assets/home-workflow-0*-animated-*.webp`); köhnə `.gif` faylları saxlanılıb, qoşulmur.
- Footerin tennis şəkli (`data-src`) yalnız ana səhifədə (`body.home-v2`) yüklənir (`script.js` → `loadFooter`).
- Güzəşt bannerinin tarixi (`index.html`, `service-offer-discount`, iki yer): 31.12.2026 → istifadəçinin qərarı ilə 31.03.2027; növbəti yeniləmə vaxtı istifadəçidən soruşulmalıdır.
- Bloqda “rəqabət” kartının portreti `assets/blog-reqabet-portret.webp` — mənbə Vikipediya Commons, lisenziya CC BY 4.0, müəllif “Azərbaycan Respublikası Prezidentinin Mətbuat Xidməti” (president.az). Lisenziya müəllifin göstərilməsini tələb edir; qeyd kartda şəklin altındadır (`.blog-photo-credit`, `blog-view.css`) — silmə.
- `haqqimizda.html`-in əsas başlığı H1-dir (görünüşü H2 ilə eyni, `.section-head-title`).

## Yeni loqo (24.12.2026)
- Fayllar `assets/brand/`-dadır. Kompüter, planşet və footer: üfüqi (`bestthink-ufuqi-*`); telefonda (≤600px) menyuda şaquli (`bestthink-saquli-*`) — istifadəçinin seçimi. Ağ fonda `rengli`, tünd fonda `tund-fon`. Loqonu dartma, rəngini dəyişmə, kölgə vermə. Üfüqi versiyada nişan orijinal arxivdəkindən 15% kiçikdir (istifadəçinin seçimi, 24.12.2026) — orijinalla əvəz etmə.
- Link önizləməsi: `bestthink-paylasim.png` (1200×630). Yeni bloq məqaləsində NewsArticle `publisher.logo`: `https://besthink.az/assets/brand/bestthink-logo.png`; ehtiyat footer loqosu `bestthink-ufuqi-tund-fon.svg`.
- Saytın öz rəngləri və şrifti (Inter) dəyişmir; yalnız footerdəki böyük BEST THINK loqo rənglərindədir (`#343b42`, `#02bb63`).
- Köhnə `assets/logo*.png/webp` saxlanılıb, qoşulmur. `edv-depozit` məqaləsinin şəklində köhnə loqo şəklin içindədir.

## Ana səhifənin yeni ilk ekranı (canlıda, 23.11.2026)
- Yeni hero canlıdadır: `index.html` + `hero-v2.css` + `hero-v2.js`; ortaq menyu `header.html` (5 bənd + yaşıl “Pulsuz konsultasiya”). Menyu bəndləri istifadəçinin seçimidir — Bloq yerində qalır (Haqqımızda ilə əvəz edilməsin).
- Telefonda (≤800px) telefon maketi və yazışma YOXDUR (istifadəçinin seçimi): yuxarıda `assets/hero-qatar-mobile.webp` (adam + noutbuk kəsiyi), altında yazılar. Kompüterdə maket qalır.
- Qərarların tarixçəsi və nümunə `hero-preview` qolunda: `numune/hero-v2/QERARLAR.md`. `hero-growth.css` artıq qoşulmur.

## Açıq məsələlər (həll edilməyib)
1. ~~Kirayə və oyuncaq məqalələrində `noindex`~~ — 06.12.2026 istifadəçinin təsdiqi ilə götürüldü, məqalələr sitemap-ə əlavə edildi.
2. ~~`Bloglar/kalkulyator.html`~~ — yoxlanıldı (22.12.2026): köhnə keçidlə gələnləri `kalkulyator.html`-ə yönləndirir, noindex; saxla.
3. Dörd əməkdaşlıq GIF-inin sinxronluğu təsdiqlənməyib.
4. ~~Domenin qeydiyyat müddəti~~ — noyabr 2027-də bitir (istifadəçinin məlumatı, 22.12.2026).
5. ~~Loqo seçimi~~ — yeni loqo 24.12.2026 istifadəçi tərəfindən verildi (bax: “Yeni loqo”).
6. Xarici saytlardan götürülən ideyalar (paketlər, rəylər, rezervasiya və s.) yalnız təklifdir, təsdiq yoxdur.
