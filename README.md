# Trzeźwy Start - Landing Page

Nowoczesna strona zapisu na newsletter MyWay.

## Deploy na Vercel

1. Połącz repo z Vercel
2. Dodaj zmienną środowiskową: `GETRESPONSE_API_KEY` = `5fv5joz4pbhls7gdfoxgy6mqs1zgq2rc`
3. Ustaw DNS domeny `myway-newsletter.pl` na Vercel

## Struktura plików

```
trzezwy-start-landing/
├── index.html          ← główna strona zapisu
├── dziekujemy.html     ← strona po zapisie z PDF do pobrania
├── Trzezwy-Start.pdf   ← poradnik do pobrania
├── api/
│   └── subscribe.js    ← Vercel serverless function (GetResponse API)
├── vercel.json         ← konfiguracja Vercel
└── README.md
```

## Integracja GetResponse

- Lista: `MYWAY-NEWSLETTER` (campaignId: LxdSG)
- Autoresponder: "Po zapisie na newsletter" - WŁĄCZONY
- Formularz wysyła dane przez `/api/subscribe` → GetResponse API

## Co zawiera strona

- Hero section z formularzem zapisu
- Sekcja benefitów newslettera
- Social proof (statystyki + opinie)
- CTA z drugim formularzem
- Strona dziękujemy z PDF do pobrania
- Responsywny design (mobile-first)
- Animacje i nowoczesne efekty

## Styl

- Kolory: niebieski MyWay (#0066CC, #00A3FF)
- Font: Inter
- Ton: empatyczny, spokojny, z nadzieją
