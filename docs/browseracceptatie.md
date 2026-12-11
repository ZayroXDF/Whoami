# Handmatige browseracceptatie opdracht 5

Gebruik aparte sessies per rol en uitsluitend eigen ACCEPTATIE-testrecords in WhoamiTestDb.
Frontend: http://localhost:5173. API: http://localhost:5111/api.
Start de API met ConnectionStrings__DefaultConnection naar WhoamiTestDb; controleer dit
vooraf en herstel de omgevingsvariabele na afloop. Noteer datum, browser, rol en resultaat.
Onderstaande checklist is niet automatisch afgetekend.

| URL | Anoniem | Gast | Editor en Admin, afzonderlijk testen |
|---|---|---|---|
| `/`, `/projects`, `/blog` | Leesbaar | Leesbaar | Leesbaar |
| `/projects/{id}`, `/blog/{id}` | Details | Details | Details |
| `/beheer` | Naar login | Geen toegang | Beheeroverzicht |
| `/beheer/projects`, `/beheer/blog` | Naar login | Geen toegang | Lijsten met acties |
| `/beheer/projects/nieuw`, `/beheer/blog/nieuw` | Naar login | Geen toegang | Leeg formulier |
| `/beheer/projects/{id}/bewerken`, `/beheer/blog/{id}/bewerken` | Naar login | Geen toegang | Vooringevulde waarden |
| `/bestaat-niet` | NotFound | NotFound | NotFound |

Vervang `{id}` door het ID van je eigen testrecord; alle URL's zijn relatief aan de frontendbasis.

- [ ] Registratie als Gast; zwak wachtwoord geeft fout. Geen publiek rollenbeheer.
- [ ] Login met onjuist en juist wachtwoord; terugkeer naar de aangevraagde beheerroute.
- [ ] DevTools Network: credentials, HttpOnly-authcookie, antiforgerycookie, X-CSRF-TOKEN,
      juiste rol via `/me`; CORS-preflight met exacte origin en credentials.
- [ ] Refresh van een beheerroute behoudt de sessie.
- [ ] Editor en Admin maken voor beide inhoudstypen eigen records aan: 201 en succesmelding.
- [ ] Lege/te lange tekst, ongeldige datum/URL: duidelijke veldfouten; overige invoer blijft staan.
- [ ] Backendveldfouten worden zichtbaar; 400 slaat niets op.
- [ ] Bewerken vult voor; 204 slaagt; refresh toont gewijzigde inhoud.
- [ ] Alleen titel wijzigen behoudt datum/tijd; datum wijzigen bewaart de gekozen dag.
- [ ] Dubbelklik Opslaan bij trage verbinding: één schrijfactie.
- [ ] Verwijderen annuleren en Escape behouden het record; dialoog noemt juiste titel.
- [ ] Alleen eigen testrecord definitief verwijderen: 204 en bijgewerkte lijst.
- [ ] Verwijderd ID bewerken geeft NotFound; gelijktijdig verwijderd item geeft duidelijke fout.
- [ ] Gast/anoniem: rechtstreekse POST/PUT/DELETE blijft 403/401.
- [ ] Test-authcookie verwijderen terwijl formulier open is: 401 gaat naar login zonder
      automatisch opnieuw opslaan. Bekende beperking: concept gaat verloren.
- [ ] Logout: `/me` geeft 401; terugknop herstelt geen schrijfrechten.
- [ ] API tijdelijk stoppen: foutmelding, geen vals succes of vastzittende laadstatus.
- [ ] Desktop 1280px, tablet 768px, mobiel 375px: geen overflow; ook lange titels en dialoog.
- [ ] Toetsenbord: labels, zichtbare focus, dialoogfocus, annuleren en veldfouten.
- [ ] Publieke regressie: homepage, weer, contactvalidatie, projectfilters en bloguitklappen.
- [ ] Na goedgekeurde import: vier originele projecten/drie blogs; herhalen maakt geen dubbelen.
- [ ] Alleen eigen testrecords en testaccounts opruimen; afwijkingen documenteren.

Eerder bevestigd: anonieme redirect, Gast-weigering en browserlogin met cookies/CORS.
De overige scenario's moeten nog handmatig worden afgetekend.
