# Drop by Tuva med Stripe Checkout

Produktkatalogen og bildene ligger i `dist/`. `functions/api/checkout.js` regner ut
pris og frakt på serveren og oppretter en Stripe Checkout-økt. Ta med både
`dist/`, `functions/` og `scripts/` når du laster opp til GitHub.

## Cloudflare Pages fra GitHub

Velg **Workers & Pages → Create application → Pages → Import an existing
Git repository** i Cloudflare. Velg repoet og bruk disse byggeinnstillingene.

| Felt | Verdi |
| --- | --- |
| Production branch | `main` |
| Framework preset | None |
| Build command | `node scripts/build.cjs` |
| Build output directory | `dist` |
| Root directory | Tomt |

Byggesteget henter priser og varianter fra den samme katalogen som butikken
viser. Bruk dette byggesteget ved hver publisering, også etter prisendringer.

## Oppsett før betaling kan aktiveres

Legg inn følgende for riktig miljø i **Pages-prosjekt → Settings → Variables and
Secrets** og publiser prosjektet på nytt. Bruk en Stripe-sandkasse først.
Testnøkkelen og produksjonsnøkkelen legges inn som hemmeligheter i Cloudflare.

| Navn | Verdi |
| --- | --- |
| `STRIPE_SECRET_KEY` | Stripe-sandkassens hemmelige nøkkel for test, eller nøkkelen fra aktivert Stripe-konto for ekte betalinger |
| `SHIPPING_NOK` | Avtalt fast fraktpris i hele kroner for én ordre i Norge. Skriv `0` for gratis frakt |
| `FINISHED_DISPATCH` | Forventet utsending for håndheklede varer |
| `KIT_DISPATCH` | Forventet utsending for heklepakker |

Bruk Stripe Dashboard til å konfigurere By Tuva-logo, visningsnavn,
kundekvitteringer og ansvarlige brukeres varsler for vellykkede betalinger.
I testmodus viser kassen at ingen ekte betaling trekkes. Sjekk én testordre med
flere varianter og kontroller pris, frakt, adresse og betaling i Stripe
Dashboard. Sjekk også at avbrutt betaling beholder handlekurven.

Du behandler ordre manuelt fra Stripe Dashboard. Kontroller at betalingen har
lyktes der før du sender. Koden registrerer betalingen i Stripe og sjekker
status på takkesiden. Den sender ingen ekstra bestillingsmail fra FormSubmit,
oppdaterer ikke lager automatisk og oppretter ingen fraktetikett.

## Forhåndsvisning og domene

Åpne `/kasse.html?forhandsvisning=1` for en eksempelordre med simulert betaling.
Den krever ingen Stripe-nøkkel. Eksempelpris og leveringstid i denne modusen er
uavhengige av butikkens betalingsinnstillinger.

Når prosjektet er publisert, legg til `drop.digitaleverk.no` i Cloudflare
Pages under **Custom domains**. Legg deretter inn CNAME `drop` i DNS-sonen
til `digitaleverk.no`, med prosjektets nøyaktige `pages.dev`-adresse som mål.
Kontroller den endelige butikkadressen før du deler den med kunder.

https://developers.cloudflare.com/pages/configuration/custom-domains/
