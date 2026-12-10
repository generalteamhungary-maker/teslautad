# teslautad.hu

A Teslautad.hu (Benkő Ádám Gábor e.v.) weboldala, GitHub Pages-en. A háttér (foglalás, szerződés, átadás, blog, admin) Google Apps Script, ez a repó csak a statikus oldalt tartalmazza.

## Mi változott a Netlify-hoz képest

- `_redirects` és `_headers` helyett (archív másolat: `.github/netlify-*.txt`):
  - a régi Webnode-címekre (`/hu/...` stb.) kis átirányító oldalak kerültek;
  - a `404.html` a maradék `/hu/*` címeket átirányítja, a csak Apps Scriptben létező `/l/<cikk>/` blogcikkeket betölti, az `/en/` alatti hiányzó oldalakra angol 404-et mutat;
  - a `www` → csupasz domain átirányítást a GitHub Pages végzi.
- `.nojekyll`: nélküle a `_cikk` mappát a Pages kihagyná.
- Adatkezelési tájékoztató és impresszum: tárhelyszolgáltató GitHub, Inc.
- `.github/workflows/blog-oldalak.yml`: naponta statikus oldalt készít az új blogcikkekhez (így a Google 200-as oldalt lát).
- `.github/workflows/webnode-kepek.yml`: egyszer futtatandó, a Webnode-tárhelyről töltött képeket átveszi az `img/wn/` mappába.

## Váltás napján

1. A Pages beállításban Custom domain: `teslautad.hu` (ez létrehozza a `CNAME` fájlt).
2. DNS (Webnode): `teslautad.hu` A rekordok `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; `www` CNAME `generalteamhungary-maker.github.io`. MX/SPF/DKIM marad.
3. Amint kész a tanúsítvány: Enforce HTTPS.
4. Ellenőrzés: főoldal, foglalás, szerződés, átadás, blog, admin, angol oldalak, régi `/hu/` címek.

## Új verzió feltöltése

Az új `teslautad-dist-*.zip` tartalmát a repó gyökerébe kell másolni, de a `_redirects` és `_headers` fájl nem kell, a `404.html`-be pedig vissza kell tenni az átirányító szkriptet (vagy szólj Claude-nak).
