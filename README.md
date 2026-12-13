# Whoami – Full-stack Portfolio

**Ontwikkelaar:** Zayro Delgado Fortes
**Opleiding:** HBO-ICT – Software Development
**Onderwijsinstelling:** De Haagse Hogeschool
**Vak:** Web Programming Frameworks (WPFW)
**Versie:** 1.1
**Laatste actualisatie:** 13 december 2026

## 1. Projectbeschrijving

Whoami is mijn persoonlijke full-stack portfolioapplicatie, ontwikkeld tijdens het vak Web Programming Frameworks (WPFW).

Het portfolio biedt bezoekers informatie over mijn achtergrond, vaardigheden, projecten en blogposts. Daarnaast bevat de applicatie een beveiligde beheeromgeving waarin bevoegde gebruikers projecten en blogposts kunnen toevoegen, wijzigen en verwijderen.

De applicatie bestaat uit een React-frontend, een ASP.NET Core Minimal API-backend en een SQL Server-database.

Voor opdracht 6 is de applicatie gecontaineriseerd met Docker en gepubliceerd naar Microsoft Azure. Met GitHub Actions worden wijzigingen automatisch getest, gebouwd en gepubliceerd via een CI/CD-pipeline.

### Projectlinks

- [Live portfolio](https://whoami-frontend.mangoforest-80ee07f1.belgiumcentral.azurecontainerapps.io)
- [GitHub-repository](https://github.com/ZayroXDF/Whoami)
- [GitHub Actions](https://github.com/ZayroXDF/Whoami/actions)
- [Oorspronkelijk portfolio](https://zayroxdf.github.io/Whoami/)

## 2. Functionaliteiten

### Openbare functionaliteiten

- Homepage met persoonlijke informatie en vaardigheden.
- Projectenoverzicht met gegevens uit de database.
- Dynamische projectdetailpagina's.
- Blogoverzicht met gegevens uit de database.
- Dynamische blogdetailpagina's.
- Actuele weersinformatie via Open-Meteo voor Den Haag.
- Contactformulier met lokale invoervalidatie.
- Registreren, inloggen en uitloggen.
- Navigatie via React Router.

### Beheerfunctionaliteiten

- Projecten toevoegen, bekijken, wijzigen en verwijderen.
- Blogposts toevoegen, bekijken, wijzigen en verwijderen.
- Beveiligde beheerpagina's.
- Herbruikbare formulieren.
- Frontend- en backendvalidatie.
- Weergave van veldspecifieke foutmeldingen.
- Bevestiging voordat gegevens worden verwijderd.
- Afhandeling van verlopen gebruikerssessies.
- Bescherming tegen dubbele formulierverzending.

## 3. Gebruikte technieken

| Onderdeel | Technologie |
|---|---|
| Frontend | React, JavaScript, HTML en CSS |
| Routering | React Router |
| Frontend build | Vite |
| Package management | Node.js 24 en npm |
| Codekwaliteit | ESLint |
| Backend | C# en .NET 10 |
| API | ASP.NET Core Minimal API |
| ORM | Entity Framework Core |
| Lokale database | SQL Server Express |
| Cloud database | Azure SQL Database |
| Databasebeheer | SQL Server Management Studio |
| Authenticatie | ASP.NET Core Identity |
| API-documentatie | Swagger UI |
| Backendtests | xUnit en WebApplicationFactory |
| Frontendtests | Node.js Test Runner |
| Containerisatie | Docker en Docker Compose |
| Webserver | Nginx |
| Cloudplatform | Microsoft Azure |
| Container Registry | Azure Container Registry |
| Hosting | Azure Container Apps |
| CI/CD | GitHub Actions |
| Cloudauthenticatie | OpenID Connect en Managed Identity |
| Versiebeheer | Git en GitHub |

## 4. Ontwikkeling per opdracht

| Opdracht | Ontwikkeling |
|---|---|
| Opdracht 1 | Opzetten van het oorspronkelijke portfolio met HTML en CSS |
| Opdracht 2 | Verdere ontwikkeling van de frontend en JavaScript-functionaliteiten |
| Opdracht 3 | Ontwikkeling van de ASP.NET Core-backend, database en CRUD-endpoints |
| Opdracht 4 | Authenticatie, rolgebaseerde autorisatie en integratietests |
| Opdracht 5 | Migratie naar React, API-integratie, beheeromgeving, validatie en beveiliging |
| Opdracht 6 | Docker, Azure, geautomatiseerde CI/CD en online publicatie |

De oorspronkelijke portfoliofunctionaliteiten zijn waar mogelijk behouden en geïntegreerd in de huidige React-applicatie.

## 5. Architectuur

De applicatie bestaat uit drie hoofdonderdelen:

1. **Presentatielaag:** React-frontend voor gebruikersinteractie.
2. **Applicatielaag:** ASP.NET Core Minimal API voor bedrijfslogica, validatie, authenticatie en autorisatie.
3. **Datalaag:** Entity Framework Core en SQL Server voor permanente gegevensopslag.

### Productiearchitectuur

```mermaid
flowchart TD
    User[Gebruiker] -->|HTTPS| Frontend

    subgraph Azure[Microsoft Azure]
        subgraph ACA[Azure Container Apps]
            Frontend[React en Nginx]
            Backend[ASP.NET Core Minimal API]
            Frontend -->|Interne API-verzoeken| Backend
        end

        Backend -->|Entity Framework Core| Database[(Azure SQL Database)]

        Registry[Azure Container Registry]
        Registry -->|Frontend image| Frontend
        Registry -->|Backend image| Backend
    end

    Developer[Ontwikkelaar] --> GitHub[GitHub Repository]
    GitHub --> Actions[GitHub Actions CI/CD]
    Actions -->|OIDC en image push| Registry
    Actions -->|Automatische deployment| ACA
```

De frontend communiceert via HTTP-verzoeken met de backend. In productie verwerkt Nginx de frontendbestanden en stuurt verzoeken naar `/api` door naar de interne backend.

De backend communiceert met Azure SQL Database via Entity Framework Core.

De database is onafhankelijk van de frontend- en backendcontainers. Hierdoor blijven gegevens behouden wanneer containers worden vervangen.

### Architectuurkeuzes

**Scheiding van frontend en backend**

De frontend en backend zijn afzonderlijke applicaties. Hierdoor kunnen beide onderdelen onafhankelijk worden ontwikkeld, getest en gebouwd.

**Reverse proxy met Nginx**

Nginx serveert de gebouwde React-applicatie en stuurt API-verzoeken door naar de backend. Hierdoor gebruiken frontend en API in productie hetzelfde publieke domein.

**Managed database**

Azure SQL Database is gekozen om permanente gegevensopslag te realiseren zonder zelf een databasecontainer in productie te hoeven beheren.

**Docker-containerisatie**

Docker zorgt voor een reproduceerbare applicatieomgeving en beperkt verschillen tussen de lokale ontwikkelomgeving en productie.

## 6. Projectstructuur
```text
Whoami/
├── .github/
│   └── workflows/
│       ├── ci-cd.yml
│       └── jekyll-docker.yml
├── backend/
│   ├── Data/
│   ├── DTOs/
│   ├── Endpoints/
│   ├── Migrations/
│   ├── Models/
│   ├── Properties/
│   ├── Services/
│   ├── Validation/
│   ├── Whoami.Api.Tests/
│   ├── appsettings.json
│   ├── appsettings.Development.json
│   ├── Dockerfile
│   ├── Program.cs
│   ├── Whoami.Api.csproj
│   └── Whoami.slnx
├── frontend/
│   ├── nginx/
│   │   └── default.conf.template
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   │   └── forms/
│   │   ├── context/
│   │   ├── pages/
│   │   │   └── beheer/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── tests/
│   ├── Dockerfile
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── docs/
│   ├── browseracceptatie.md
│   ├── import-original-portfolio.sql
│   ├── original-portfolio.json
│   └── testresultaten.txt
├── .dockerignore
├── .env.example
├── .gitignore
├── compose.yaml
└── README.md
```

Dit overzicht bevat de belangrijkste onderdelen van de repository.

### Backendstructuur

| Onderdeel | Verantwoordelijkheid |
|---|---|
| Models | Database-entiteiten |
| DTOs | Invoer- en uitvoerobjecten |
| Data | Databasecontext en databaseconfiguratie |
| Services | CRUD-logica en gegevensverwerking |
| Endpoints | HTTP-endpoints |
| Migrations | Versiebeheer van de databasestructuur |
| Program.cs | Applicatieconfiguratie en middleware |
| Whoami.Api.Tests | Automatische integratietests |
| Validation | Aanvullende validatie voor GitHub-URL's en datums |
| Properties | Configuratie voor het lokaal starten van de backend |

### Frontendstructuur

| Onderdeel | Verantwoordelijkheid |
|---|---|
| api | Communicatie met de backend |
| components | Herbruikbare React-componenten |
| context | Gedeelde authenticatiestatus |
| pages | Openbare pagina's en beheerpagina's |
| utils | Validatie en hulpfuncties |
| tests | Automatische frontendtests |
| App.jsx | Layout en routering |
| components/forms | Herbruikbare formulieren voor projecten en blogposts |
| pages/beheer | Beveiligde beheeromgeving en CRUD-pagina's |
| assets | Afbeeldingen en andere visuele bestanden |
| nginx | Webserverconfiguratie en API-reverse-proxy |

## 7. Lokaal installeren zonder Docker

### 7.1 Vereisten

- Git.
- .NET 10 SDK.
- Een actuele beveiligingsversie van de .NET 10-runtime.
- Node.js 24 en npm.
- SQL Server Express.
- SQL Server Management Studio.
- Visual Studio Code of een andere geschikte IDE.

### 7.2 Repository downloaden

```powershell
git clone https://github.com/ZayroXDF/Whoami.git
cd Whoami
```

### 7.3 Backend installeren

Voer vanuit de hoofdmap van de repository uit:

```powershell
dotnet restore backend/Whoami.slnx
```

Controleer of de lokale SQL Server-instance actief is.

De oorspronkelijke ontwikkelomgeving gebruikt SQL Server Express met de instance `SQLEXPRESS` en database `WhoamiDb`.

Configureer indien nodig de connection string via .NET User Secrets of een omgevingsvariabele. Sla geen wachtwoorden op in bestanden die naar GitHub worden gepusht.

Voorbeeld van een lokale connection string met Windows-authenticatie:

```text
Server=localhost\SQLEXPRESS;Database=WhoamiDb;Trusted_Connection=True;TrustServerCertificate=True;
```

### 7.4 Entity Framework Core

Installeer indien nodig de EF Core CLI:

```powershell
dotnet tool install --global dotnet-ef --version 10.0.16
```

Wanneer deze al geïnstalleerd is, controleer de versie met:

```powershell
dotnet ef --version
```

Voer de bestaande migraties uit:

```powershell
dotnet ef database update --project backend/Whoami.Api.csproj --startup-project backend/Whoami.Api.csproj
```

Controleer vóór het uitvoeren altijd of de connection string naar de juiste database verwijst.

### 7.5 Backend starten

```powershell
dotnet run --project backend/Whoami.Api.csproj --launch-profile http
```

De lokale API is bereikbaar via:

- API: http://localhost:5111/api
- Swagger: http://localhost:5111/swagger

Swagger is beschikbaar in de Development-omgeving.

### 7.6 Frontend installeren

Open een tweede terminal vanuit de hoofdmap:

```powershell
npm.cmd --prefix frontend ci
```

Maak indien nodig het bestand `frontend/.env.local` aan met:

```dotenv
VITE_API_URL=http://localhost:5111/api
```

Start de frontend:

```powershell
npm.cmd --prefix frontend run dev -- --port 5173 --strictPort
```

De frontend is bereikbaar via:

http://localhost:5173

Gebruik consequent `localhost` voor de frontend en backend, zodat de lokale cookie- en CORS-configuratie correct kan functioneren.

## 8. Database

### 8.1 Database-entiteiten

De belangrijkste database-entiteiten zijn:

**Project**

- Id
- Titel
- Beschrijving
- Categorie
- GitHubUrl
- Datum

**Blogpost**

- Id
- Titel
- Inhoud
- Publicatiedatum

ASP.NET Core Identity voegt daarnaast tabellen toe voor gebruikers, rollen en authenticatiegegevens.

### 8.2 Databaseomgevingen

| Database | Doel |
|---|---|
| WhoamiDb | Lokale ontwikkeling |
| WhoamiTestDb | Geautomatiseerde integratietests |
| WhoamiDockerDb | Lokale Docker-omgeving |
| WhoamiAzureDb | Online productieomgeving |

De testdatabase is gescheiden van de ontwikkel- en productiedatabase.

De integratietests controleren expliciet of de geselecteerde database `WhoamiTestDb` is. Hierdoor wordt het risico beperkt dat testgegevens in de verkeerde database worden gewijzigd.

### 8.3 Oorspronkelijke portfoliogegevens

De oorspronkelijke projecten en blogposts zijn tijdens opdracht 5 teruggebracht in de lokale database.

Op 11 december 2026 zijn vier projecten en drie blogposts toegevoegd aan `WhoamiDb`.

De import is ontworpen om bestaande records niet te overschrijven of te verwijderen. Een tweede uitvoering van de import voegde geen nieuwe records toe.

Het importscript staat standaard in previewmodus. Het uitvoeren van daadwerkelijke wijzigingen vereist een bewuste keuze.

De Azure-productiedatabase bevat afzonderlijke gegevens die gebruikt zijn voor de online functionaliteits- en persistentietests.

## 9. REST API

De backend gebruikt REST-endpoints voor projecten, blogposts en authenticatie.

### 9.1 Projecten

| Methode | Endpoint | Toegang |
|---|---|---|
| GET | `/api/projects` | Openbaar |
| GET | `/api/projects/{id}` | Openbaar |
| POST | `/api/projects` | Editor en Admin |
| PUT | `/api/projects/{id}` | Editor en Admin |
| DELETE | `/api/projects/{id}` | Editor en Admin |

### 9.2 Blogposts

| Methode | Endpoint | Toegang |
|---|---|---|
| GET | `/api/blogposts` | Openbaar |
| GET | `/api/blogposts/{id}` | Openbaar |
| POST | `/api/blogposts` | Editor en Admin |
| PUT | `/api/blogposts/{id}` | Editor en Admin |
| DELETE | `/api/blogposts/{id}` | Editor en Admin |

### 9.3 Authenticatie

| Methode | Endpoint | Functie |
|---|---|---|
| POST | `/api/auth/register` | Nieuwe gebruiker registreren |
| POST | `/api/auth/login` | Inloggen |
| POST | `/api/auth/logout` | Uitloggen |
| GET | `/api/auth/me` | Huidige gebruiker en rollen ophalen |
| GET | `/api/auth/csrf` | CSRF-token ophalen |

Schrijfverzoeken vereisen een geldig CSRF-token.

### 9.4 HTTP-statuscodes

| Statuscode | Betekenis |
|---|---|
| 200 OK | Verzoek succesvol uitgevoerd |
| 201 Created | Nieuw record aangemaakt |
| 204 No Content | Bewerking succesvol zonder responsebody |
| 400 Bad Request | Ongeldige invoer of CSRF-validatie mislukt |
| 401 Unauthorized | Gebruiker is niet geauthenticeerd |
| 403 Forbidden | Gebruiker heeft onvoldoende rechten |
| 404 Not Found | Gevraagd record bestaat niet |
| 500 Internal Server Error | Onverwachte serverfout |

## 10. React-frontend

### 10.1 Componenten

De frontend is opgebouwd uit herbruikbare React-componenten, waaronder:

- Sidebar
- Navbar
- Footer
- SkillCard
- ProjectCard
- BlogCard
- Weather
- ContactForm
- ProtectedRoute
- ContentForm
- ProjectForm
- BlogpostForm

Componenten ontvangen gegevens via props en gebruiken state voor dynamische gebruikersinteractie.

### 10.2 State en context

React-state wordt onder andere gebruikt voor:

- Formulierinvoer.
- Project- en bloggegevens.
- Filters.
- Loading-status.
- Foutmeldingen.
- Validatiefouten.

De authenticatiestatus wordt centraal beheerd via AuthProvider en React Context.

Hierdoor kunnen verschillende componenten gebruikmaken van dezelfde gebruikerssessie en rollen.

### 10.3 Openbare routes

| Route | Pagina |
|---|---|
| `/` | Homepage |
| `/projects` | Projectenoverzicht |
| `/projects/:id` | Projectdetail |
| `/blog` | Blogoverzicht |
| `/blog/:id` | Blogdetail |
| `/login` | Inloggen |
| `/register` | Registreren |

Onbekende routes worden afgehandeld door een NotFound-pagina.

### 10.4 Beveiligde routes

| Route | Pagina |
|---|---|
| `/beheer` | Beheeroverzicht |
| `/beheer/projects` | Projectbeheer |
| `/beheer/projects/nieuw` | Project toevoegen |
| `/beheer/projects/:id/bewerken` | Project wijzigen |
| `/beheer/blog` | Blogbeheer |
| `/beheer/blog/nieuw` | Blogpost toevoegen |
| `/beheer/blog/:id/bewerken` | Blogpost wijzigen |

De beheerpagina's worden beschermd met ProtectedRoute. Alleen gebruikers met de rol Editor of Admin krijgen toegang.

De backend controleert de autorisatie onafhankelijk van de frontend.

### 10.5 API-integratie

De frontend communiceert met de backend via centrale API-modules.

De standaard API-basis is `/api`. Hierdoor kan dezelfde frontendbuild binnen Docker en Azure worden gebruikt.

Tijdens lokale ontwikkeling kan het API-adres worden overschreven met `VITE_API_URL`.

De API-laag verzorgt:

- HTTP-verzoeken.
- Het meesturen van cookies.
- Het ophalen van CSRF-tokens.
- Afhandeling van HTTP-statuscodes.
- Verwerking van validatiefouten.
- Afhandeling van netwerkproblemen.

## 11. Authenticatie en beveiliging

### 11.1 ASP.NET Core Identity

ASP.NET Core Identity wordt gebruikt voor:

- Gebruikersregistratie.
- Wachtwoordhashing.
- Authenticatie.
- Gebruikersrollen.
- Authenticatiecookies.

Nieuwe gebruikers krijgen automatisch de rol Gast.

### 11.2 Rollen en rechten

| Functionaliteit | Anoniem | Gast | Editor | Admin |
|---|---|---|---|---|
| Projecten bekijken | Ja | Ja | Ja | Ja |
| Blogposts bekijken | Ja | Ja | Ja | Ja |
| Beheeromgeving openen | Nee | Nee | Ja | Ja |
| Project toevoegen | Nee | Nee | Ja | Ja |
| Project wijzigen | Nee | Nee | Ja | Ja |
| Project verwijderen | Nee | Nee | Ja | Ja |
| Blogpost toevoegen | Nee | Nee | Ja | Ja |
| Blogpost wijzigen | Nee | Nee | Ja | Ja |
| Blogpost verwijderen | Nee | Nee | Ja | Ja |

Editor en Admin hebben binnen de huidige contentbeheerfunctionaliteiten dezelfde schrijfrechten.

Een afzonderlijke gebruikersinterface voor rollenbeheer is nog niet geïmplementeerd.

### 11.3 Testaccounts en rollen toekennen

Voor het testen kunnen gebruikers via de registratiepagina worden aangemaakt.

Nieuwe accounts krijgen standaard de rol Gast.

In een gecontroleerde ontwikkel- of testomgeving kan een bevoegde databasebeheerder via de Identity-tabellen `AspNetUsers`, `AspNetRoles` en `AspNetUserRoles` een gebruiker aan de gewenste testrol koppelen.

Gebruik hiervoor uitsluitend eigen testaccounts en controleer vooraf de geselecteerde database.

Wachtwoorden en actieve accountgegevens worden niet opgenomen in deze README.

### 11.4 Cookies

De applicatie gebruikt cookies voor authenticatie en antiforgery.

In productie worden de volgende eigenschappen gebruikt:

| Eigenschap | Instelling |
|---|---|
| HttpOnly | True |
| Secure | True |
| SameSite | Strict |

HttpOnly voorkomt dat JavaScript de cookies rechtstreeks kan uitlezen.

Secure zorgt ervoor dat de cookies uitsluitend via HTTPS worden verstuurd.

SameSite Strict beperkt het meesturen van cookies bij verzoeken vanuit andere websites.

### 11.5 CSRF-beveiliging

De backend controleert CSRF-tokens bij wijzigende HTTP-verzoeken.

De frontend haalt vóór een schrijfverzoek een token op via:

```text
GET /api/auth/csrf
```

Het token wordt vervolgens meegestuurd in de header:

```text
X-CSRF-TOKEN
```

Een nieuw token wordt opgehaald bij iedere schrijfactie. Hierdoor wordt ook rekening gehouden met veranderingen in de gebruikerssessie.

Een ongeldig of ontbrekend token kan leiden tot HTTP 400 Bad Request.

### 11.6 CORS

Tijdens lokale ontwikkeling staat de backend verzoeken toe vanaf:

```text
http://localhost:5173
```

De CORS-configuratie ondersteunt het meesturen van authenticatiecookies.

Binnen Docker en Azure worden API-verzoeken via de Nginx-reverse-proxy verwerkt, waardoor de browser hetzelfde publieke domein gebruikt voor frontend en API.

### 11.7 Invoervalidatie

De backend valideert invoer via DTO's en ASP.NET Core-validatie.

| Veld | Validatieregel |
|---|---|
| Titel | Verplicht, maximaal 200 tekens |
| Projectbeschrijving | Verplicht, maximaal 10.000 tekens |
| Categorie | Verplicht, maximaal 100 tekens |
| Bloginhoud | Verplicht, maximaal 50.000 tekens |
| GitHubUrl | Optioneel, maximaal 2.048 tekens en uitsluitend geldige HTTPS-links naar github.com |
| Datum | Geldige datum |
| E-mailadres | Verplicht, geldig formaat, maximaal 256 tekens |
| Wachtwoord | Volgens de Identity-wachtwoordregels |

De frontend bevat aanvullende validatie voor gebruiksvriendelijkheid.

Backendvalidatie blijft noodzakelijk omdat frontendvalidatie kan worden omzeild.

### 11.8 Secrets en configuratie

Gevoelige gegevens worden buiten de broncode opgeslagen.

Voorbeelden zijn:

- Databasewachtwoorden.
- Connection strings met inloggegevens.
- GitHub Actions-secrets.
- Azure Container Apps-secrets.

Het `.env`-bestand wordt uitgesloten van Git.

Het bestand `.env.example` bevat uitsluitend voorbeeldconfiguratie zonder echte wachtwoorden.

## 12. Geautomatiseerde tests

### 12.1 Backendtests

De backendtests zijn ontwikkeld met xUnit en WebApplicationFactory.

De tests controleren onder andere:

- Projecten-CRUD.
- Blogposts-CRUD.
- Registratie en login.
- Uitloggen.
- Gebruikersrollen.
- Autorisatie.
- CSRF-beveiliging.
- Invoervalidatie.
- HTTP-statuscodes.
- Gegevensopslag.

De tests maken gebruik van de afzonderlijke database `WhoamiTestDb`.

Configureer deze testdatabase en voer de benodigde migraties uit voordat de integratietests lokaal worden gestart.

Backendtests uitvoeren:

```powershell
dotnet test backend/Whoami.Api.Tests/Whoami.Api.Tests.csproj --configuration Release
```

### 12.2 Frontendtests

De frontendtests maken gebruik van de ingebouwde Node.js Test Runner.

De tests controleren onder andere:

- Formuliervalidatie.
- API-verzoeken.
- HTTP-foutafhandeling.
- CSRF-tokens.
- Authenticatiecookies in verzoekconfiguraties.
- Ongeldige GitHub-links.
- Datumvalidatie.
- Veilige terugkeerroutes.

Frontendtests uitvoeren:

```powershell
npm.cmd --prefix frontend test
```

De frontendtests controleren helpers en API-aanroepen met mocks. Ze vervangen geen volledige browseracceptatietests.

### 12.3 Codekwaliteit en productiebuild

```powershell
dotnet build backend/Whoami.slnx --configuration Release

npm.cmd --prefix frontend run lint

npm.cmd --prefix frontend run build

git diff --check
```

### 12.4 Dependencycontroles

```powershell
dotnet list backend/Whoami.slnx package --vulnerable --include-transitive

npm.cmd --prefix frontend audit --omit=dev
```

Dependencycontroles moeten periodiek opnieuw worden uitgevoerd, omdat nieuwe kwetsbaarheden kunnen worden gepubliceerd.

### 12.5 Actuele testresultaten

| Controle | Resultaat |
|---|---|
| Backendtests | 88 geslaagd |
| Frontendtests | 47 geslaagd |
| Backend Release-build | Geslaagd |
| ESLint | Geslaagd |
| Frontend productiebuild | Geslaagd |
| Docker backendbuild | Geslaagd |
| Docker frontendbuild | Geslaagd |
| GitHub Actions CI/CD | Geslaagd |

In totaal zijn 135 geautomatiseerde backend- en frontendtests succesvol uitgevoerd.

### 12.6 Handmatige acceptatie

Naast de geautomatiseerde tests zijn handmatige controles uitgevoerd op de lokale en online applicatie.

De online controles omvatten onder andere:

- Registreren, inloggen en uitloggen.
- Openbare project- en blogpagina's.
- Beheerfunctionaliteiten voor Editor en Admin.
- Geweigerde beheertoegang voor Gast.
- Beveiligde cookies.
- Directe detailroutes na een browserrefresh.
- Gegevensbehoud na deployments.

De lokale browseracceptatie is niet volledig afgerond.

Zie ook:

- [Browseracceptatie](docs/browseracceptatie.md)
- [Testresultaten](docs/testresultaten.txt)

## 13. Docker en Docker Compose

Voor opdracht 6 is de applicatie gecontaineriseerd met Docker.

### 13.1 Backend Dockerfile

De backend gebruikt een multi-stage Dockerfile.

Tijdens de buildfase wordt de ASP.NET Core-applicatie hersteld en gepubliceerd met de .NET SDK.

De runtimefase gebruikt de ASP.NET Core-runtime en bevat uitsluitend de bestanden die nodig zijn om de applicatie uit te voeren.

De backendcontainer draait op poort 8080 en gebruikt een niet-rootgebruiker.

### 13.2 Frontend Dockerfile

De frontend gebruikt eveneens een multi-stage Dockerfile.

Tijdens de buildfase wordt de React-applicatie gebouwd met Node.js en Vite.

De productiebuild wordt vervolgens geserveerd met Nginx.

De Nginx-configuratie ondersteunt:

- Statische frontendbestanden.
- React Router-routes.
- Reverse proxy voor API-verzoeken.
- Configureerbare backendlocatie via `API_ORIGIN`.

### 13.3 Docker Compose-services

| Service | Functie |
|---|---|
| db | SQL Server 2022 Developer |
| api | ASP.NET Core-backend |
| frontend | React-frontend met Nginx |

De database gebruikt een bestaande Microsoft SQL Server-image.

De frontend en backend worden gebouwd vanuit hun eigen Dockerfiles.

### 13.4 Vereisten

- Docker Desktop.
- Docker Compose.
- Voldoende beschikbaar geheugen en schijfruimte.
- .NET SDK en EF Core CLI voor het uitvoeren van migraties vanaf de host.

### 13.5 Configuratie

Kopieer vanuit de repositoryhoofdmap het voorbeeldbestand:

```powershell
Copy-Item .env.example .env
```

Open `.env` en configureer een sterk SQL Server-wachtwoord volgens de vereisten van SQL Server.

De relevante omgevingsvariabele is:

```dotenv
MSSQL_SA_PASSWORD=VUL_HIER_EEN_STERK_WACHTWOORD_IN
```

Gebruik de voorbeeldwaarde niet als werkelijk wachtwoord.

### 13.6 Databasecontainer starten

```powershell
docker compose up -d db
```

Controleer de status:

```powershell
docker compose ps

docker compose logs db
```

Wacht totdat SQL Server gereed is om verbindingen te accepteren.

### 13.7 Docker-database migreren

De lokale Docker-database is bereikbaar via poort 14330 op de host.

Configureer in PowerShell tijdelijk de connection string voor `WhoamiDockerDb`.

Gebruik hierbij het wachtwoord uit het lokale `.env`-bestand, zonder het te publiceren of te delen.

De connection string heeft de volgende structuur:

```text
Server=tcp:127.0.0.1,14330;Database=WhoamiDockerDb;User Id=sa;Password=<wachtwoord>;Encrypt=True;TrustServerCertificate=True;Connect Timeout=30;
```

Stel deze tijdelijk in als `ConnectionStrings__DefaultConnection` en voer de migraties uit:

```powershell
dotnet ef database update --project backend/Whoami.Api.csproj --startup-project backend/Whoami.Api.csproj
```

Verwijder daarna de tijdelijke omgevingsvariabele:

```powershell
Remove-Item Env:ConnectionStrings__DefaultConnection
```

### 13.8 Volledige applicatie starten

```powershell
docker compose up -d --build
```

Controleer de containers:

```powershell
docker compose ps
```

De applicatie is bereikbaar via:

http://localhost:8080

### 13.9 Logs bekijken

```powershell
docker compose logs api

docker compose logs frontend

docker compose logs db
```

### 13.10 Applicatie stoppen

```powershell
docker compose down
```

Hiermee worden de containers gestopt en verwijderd, maar blijft het benoemde databasevolume behouden.

### 13.11 Databasepersistentie

De database gebruikt het benoemde Docker-volume:

```text
sqlserver_data
```

Het volume is gekoppeld aan:

```text
/var/opt/mssql
```

Hierdoor blijven databasegegevens behouden wanneer de databasecontainer wordt vervangen.

Tijdens de lokale persistentietest zijn een project en blogpost aangemaakt en gecontroleerd na het opnieuw starten van de containers.

Gebruik voor een normale herstart:

```powershell
docker compose down

docker compose up -d db
```

Wacht totdat SQL Server gereed is en start daarna de overige services:

```powershell
docker compose up -d --build
```

**Waarschuwing:** `docker compose down -v` verwijdert ook de volumes. Gebruik dit uitsluitend wanneer de databasegegevens bewust verwijderd mogen worden.

## 14. Microsoft Azure

De productieomgeving is ingericht binnen Microsoft Azure.

### 14.1 Azure-resources

| Resource | Naam |
|---|---|
| Resource Group | rg-whoami |
| Container Registry | acrwhoamizayro |
| Container Apps Environment | cae-whoami |
| Backend Container App | whoami-api |
| Frontend Container App | whoami-frontend |
| SQL Server | sql-whoami-zayro |
| SQL Database | WhoamiAzureDb |
| Runtime Managed Identity | id-whoami |
| CI/CD Managed Identity | id-whoami-cicd |

De Container Apps en Azure SQL Database bevinden zich in Belgium Central. De Container Registry bevindt zich in Poland Central.

### 14.2 Azure Container Registry

Azure Container Registry wordt gebruikt voor het opslaan van de Docker-images.

De registry is bereikbaar via:

```text
acrwhoamizayro.azurecr.io
```

De registry bevat twee image-repositories:

```text
whoami-api
whoami-frontend
```

Iedere automatische deployment gebruikt de volledige Git-commit SHA als image-tag.

Hierdoor kan een gepubliceerde image worden gekoppeld aan de broncodeversie waaruit deze is gebouwd.

### 14.3 Azure Container Apps

De frontend en backend worden uitgevoerd als afzonderlijke Container Apps.

De frontend heeft externe ingress en is via HTTPS publiek bereikbaar.

De backend heeft interne ingress en wordt via de frontend-reverse-proxy benaderd.

Beide applicaties gebruiken poort 8080 binnen hun container.

De applicaties gebruiken het Consumption-model met minimaal nul en maximaal één replica per app.

Hierdoor kunnen de containers bij inactiviteit terugschalen naar nul. Bij een volgend verzoek kan hierdoor een korte opstartvertraging ontstaan.

### 14.4 Azure SQL Database

De productieomgeving gebruikt Azure SQL Database voor permanente gegevensopslag.

De database staat los van de Container Apps. Hierdoor blijven projecten, blogposts en gebruikersgegevens behouden wanneer de applicatiecontainers worden vervangen.

De bestaande Entity Framework Core-migraties zijn bij de eerste inrichting handmatig uitgevoerd.

De productieapplicatie gebruikt een afzonderlijke databasegebruiker met lees- en schrijfrechten. De databasebeheerder wordt uitsluitend gebruikt voor administratieve werkzaamheden, zoals migraties.

De databasefirewall is geconfigureerd voor de benodigde verbindingen.

### 14.5 Productieconfiguratie

De backend gebruikt onder andere:

| Variabele | Waarde of functie |
|---|---|
| ASPNETCORE_ENVIRONMENT | Production |
| ASPNETCORE_HTTP_PORTS | 8080 |
| ConnectionStrings__DefaultConnection | Verwijzing naar Azure-secret |
| Security__RequireSecureCookies | true |
| ASPNETCORE_FORWARDEDHEADERS_ENABLED | true |

De frontend gebruikt:

| Variabele | Functie |
|---|---|
| API_ORIGIN | Interne HTTPS-locatie van de backend |

De databaseconnectionstring wordt opgeslagen als Azure Container Apps-secret en niet opgenomen in de Docker-image of GitHub-repository.

### 14.6 Productiemigraties

Nieuwe databasemigraties worden momenteel niet automatisch door de CI/CD-pipeline uitgevoerd.

Wanneer het databasemodel in de toekomst verandert, moeten de migraties gecontroleerd worden uitgevoerd met een bevoegde databasebeheerder.

Controleer vooraf:

- De geselecteerde Azure-database.
- De inhoud van de migratie.
- De compatibiliteit met de bestaande applicatieversie.
- De beschikbaarheid van een herstelmogelijkheid.

Voer migraties niet uit met de beperkte runtimegebruiker.

## 15. GitHub Actions CI/CD

De workflow is opgeslagen in:

```text
.github/workflows/ci-cd.yml
```

De workflow verzorgt Continuous Integration en Continuous Deployment.

### 15.1 Workflowarchitectuur

```mermaid
flowchart TD
    Push[Push of Pull Request] --> Backend[Backendtests]
    Push --> Frontend[Frontendtests, lint en build]

    Backend --> Docker[Docker-builds]
    Frontend --> Docker

    Docker --> Main{Main branch?}

    Main -->|Nee| Skip[Deployment overslaan]
    Main -->|Ja| Login[Azure-login via OIDC]

    Login --> ACR[Inloggen bij ACR]
    ACR --> Build[Images bouwen en publiceren]
    Build --> DeployAPI[Backend deployen]
    DeployAPI --> DeployFrontend[Frontend deployen]
    DeployFrontend --> Azure[Azure Container Apps]
```

### 15.2 Continuous Integration

De workflow bevat drie CI-jobs.

| Job | Verantwoordelijkheid |
|---|---|
| backend-tests | SQL Server-testomgeving, migraties en xUnit-tests |
| frontend-build | Frontendtests, lint en productiebuild |
| docker-build | Controleren of beide Docker-images gebouwd kunnen worden |

De backendtests gebruiken een tijdelijke SQL Server-container met de testdatabase `WhoamiTestDb`.

De Docker-buildjob wordt uitsluitend uitgevoerd wanneer de backend- en frontendjobs succesvol zijn afgerond.

Wanneer een noodzakelijke test of build mislukt, wordt de publicatie geblokkeerd.

### 15.3 Continuous Deployment

De vierde job is:

```text
publish-deploy
```

Deze job wordt alleen uitgevoerd wanneer:

- De voorafgaande Docker-buildjob is geslaagd.
- De workflow wordt uitgevoerd vanaf de `main`-branch.

De deploymentjob voert de volgende stappen uit:

1. Repository ophalen.
2. Inloggen bij Azure via OIDC.
3. Inloggen bij Azure Container Registry.
4. Backendimage bouwen en publiceren.
5. Frontendimage bouwen en publiceren.
6. Backend Container App bijwerken.
7. Frontend Container App bijwerken.

De productie-deployments gebruiken een concurrencygroep om gelijktijdige uitvoeringen van de deploymentjob te voorkomen.

### 15.4 OpenID Connect

GitHub Actions gebruikt OpenID Connect om zich bij Azure te authenticeren.

Hierdoor hoeft geen langdurig Azure-clientsecret in GitHub te worden opgeslagen.

De Managed Identity `id-whoami-cicd` heeft rechten om:

- Images te publiceren naar Azure Container Registry.
- De backend Container App bij te werken.
- De frontend Container App bij te werken.

De federated credential beperkt de authenticatie tot de betreffende GitHub-repository en de `main`-branch.

De runtime-identiteit `id-whoami` gebruikt afzonderlijke rechten om images uit de registry op te halen.

### 15.5 GitHub-configuratie

De volgende repositoryvariabelen worden gebruikt:

| Variabele | Functie |
|---|---|
| AZURE_CLIENT_ID | Client-ID van de CI/CD Managed Identity |
| AZURE_TENANT_ID | Azure-tenant |
| AZURE_SUBSCRIPTION_ID | Azure-subscription |
| AZURE_RESOURCE_GROUP | Resource group |
| ACR_LOGIN_SERVER | Container Registry-adres |

Daarnaast wordt het volgende GitHub-secret gebruikt:

| Secret | Functie |
|---|---|
| CI_SQL_PASSWORD | Wachtwoord van de tijdelijke SQL Server-testcontainer |

De waarden van gevoelige configuratiegegevens worden niet opgenomen in de repository.

### 15.6 Featurebranches en pull requests

De workflow voert CI-controles uit bij pushes naar de geconfigureerde branches en bij pull requests naar `main`.

Tijdens de ontwikkeling van opdracht 6 is gewerkt met:

```text
feature/opdracht6-docker
```

Op deze branch zijn de backendtests, frontendtests en Docker-builds uitgevoerd zonder naar productie te publiceren.

Na succesvolle controles is de featurebranch via pull request #1 gemerged naar `main`.

[Pull request #1](https://github.com/ZayroXDF/Whoami/pull/1)

## 16. Automatische deployments

### 16.1 Eerste deployment

| Onderdeel | Resultaat |
|---|---|
| Datum | 13 december 2026 |
| Commit | 075d7ee |
| Workflow | Whoami CI/CD #10 |
| Branch | main |
| Resultaat | Geslaagd na correctie van OIDC |
| Backendrevisie | whoami-api--0000001 |
| Frontendrevisie | whoami-frontend--0000001 |

[GitHub Actions – Eerste deployment](https://github.com/ZayroXDF/Whoami/actions/runs/49122766835)

De eerste poging mislukte doordat het OIDC-subject van GitHub niet overeenkwam met de federated credential in Azure.

De federated credential is vervolgens aangepast aan het daadwerkelijk aangeboden GitHub-subject.

Na het opnieuw uitvoeren van de mislukte job zijn beide Docker-images succesvol gepubliceerd en zijn beide Azure Container Apps bijgewerkt.

### 16.2 Tweede deployment

| Onderdeel | Resultaat |
|---|---|
| Datum | 13 december 2026 |
| Commit | 34889f9 |
| Workflow | Whoami CI/CD #11 |
| Branch | main |
| Resultaat | Direct geslaagd |
| Backendrevisie | whoami-api--0000002 |
| Frontendrevisie | whoami-frontend--0000002 |

[GitHub Actions – Workflowoverzicht](https://github.com/ZayroXDF/Whoami/actions/runs/49125175893)

Voor de tweede deployment zijn de volgende wijzigingen aangebracht:

- De browsertitel is aangepast naar `Whoami | Zayro Delgado Fortes`.
- De HTML-taalinstelling is gewijzigd naar Nederlands.
- De footer bevat de tekst `Portfolio v1.1`.

Na het pushen van de wijzigingen naar `main` is de volledige CI/CD-pipeline automatisch uitgevoerd.

De wijzigingen waren vervolgens zichtbaar op de live website, zonder handmatige deploymentcommando's in Azure.

### 16.3 Databasepersistentie in Azure

Voor en na beide deployments zijn de bestaande databasegegevens gecontroleerd.

| Tabel | ID | Titel | Resultaat |
|---|---|---|---|
| Projects | 1 | Azure Deployment Test | Behouden |
| Blogposts | 1 | Van lokaal naar live | Behouden |

De bestaande records zijn behouden gebleven tijdens het vervangen van de frontend- en backendcontainers.

Hiermee is aangetoond dat de productiegegevens onafhankelijk van de levensduur van de applicatiecontainers worden opgeslagen.

### Productieversie na de tweede deployment

De tweede deployment gebruikt de volgende image-tag:

```text
34889f9a396763ca706d87f659d767f3733ba96f
```

| Container App | Laatste revisie | Ready revision | Status |
|---|---|---|---|
| whoami-api | 0000002 | 0000002 | Running |
| whoami-frontend | 0000002 | 0000002 | Running |

Beide nieuwste revisies zijn na de tweede deployment gereed gemeld.

## 17. Opnieuw publiceren

### 17.1 Automatische publicatie

Wijzigingen kunnen via Git worden gepubliceerd.

Controleer de wijzigingen en voer de relevante tests uit voordat deze worden gecommit.

```powershell
git status

git diff --check

git add <gewijzigde-bestanden>

git commit -m "Describe the implemented change"

git push origin main
```

Een push naar `main` start de CI/CD-pipeline automatisch.

Voor grotere wijzigingen wordt aanbevolen eerst een featurebranch en pull request te gebruiken.

### 17.2 Handmatige workflowstart

De workflow ondersteunt ook `workflow_dispatch`.

1. Open de GitHub-repository.
2. Ga naar Actions.
3. Selecteer Whoami CI/CD.
4. Klik op Run workflow.
5. Selecteer de `main`-branch.
6. Start de workflow.

### 17.3 Deployment controleren

Controleer eerst of alle vier de GitHub Actions-jobs succesvol zijn uitgevoerd.

Controleer daarna de Azure-revisies:

```powershell
az containerapp list `
    --resource-group rg-whoami `
    --query "[].{Naam:name,Image:properties.template.containers[0].image,Revision:properties.latestRevisionName,ReadyRevision:properties.latestReadyRevisionName,Status:properties.runningStatus}" `
    --output table
```

Controleer of:

- De image-tag overeenkomt met de bedoelde commit.
- De nieuwste revisie overeenkomt met de ready revision.
- De live website correct wordt geladen.
- De API bereikbaar is.
- Bestaande databasegegevens behouden zijn gebleven.

De huidige pipeline voert de controle op de ready revision nog niet automatisch uit.

## 18. Online beveiligingscontroles

Na publicatie zijn aanvullende beveiligingscontroles uitgevoerd.

| Controle | Resultaat |
|---|---|
| HTTPS | Geslaagd |
| Secure authenticatiecookie | Geslaagd |
| HttpOnly authenticatiecookie | Geslaagd |
| Secure antiforgerycookie | Geslaagd |
| HttpOnly antiforgerycookie | Geslaagd |
| SameSite Strict | Geslaagd |
| Gast voert rechtstreeks POST-verzoek uit | HTTP 403 Forbidden |
| Admin voert POST-verzoek zonder CSRF-token uit | HTTP 400 Bad Request |
| Databasegegevens na deployment | Behouden |

De autorisatietest is uitgevoerd via de browserconsole om te controleren of de backend ook zonder tussenkomst van de frontend onvoldoende bevoegde gebruikers tegenhoudt.

De CSRF-test is uitgevoerd met een Admin-account zonder CSRF-header. Het POST-verzoek naar /api/projects bevatte geen CRSF-header. Het verzoek is met HTTP 400 geweigerd. De response bevatte de melding 'Ongeldig of ontbrekend CSRF-token'. Hiermee is bevestigd dat de backend ook schrijfverzoeken van bevoegde gebruikers weigert wanneer het vereiste CSRF-token ontbreekt.

## 19. Problemen oplossen

### Frontend kan geen verbinding maken met de API

Controleer:

- Of de backend actief is.
- Of het API-adres correct is.
- Of `VITE_API_URL` lokaal correct is ingesteld.
- Of de Nginx-configuratie en `API_ORIGIN` binnen Docker of Azure correct zijn.

### SQL Server is niet bereikbaar

Controleer:

- Of SQL Server actief is.
- Of de connection string correct is.
- Of de juiste database wordt gebruikt.
- Of de databasefirewall de verbinding toestaat.
- Of de migraties zijn uitgevoerd.

### HTTP 401 Unauthorized

De gebruiker is niet ingelogd of de sessie is verlopen.

Log opnieuw in.

### HTTP 403 Forbidden

De gebruiker heeft onvoldoende rechten.

Controleer de gebruikersrol en het vereiste autorisatiebeleid.

### HTTP 400 Bad Request

Controleer de invoervelden, requestbody en het CSRF-token.

### GitHub Actions kan niet inloggen bij Azure

Controleer:

- De GitHub-repositoryvariabelen.
- De Managed Identity.
- De federated credential.
- De OIDC-issuer, audience en subject.
- De toegewezen Azure-rechten.

Het subject moet exact overeenkomen met het door GitHub aangeboden subject.

### Nieuwe Azure-revisie is nog niet gereed

Een nieuwe revisie heeft tijd nodig om op te starten.

Controleer de latest revision en ready revision opnieuw. Controleer bij aanhoudende problemen de containerstatus en beschikbare logs.

## 20. Bekende beperkingen

De volgende beperkingen zijn bekend:

- Het contactformulier valideert invoer, maar verstuurt nog geen e-mails.
- Niet-opgeslagen formulierinvoer gaat verloren wanneer de gebruikerssessie verloopt.
- Openbare detailpagina's tonen bij bepaalde fouten een algemene foutmelding.
- Er is nog geen paginering voor projecten en blogposts.
- Er is nog geen afzonderlijke gebruikersinterface voor rollenbeheer.
- Er is geen conflictcontrole bij gelijktijdige wijzigingen.
- Niet alle lokale browseracceptatietests zijn afgerond.
- De GitHub Actions-workflow bevat waarschuwingen over verouderde Node.js-versies van enkele actions.
- Het gereedkomen van Azure-revisies wordt handmatig gecontroleerd.
- Databasemigraties in productie worden handmatig uitgevoerd.
- Gebruikers moeten na het vervangen van een backendcontainer mogelijk opnieuw inloggen doordat Data Protection-sleutels niet permanent worden opgeslagen.
- Azure Container Apps kunnen bij inactiviteit terugschalen naar nul, waardoor een korte opstartvertraging mogelijk is.
- De databasefirewall is afhankelijk van de geconfigureerde uitgaande Azure-IP-adressen. Bij wijzigingen kunnen aanvullende firewallregels nodig zijn.
- Er is geen permanente centrale Azure-logopslag geconfigureerd.

### Git-historie

De vijf oorspronkelijke React-commits voor opdracht 5 zijn op 11 december 2026 gemaakt.

Hierdoor is niet volledig voldaan aan de gewenste spreiding van ontwikkelactiviteiten over drie weken.

De oorspronkelijke commitdatums zijn behouden. De Git-historie geeft daarmee een transparant beeld van de daadwerkelijk vastgelegde ontwikkelactiviteiten.

## 21. Onderhoud en Azure-kosten

De productieomgeving gebruikt Azure Container Apps, Azure Container Registry en Azure SQL Database.

Ook wanneer de website weinig wordt gebruikt, kunnen kosten ontstaan voor onder andere de registry en database.

Controleer daarom regelmatig:

- Azure Cost Management.
- Het resterende Azure-studententegoed.
- Databasegebruik.
- Containergebruik.
- Beschikbare beveiligingsupdates.
- GitHub Actions-waarschuwingen.
- Databaseback-ups en herstelmogelijkheden.

Verwijder de Azure-resources pas wanneer de applicatie niet meer beschikbaar hoeft te zijn voor beoordeling of demonstratie.

## 22. Documentatie en bewijsvoering

Aanvullende documentatie is beschikbaar in de map `docs`.

Voor de beoordeling van opdrachten 5 en 6 worden afzonderlijke verantwoordings- en bewijsdocumenten opgesteld.

Deze bevatten onder andere:

- Technische keuzes.
- Architectuur.
- Testresultaten.
- Screenshots van de applicatie.
- Docker-containers en databasepersistentie.
- Azure-configuratie.
- Beide succesvolle CI/CD-publicaties.
- Reflectie op het ontwikkelproces.
- AI-verantwoording.
- Bewijsstukken voor de betreffende leeruitkomsten.

## 23. Gebruikte bronnen

- [React-documentatie](https://react.dev/)
- [React Router-documentatie](https://reactrouter.com/)
- [Vite-documentatie](https://vite.dev/)
- [ASP.NET Core-documentatie](https://learn.microsoft.com/aspnet/core/)
- [Entity Framework Core-documentatie](https://learn.microsoft.com/ef/core/)
- [ASP.NET Core Identity](https://learn.microsoft.com/aspnet/core/security/authentication/identity)
- [Docker-documentatie](https://docs.docker.com/)
- [Docker Compose-documentatie](https://docs.docker.com/compose/)
- [Nginx-documentatie](https://nginx.org/en/docs/)
- [Azure Container Apps-documentatie](https://learn.microsoft.com/azure/container-apps/)
- [Azure Container Registry-documentatie](https://learn.microsoft.com/azure/container-registry/)
- [Azure SQL-documentatie](https://learn.microsoft.com/azure/azure-sql/)
- [GitHub Actions-documentatie](https://docs.github.com/actions)
- [Open-Meteo](https://open-meteo.com/)
- WPFW-lesmateriaal en MovieLab-voorbeeldproject van De Haagse Hogeschool.

## 24. AI-gebruik

Tijdens het ontwikkelproces is gebruikgemaakt van AI-ondersteuning, waaronder ChatGPT en Codex, voor technische uitleg, planning, debugging, codeondersteuning, controles en documentatiestructuur.

De specifieke inzet per opdracht, de eigen bijdrage en de uitgevoerde controles worden nader toegelicht in de afzonderlijke verantwoordingsdocumenten.

De verantwoording wordt afgestemd op de geldende AIAS-richtlijnen van het vak.

## 25. Auteur

**Zayro Delgado Fortes**

HBO-ICT – Software Development
De Haagse Hogeschool

[GitHub-profiel](https://github.com/ZayroXDF)

---

Whoami Portfolio – Version 1.1