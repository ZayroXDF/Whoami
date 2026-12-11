# Whoami – Portfolio Backend

Dit project is de backend van mijn Whoami-portfolio, ontwikkeld voor WPFW Opdracht 3 en 4 van de opleiding HBO-ICT Software Development aan De Haagse Hogeschool.

De backend is gebouwd met ASP.NET Core Minimal API en ondersteunt CRUD-bewerkingen voor projecten en blogposts. Daarnaast heb ik authenticatie en autorisatie toegevoegd met ASP.NET Core Identity. Met rollen wordt bepaald welke gebruikers gegevens mogen toevoegen, wijzigen of verwijderen.

## Actuele opleverstatus opdracht 5 (11 december 2026)

De oudere hoofdstukken hieronder beschrijven de backendontwikkeling. Deze actuele
sectie en de hoofdstukken over opdracht 5 beschrijven de huidige React-applicatie.

### Installeren en starten

Benodigd: .NET 10 SDK, SQL Server Express, Node.js/npm passend bij de engines in
frontend/package-lock.json. Gebruik PowerShell en npm.cmd. Installeer voor deployment
ASP.NET Core/.NET-runtime 10.0.16 of hoger binnen .NET 10; lokaal staat nog 10.0.13.

```powershell
dotnet restore backend/Whoami.slnx
npm.cmd --prefix frontend ci
dotnet run --project backend/Whoami.Api.csproj --launch-profile http
# In een tweede terminal:
npm.cmd --prefix frontend run dev -- --port 5173 --strictPort
```

Frontend: http://localhost:5173. API: http://localhost:5111/api. Swagger in Development:
http://localhost:5111/swagger. Gebruik consequent localhost aan beide kanten.
Database-installatie en migraties staan in hoofdstuk 3/4; controleer altijd de gekozen database.

### React-structuur, props en state

De frontend gebruikt React, Vite en React Router zonder extra UI-framework.
App plaatst Sidebar, Navbar en Footer rond de pagina's. Weather en ContactForm staan
alleen op de homepage. SkillCard, ProjectCard en BlogCard krijgen inhoud via props.
Projects bewaart lijst, filter, loading en error in state; BlogCard bewaart open/dicht.
AuthProvider deelt user, loading, error en login/logout via context.
ProtectedRoute beveiligt alle beheerpagina's. ProjectForm en BlogpostForm configureren
ContentForm via initialValues, onSave, onUnauthorized en cancelTo. Lokale state bewaart
invoer en veldfouten; een ref voorkomt dubbele verzending. ContentList en ContentEdit
delen de CRUD-flow via contentTypes. De bestaande API-modules blijven de gegevensbron.

`frontend/src/pages/beheer` bevat beheerpagina's; `components/forms` de formulieren;
`utils` validatie en originele tags; `api` HTTP-functies; `context` de gebruikerssessie.
Backendstructuur, beveiliging, validatie en alle routes staan in de volgende hoofdstukken.
Openbaar zijn `/`, `/projects`, `/projects/:id`, `/blog`, `/blog/:id`, `/login`, `/register`.
De wildcard toont NotFound. Een 404 op openbare detailpagina's geeft nog een algemene laadfout.

### Gerichte dependencycontrole

[GHSA-47j5-f64q-w7xc](https://github.com/advisories/GHSA-47j5-f64q-w7xc)
is Moderate (CVSS 6.5): resource-uitputting bij Identity-passkeys.
[GHSA-fq9x-gv3c-8fxr](https://github.com/advisories/GHSA-fq9x-gv3c-8fxr)
is High (CVSS 7.5): CPU-uitputting door Unicode-normalisatie.
Binnen .NET 10 zijn 10.0.0 t/m 10.0.15 getroffen; 10.0.16 verhelpt beide.
Whoami biedt geen passkey-endpoints; Identity-normalisatie wordt wel gebruikt.
Identity.EntityFrameworkCore en de vereiste EF Design/SqlServer-pakketten zijn naar
10.0.16 bijgewerkt. Geen major-upgrade of frontenddependencywijziging.
NuGet-audit meldt nu geen kwetsbare packages, maar de shared runtime 10.0.13 moet
afzonderlijk worden bijgewerkt en de applicatie daarna herstart. Een groene package-audit
bewijst niet dat de machine-runtime veilig is.

### Formulierbehoud bij sessieverloop: onderzocht ontwerp

Momenteel gaat conceptinvoer verloren bij de 401-loginredirect. Een passende verbetering
is herauthenticatie in een dialoog terwijl het formulier gemount blijft: conceptwaarden
blijven uitsluitend in React-geheugen. Controleer na login dezelfde gebruikers-ID;
wis het concept bij een andere gebruiker, expliciet uitloggen of annuleren.
Sla nooit automatisch opnieuw op. Geen conceptteksten, wachtwoorden of tokens in URL,
navigation state, localStorage of sessionStorage: vrije tekst kan persoonsgegevens bevatten.
Dit ontwerp is onderzocht maar nog niet gebouwd; refresh verliest bewust het concept.

### Oorspronkelijke inhoud en veilige import

`docs/original-portfolio.json` bevat de broninhoud uit js/project.js en blog.html:
FoodLink, Hotel Simulator, Smart Environment, Portfolio Website en de drie blogs,
inclusief de oorspronkelijke aanvullende placeholdertekst. De homepage-intro, Over mij
en vaardigheidsteksten zijn inhoudelijk behouden. Donkere styling, groene accenten,
sidebar en kaartstructuur blijven behouden. Contactlinks zijn nog placeholders.

De backend heeft één Categorie, geen tags-array. React hergebruikt de oorspronkelijke
tags voor deze vier titels als presentatiemetadata, inclusief het oude Java/Web-filter.
Andere projecten gebruiken hun categorie. Hernoemen verbreekt de oorspronkelijke tagkoppeling.
Projectdatum 2026-10-12 is een expliciete bronversiedatum, geen bewezen opleverdatum.
De blogs behouden 11 september 2026. Projectnummers volgen momenteel database-ID's.

Open docs/import-original-portfolio.sql in SSMS en kies eerst WhoamiTestDb.
Standaard @Apply=0 voert een preview uit binnen een transactie en doet ROLLBACK.
Het script gebruikt serializable plus UPDLOCK/HOLDLOCK en genormaliseerde titels.
Bestaande titels worden overgeslagen: nooit overschrijven of verwijderen. Bestaande
dubbele titels blijven staan. Na hernoemen kan de oorspronkelijke titel opnieuw ontstaan;
dit is bronimport, geen synchronisatie. Rollback kan gaten in identity-ID's veroorzaken.
Preview en tweemaal uitvoeren in dezelfde teruggedraaide testtransactie zijn gecontroleerd.
Na expliciet gebruikersakkoord is de import op 11 december 2026 op WhoamiDb uitgevoerd:
vier projecten (IDs 7-10) en drie blogs (IDs 5-7) toegevoegd. De drie bestaande projecten
en twee bestaande blogs zijn binnen de transactie op ongewijzigde inhoud gecontroleerd.
Een tweede uitvoering voegde nul records toe. Het opgeslagen script blijft standaard
in previewmodus (@Apply=0); toekomstige mutaties vereisen opnieuw bewuste toepassing.

### Actuele controles en handmatige acceptatie

88 backendtests en 47 frontendtests slagen. Backend Release-build, frontendlint,
frontendbuild en git diff --check slagen. Release-build: nul waarschuwingen/fouten.
NuGet-audit inclusief transitieve dependencies en npm-productieaudit melden geen
bekende kwetsbare packages. Frontendtests zijn helpers/API-mocks, geen DOM-acceptatie.
Browseracceptatie wordt door de student uitgevoerd: zie [checklist](docs/browseracceptatie.md).
Eerder waargenomen: anonieme redirect, Gast-weigering en login met cookies/CORS.

```powershell
dotnet test backend/Whoami.slnx --verbosity quiet
dotnet build backend/Whoami.slnx --configuration Release
dotnet list backend/Whoami.slnx package --vulnerable --include-transitive
npm.cmd --prefix frontend test
npm.cmd --prefix frontend run lint
npm.cmd --prefix frontend run build
npm.cmd --prefix frontend audit --omit=dev
git diff --check
```

### Git-historie en resterende beperkingen

25 commits. Vijfde React-commit d2fb041 bestaat, gedateerd 2026-12-11 19:35:19 +0100.
Alle vijf React-commits zijn op 11 december gemaakt. In de laatste drie weken
(21 november t/m 11 december) staan negen commits op vier dagen: 24/26 november en
8/11 december. ISO-week 48 en 50 hebben commits, week 49 niet. De volledige historie
begint op 3 september, maar bewijst geen drie weken gespreid werk aan opdracht 5.
Commitdatums zijn niet aangepast. Bespreek dit eerlijk met de docent.

Voorstel volgende commit: `Complete portfolio management, restore original content and document acceptance`.
De wijzigingen zijn voorbereid als werkboomdiff; nog niet gecommit of gepusht.
Resterend voor acceptatie: runtime-update en de browsercheck door de student.
Formulierherstel bij sessieverloop blijft een gedocumenteerde beperking; er wordt in
de afsluitende ronde geen nieuwe functionaliteit toegevoegd. De goedgekeurde import is uitgevoerd.
Contactformulier valideert lokaal maar verstuurt geen email. Openbare details tonen
nog generieke 404-fouten. Er is geen paginering, rollenbeheer of conflictcontrole bij
gelijktijdige edits. Opdracht 6 is niet gestart.

## 1. Gebruikte technieken

- C# en .NET 10
- ASP.NET Core Minimal API
- Entity Framework Core
- SQL Server Express
- SQL Server Management Studio (SSMS)
- Swagger UI (Swashbuckle)
- Visual Studio Code
- Git en GitHub
- ASP.NET Core Identity
- xUnit voor integratietests
- Microsoft.AspNetCore.Mvc.Testing (WebApplicationFactory)

## 2. Projectstructuur

De backend is opgedeeld in verschillende onderdelen:

| Map of bestand | Functie |
|---|---|
| Models | Bevat de entiteiten Project en Blogpost |
| DTOs | Bevat de Create-, Update- en Response-DTO's |
| Data | Bevat AppDbContext voor de databaseverbinding |
| Services | Bevat de CRUD-logica |
| Endpoints | Bevat de HTTP-routes voor projecten en blogposts |
| Migrations | Bevat de EF Core-databasemigraties |
| Program.cs | Configureert de database, services en API |
| AuthEndpoints.cs | Bevat de endpoints voor registreren en inloggen |
| Whoami.Api.Tests | Bevat de automatische integratietests |

De applicatie gebruikt een gescheiden lagenstructuur, waarbij endpoints HTTP-verzoeken verwerken, services de bewerkingen uitvoeren en Entity Framework Core de database benadert.

## 3. Database configureren

De backend gebruikt een lokale SQL Server Express-database met de naam `WhoamiDb`.

De connectionstring staat in `backend/appsettings.json`.

Voorbeeld:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=.\\SQLEXPRESS;Database=WhoamiDb;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
```

De SQL Server Express-service moet gestart zijn (controleer dit bijvoorbeeld in Windows Services of SSMS). De database wordt aangemaakt via de migraties in hoofdstuk 4. Wanneer je een andere instance gebruikt, moet je de servernaam in de connectionstring aanpassen.

## 4. Database aanmaken

De database wordt aangemaakt met Entity Framework Core Migrations.

Open een terminal in de map `backend` en voer uit:

```powershell
dotnet restore
dotnet ef database update
```

Met `dotnet ef database update` worden alle nog niet toegepaste migraties uitgevoerd, waaronder `InitialCreate` (projecten en blogposts) en `AddIdentityTables` (ASP.NET Core Identity). Je hoeft de migraties niet handmatig apart uit te voeren.

Identity gebruikt onder andere de tabellen `AspNetUsers`, `AspNetRoles` en `AspNetUserRoles`. Hierin worden gebruikers, rollen en de bijbehorende koppelingen opgeslagen.

### 4.1 Testdatabase

Voor de automatische integratietests gebruik ik een aparte database met de naam `WhoamiTestDb`. Hierdoor worden de tests niet uitgevoerd op de normale database `WhoamiDb`.

De testdatabase maakt gebruik van dezelfde Entity Framework Core-migraties als de normale database.

Om de testdatabase aan te maken, voer ik vanuit de map `backend` het volgende commando uit:

```powershell
dotnet ef database update --connection "Server=.\SQLEXPRESS;Database=WhoamiTestDb;Trusted_Connection=True;TrustServerCertificate=True;"
```

In `CustomWebApplicationFactory.cs` wordt de databaseverbinding tijdens de integratietests vervangen door een verbinding met `WhoamiTestDb`.

Bij tests die gegevens aanmaken, worden de aangemaakte testgebruikers en records achteraf weer verwijderd. Zo blijft de testdatabase zo schoon mogelijk.

## 5. Backend starten

Open een terminal in de hoofdmap van het project en voer uit:

```powershell
cd backend
dotnet run
```

De API draait lokaal op:

`http://localhost:5111`

Swagger UI is beschikbaar via:

`http://localhost:5111/swagger`

Het poortnummer kan verschillen afhankelijk van de lokale configuratie.

## 6. CRUD-endpoints

Voor Project en Blogpost zijn elk vijf endpoints beschikbaar.

| Methode | Project | Blogpost |
|---|---|---|
| GET alle | `/api/projects` | `/api/blogposts` |
| GET op ID | `/api/projects/{id}` | `/api/blogposts/{id}` |
| POST | `/api/projects` | `/api/blogposts` |
| PUT | `/api/projects/{id}` | `/api/blogposts/{id}` |
| DELETE | `/api/projects/{id}` | `/api/blogposts/{id}` |

De API gebruikt de volgende HTTP-statuscodes:

- 200 OK – gegevens succesvol opgehaald
- 201 Created – nieuw item aangemaakt
- 204 No Content – item gewijzigd of verwijderd
- 404 Not Found – item niet gevonden

## 6.1 Authenticatie en autorisatie

Voor WPFW Opdracht 4 heb ik authenticatie en autorisatie toegevoegd met ASP.NET Core Identity.

Met authenticatie controleert de applicatie wie een gebruiker is. Met autorisatie wordt bepaald welke acties deze gebruiker mag uitvoeren.

### Registreren en inloggen

De API heeft twee endpoints voor authenticatie:

| Methode | Endpoint | Functie |
|---|---|---|
| POST | `/api/auth/register` | Nieuwe gebruiker registreren |
| POST | `/api/auth/login` | Inloggen met e-mailadres en wachtwoord |

Bij registratie wordt een nieuwe gebruiker aangemaakt met de rol `Gast`. Identity zorgt voor het veilig opslaan van wachtwoordhashes. Bij een succesvolle login gebruikt de applicatie cookie-authenticatie.

### Rollen en rechten

De applicatie gebruikt drie rollen: `Gast`, `Editor` en `Admin`.

| Actie | Gast | Editor | Admin |
|---|---|---|---|
| Projecten bekijken (GET) | Ja | Ja | Ja |
| Blogposts bekijken (GET) | Ja | Ja | Ja |
| Projecten toevoegen (POST) | Nee | Ja | Ja |
| Projecten wijzigen (PUT) | Nee | Ja | Ja |
| Projecten verwijderen (DELETE) | Nee | Ja | Ja |
| Blogposts toevoegen (POST) | Nee | Ja | Ja |
| Blogposts wijzigen (PUT) | Nee | Ja | Ja |
| Blogposts verwijderen (DELETE) | Nee | Ja | Ja |

De GET-endpoints zijn openbaar en kunnen ook zonder inloggen worden gebruikt.

Voor POST-, PUT- en DELETE-verzoeken wordt de autorisatiepolicy `EditorOrAdmin` gebruikt. Deze is ingesteld in `Program.cs` en wordt toegepast met `.RequireAuthorization("EditorOrAdmin")`.

### HTTP-statuscodes bij beveiliging

- `200 OK`: registratie of login is geslaagd.
- `400 Bad Request`: bijvoorbeeld bij een dubbele registratie.
- `401 Unauthorized`: een gebruiker is niet ingelogd of de login is mislukt.
- `403 Forbidden`: een ingelogde gebruiker heeft onvoldoende rechten.

Hiermee wordt voorkomen dat onbevoegde gebruikers projecten of blogposts kunnen toevoegen, wijzigen of verwijderen.

### 6.2 Lokaal een Gast, Editor en Admin beschikbaar maken

Deze stappen zijn bedoeld voor een **lokale ontwikkelomgeving** met de database `WhoamiDb`, niet voor productie. De applicatie maakt bij het starten automatisch de rollen `Gast`, `Editor` en `Admin` aan als ze nog niet bestaan. Nieuwe registraties krijgen standaard de rol `Gast`. Er is momenteel geen publiek endpoint om rollen te wijzigen.

**Stap 1 – Start de API** met `dotnet run` vanuit `backend`. Registreer drie verschillende testaccounts via `POST /api/auth/register`, bijvoorbeeld met Swagger UI (`http://localhost:5111/swagger`, indien deze poort wordt gebruikt). Gebruik voor elk account een eigen, sterk wachtwoord. Voorbeeld van de request-body:

```json
{
  "email": "gast@localhost.test",
  "password": "KiesZelfEenSterkWachtwoord!"
}
```

Registreer op dezelfde manier `editor@localhost.test` en `admin@localhost.test`. Alle drie zijn op dat moment Gast.

**Stap 2 – Geef de twee accounts hun rol via SSMS.** Maak in SQL Server Management Studio verbinding met dezelfde SQL Server Express-instance als de API. Open een nieuw queryvenster en voer onderstaand script uit. Dit script past alleen de twee expliciet genoemde lokale testaccounts aan en kan opnieuw worden uitgevoerd zonder dubbele rolkoppelingen te maken.

```sql
USE WhoamiDb;
GO

-- Controleer of de accounts en rollen bestaan.
SELECT Email FROM dbo.AspNetUsers
WHERE Email IN ('gast@localhost.test', 'editor@localhost.test', 'admin@localhost.test');
SELECT Name FROM dbo.AspNetRoles
WHERE Name IN ('Gast', 'Editor', 'Admin');

-- Verwijder voor Editor en Admin hun oorspronkelijke Gast-rol.
DELETE ur
FROM dbo.AspNetUserRoles AS ur
INNER JOIN dbo.AspNetUsers AS u ON u.Id = ur.UserId
INNER JOIN dbo.AspNetRoles AS r ON r.Id = ur.RoleId
WHERE u.Email IN ('editor@localhost.test', 'admin@localhost.test')
  AND r.Name = 'Gast';

-- Koppel de juiste rollen aan de twee testaccounts.
INSERT INTO dbo.AspNetUserRoles (UserId, RoleId)
SELECT u.Id, r.Id
FROM dbo.AspNetUsers AS u
INNER JOIN dbo.AspNetRoles AS r
    ON (u.Email = 'editor@localhost.test' AND r.Name = 'Editor')
    OR (u.Email = 'admin@localhost.test' AND r.Name = 'Admin')
WHERE NOT EXISTS (
    SELECT 1 FROM dbo.AspNetUserRoles AS ur
    WHERE ur.UserId = u.Id AND ur.RoleId = r.Id
);

-- Controleer het resultaat.
SELECT u.Email, r.Name AS Rol
FROM dbo.AspNetUsers AS u
INNER JOIN dbo.AspNetUserRoles AS ur ON ur.UserId = u.Id
INNER JOIN dbo.AspNetRoles AS r ON r.Id = ur.RoleId
WHERE u.Email IN ('gast@localhost.test', 'editor@localhost.test', 'admin@localhost.test')
ORDER BY u.Email;
```

Verwachte rollen: `gast@localhost.test` → Gast, `editor@localhost.test` → Editor en `admin@localhost.test` → Admin.

**Stap 3 – Log opnieuw in.** Gebruik `POST /api/auth/login` met het e-mailadres en wachtwoord van het gewenste account. Gebruik een aparte browsersessie of HTTP-client per rol, zodat oude authenticatiecookies geen invloed hebben. Test daarna bijvoorbeeld `POST /api/projects` of `POST /api/blogposts`: Gast krijgt `403 Forbidden`, Editor en Admin mogen een geldige schrijfactie uitvoeren (`201 Created`). Zonder login krijg je `401 Unauthorized`.

> Let op: de SQL-methode is uitsluitend bedoeld om lokaal testaccounts klaar te zetten. In een echte applicatie hoort rolbeheer via beveiligde beheerdersfunctionaliteit of een gecontroleerde seedprocedure te verlopen.

## 7. Testen

Voor WPFW Opdracht 4 heb ik automatische integratietests toegevoegd met xUnit en `WebApplicationFactory`.

Hiermee test ik de werking van de API door echte HTTP-verzoeken naar de applicatie te sturen. De tests controleren zowel de CRUD-functionaliteit als authenticatie en autorisatie.

De tests staan in de map `backend/Whoami.Api.Tests` en zijn verdeeld over drie bestanden:

| Bestand | Aantal tests | Onderdeel |
|---|---:|---|
| `ProjectTests.cs` | 7 | CRUD en autorisatie voor projecten |
| `BlogpostTests.cs` | 7 | CRUD en autorisatie voor blogposts |
| `AuthTests.cs` | 4 | Registreren en inloggen |
| **Totaal** | **18** | |

### 7.1 Testmatrix

| Test | Verwachte statuscode |
|---|---|
| Alle projecten ophalen | 200 OK |
| Niet-bestaand project ophalen | 404 Not Found |
| Project aanmaken zonder login | 401 Unauthorized |
| Project aanmaken als Gast | 403 Forbidden |
| Project aanmaken als Editor | 201 Created |
| Project wijzigen als Editor | 204 No Content |
| Project verwijderen als Editor | 204 No Content |
| Alle blogposts ophalen | 200 OK |
| Niet-bestaande blogpost ophalen | 404 Not Found |
| Blogpost aanmaken zonder login | 401 Unauthorized |
| Blogpost aanmaken als Gast | 403 Forbidden |
| Blogpost aanmaken als Editor | 201 Created |
| Blogpost wijzigen als Editor | 204 No Content |
| Blogpost verwijderen als Editor | 204 No Content |
| Nieuwe gebruiker registreren | 200 OK |
| Inloggen met correct wachtwoord | 200 OK |
| Inloggen met verkeerd wachtwoord | 401 Unauthorized |
| Registreren met bestaand e-mailadres | 400 Bad Request |

### 7.2 Tests uitvoeren

Zorg dat SQL Server Express draait en dat de testdatabase uit hoofdstuk 4.1 is aangemaakt. Open vervolgens een terminal in de map `backend` en voer uit:

```powershell
dotnet test Whoami.slnx --verbosity normal
```

De tests gebruiken een aparte SQL Server Express-database met de naam `WhoamiTestDb`. Deze moet vooraf zijn aangemaakt en voorzien zijn van de EF Core-migraties.

### 7.3 Testresultaten

Na het uitvoeren van de tests kreeg ik het volgende resultaat:

```text
Test summary: total: 18, failed: 0, succeeded: 18, skipped: 0
Build succeeded
```

Alle 18 integratietests zijn geslaagd.

De tests controleren niet alleen de HTTP-statuscodes, maar bij verschillende CRUD-tests ook of gegevens daadwerkelijk zijn aangemaakt, gewijzigd of verwijderd.

Testgebruikers en aangemaakte records worden waar mogelijk na afloop verwijderd, zodat de testdatabase schoon blijft.

### 7.4 Handmatig testen

Naast de automatische tests heb ik de CRUD-endpoints handmatig getest met Swagger UI.

Ook heb ik met SQL Server Management Studio gecontroleerd of de gegevens correct in de database worden opgeslagen.

## 8. Repository

GitHub: https://github.com/ZayroXDF/Whoami

## 9. Opdracht 5 - beveiliging, validatie en frontend-API

De gecombineerde ronde 1 en 2 is gecontroleerd op 11 december 2026. De eerdere
18 tests en hun assertions zijn behouden. De actuele suite bevat 88 geslaagde
xUnit-testgevallen, inclusief aanvullende CSRF-, sessie-, rollen- en validatietests.
De resultaten in hoofdstuk 7 beschrijven de eerdere basis van 18 tests.

### Backendvalidatie

`Program.cs` registreert `AddValidation()`. .NET 10 valideert daarmee de invoer-DTO's
voordat de endpointcode gegevens opslaat. Zie ook de
[Microsoft-documentatie over validatie](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/validation?view=aspnetcore-10.0).
Create- en Update-DTO's gebruiken dezelfde regels; Response-DTO's blijven ongewijzigd.

| Veld | Regels |
|---|---|
| Titel | Verplicht, maximaal 200 tekens |
| Projectbeschrijving | Verplicht, maximaal 10000 tekens |
| Categorie | Verplicht, maximaal 100 tekens; vrije tekst |
| Bloginhoud | Verplicht, maximaal 50000 tekens |
| GitHubUrl | Leeg of weggelaten toegestaan; maximaal 2048 tekens; anders HTTPS naar github.com, zonder gebruikersinformatie of afwijkende poort; expliciet null wordt geweigerd |
| Datum / Publicatiedatum | Geldige datum, niet DateTime.MinValue; geen beperking op toekomstige datums |
| Email | Verplicht, geldig formaat, maximaal 256 tekens |
| Password | Verplicht; Identity bewaakt bij registratie de bestaande wachtwoordregels |

Alleen witruimte geldt niet als geldige verplichte tekst. Ongeldige DTO-invoer geeft
400 met een `errors`-object. Ongeldige JSON of niet-converteerbare datums kunnen een
400 zonder veldfouten geven. Identity behoudt zijn eigen foutlijst bij bijvoorbeeld
zwakke wachtwoorden of dubbele registratie. Er zijn geen databasemigraties uitgevoerd.
De grenzen gelden voor nieuwe schrijfacties; bestaande records worden niet aangepast.

### CSRF en testdatabase

`CsrfTestHelper` haalt een token op via dezelfde client die cookies bewaart.
Na succesvolle login wordt een nieuw token opgehaald voor de ingelogde identiteit.
Negatieve tests controleren ook ontbrekende, ongeldige en voor-login-tokens.
De middlewarevolgorde blijft behouden: autorisatie kan een verzoek al met 401/403
weigeren voordat CSRF wordt gecontroleerd.

`CustomWebApplicationFactory` vervangt zowel de configuratie als de EF-configuratie
en controleert voor databasegebruik dat de database `WhoamiTestDb` heet. Aanvullende
tests controleren ook de daadwerkelijke databaseverbinding. Cleanup verwijdert
uitsluitend de eigen testgebruikers en de vastgelegde ID's van eigen testrecords.

### Centrale frontend-API

`frontend/src/api/secureApi.js` verzorgt cookies, verse CSRF-tokens en foutafhandeling.
De bestaande authenticatiefuncties en GET-functies blijven beschikbaar.
`projectsApi.js` exporteert daarnaast `createProject`, `updateProject`, `deleteProject`;
`blogpostsApi.js` exporteert `createBlogpost`, `updateBlogpost`, `deleteBlogpost`.
Endpointnamen en DTO-velden zijn behouden.

- 200/201: de ontvangen JSON teruggeven.
- 204: `null` teruggeven zonder JSON te verwachten.
- 400/401/403/404: `ApiError` met `status`, `message` en eventuele `errors`.
- Netwerkproblemen: `ApiError` met status 0.
- CSRF-fouten: melding behouden, zonder een schrijfactie automatisch te herhalen.

Het bestaande API-adres staat nu centraal: `http://localhost:5111/api`.
`csrfApi.js` behoudt de bestaande export `getCsrfToken`.
Veldfouten worden nog niet in beheerformulieren getoond: de visuele beheeromgeving
valt buiten deze ronde. Er zijn geen styling- of routeringswijzigingen aangebracht.

### Controles uitvoeren

Vanuit de repositoryhoofdmap:

```powershell
dotnet test backend/Whoami.slnx --verbosity quiet
dotnet build backend/Whoami.slnx --configuration Release
Push-Location frontend
npm.cmd test
npm.cmd run lint
npm.cmd run build
Pop-Location
git diff --check
git status --short
```

De 24 frontend-API-tests gebruiken de ingebouwde Node-testrunner en gemockte fetch.
Ze controleren verzoeken en responseafhandeling; browsergedrag van cookies/CORS
moet bij de latere beheeromgeving nog handmatig worden gecontroleerd.


## 10. Opdracht 5 - beheeromgeving (ronde 3)

De routes `/beheer`, `/beheer/projects`, `/beheer/projects/nieuw`,
`/beheer/projects/:id/bewerken`, `/beheer/blog`, `/beheer/blog/nieuw` en
`/beheer/blog/:id/bewerken` delen een ProtectedRoute voor Editor en Admin.
ProjectForm en BlogpostForm hergebruiken ContentForm voor validatie, veldfouten,
voorinvullen en dubbele-verzendingsbeveiliging. Verwijderen vraagt een bevestiging
met de titel. Bij een 401 wordt de lokale sessie gewist en volgt een loginredirect;
een schrijfactie wordt nooit automatisch herhaald. Niet-opgeslagen invoer gaat
bij deze redirect verloren. Een ongewijzigde datum behoudt de oorspronkelijke tijd.
De bestaande API-modules en portfolio-layout zijn hergebruikt, zonder nieuw framework.

Controle op 11 december 2026:
- 88 backendtestgevallen geslaagd; Release-build zonder waarschuwingen of fouten.
- 47 frontendtests geslaagd (24 bestaande API-tests en 23 validatie/helpertests).
- Frontendlint, frontendbuild en git diff --check geslaagd.
- Browser: anonieme beheerroute gaat naar login; Gast kan inloggen maar krijgt
  geen beheertoegang. Login over localhost:5173 naar localhost:5111 werkt met cookies/CORS.
- Browsercontrole van Editor/Admin-CRUD, sessieverloop en alle schermbreedtes is
  nog niet afgerond: de browserconnector was niet beschikbaar en het native
  incognitotestvenster verdween tijdens de controle.
- Tijdelijke browseraccounts zijn uitsluitend in WhoamiTestDb aangemaakt en opgeruimd.
- Een tijdelijke provisioning-tool meldde NuGet-advisories voor de bestaande
  Identity 10.0.14-afhankelijkheden (GHSA-47j5-f64q-w7xc en GHSA-fq9x-gv3c-8fxr).
  Deze meldingen vereisen een aparte dependencycontrole; er zijn geen packages gewijzigd.

De nieuwe tests controleren helpers en API-aanroepen, niet de volledige DOM-interactie.
Handmatig nog te controleren: Editor en Admin maken voor beide inhoudstypen een
herkenbaar testitem aan, wijzigen dit, annuleren eenmaal verwijderen en bevestigen
vervolgens verwijderen. Controleer daarnaast een verlopen sessie, serverveldfouten,
een onbekende route en de mobiele indeling. Gebruik hiervoor uitsluitend testdata.
