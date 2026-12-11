-- Uitvoeren in SSMS op de expliciet gekozen database. Standaard alleen preview.
-- WhoamiDb alleen na expliciet akkoord. Bestaande titels worden nooit overschreven.
SET XACT_ABORT ON;
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;
DECLARE @Apply bit = 0;
IF DB_NAME() NOT IN ('WhoamiDb', 'WhoamiTestDb') THROW 50000, 'Onverwachte database', 1;
BEGIN TRANSACTION;
IF NOT EXISTS (SELECT 1 FROM dbo.Projects WITH (UPDLOCK,HOLDLOCK) WHERE UPPER(LTRIM(RTRIM(Titel))) = UPPER(N'FoodLink'))
 INSERT dbo.Projects (Titel,Beschrijving,Categorie,GitHubUrl,Datum) VALUES (N'FoodLink',N'Een JavaFX-applicatie gekoppeld aan een slimme locker met Arduino, RFID en een MySQL-database.',N'Java',N'', '2026-10-12');
IF NOT EXISTS (SELECT 1 FROM dbo.Projects WITH (UPDLOCK,HOLDLOCK) WHERE UPPER(LTRIM(RTRIM(Titel))) = UPPER(N'Hotel Simulator'))
 INSERT dbo.Projects (Titel,Beschrijving,Categorie,GitHubUrl,Datum) VALUES (N'Hotel Simulator',N'Een hotelsimulatie gebouwd in Java Swing volgens het MVC-principe, inclusief gasten, personeel, routes en events.',N'Java',N'', '2026-10-12');
IF NOT EXISTS (SELECT 1 FROM dbo.Projects WITH (UPDLOCK,HOLDLOCK) WHERE UPPER(LTRIM(RTRIM(Titel))) = UPPER(N'Smart Environment'))
 INSERT dbo.Projects (Titel,Beschrijving,Categorie,GitHubUrl,Datum) VALUES (N'Smart Environment',N'Een project waarin sensordata en externe databronnen overzichtelijk worden weergegeven in een dashboard.',N'Web',N'', '2026-10-12');
IF NOT EXISTS (SELECT 1 FROM dbo.Projects WITH (UPDLOCK,HOLDLOCK) WHERE UPPER(LTRIM(RTRIM(Titel))) = UPPER(N'Portfolio Website'))
 INSERT dbo.Projects (Titel,Beschrijving,Categorie,GitHubUrl,Datum) VALUES (N'Portfolio Website',N'Deze persoonlijke portfoliosite, ontwikkeld met semantische HTML5 en responsive CSS3.',N'HTML5',N'', '2026-10-12');
IF NOT EXISTS (SELECT 1 FROM dbo.Blogposts WITH (UPDLOCK,HOLDLOCK) WHERE UPPER(LTRIM(RTRIM(Titel))) = UPPER(N'Wat ik heb geleerd over semantische HTML'))
 INSERT dbo.Blogposts (Titel,Inhoud,Publicatiedatum) VALUES (N'Wat ik heb geleerd over semantische HTML',N'Tijdens het bouwen van mijn portfolio heb ik geleerd waarom semantische HTML belangrijk is. Elementen zoals header, nav, main, section, article en footer geven duidelijke betekenis aan de structuur van een pagina.

Hier staat aanvullende informatie over dit blogbericht.','2026-09-11');
IF NOT EXISTS (SELECT 1 FROM dbo.Blogposts WITH (UPDLOCK,HOLDLOCK) WHERE UPPER(LTRIM(RTRIM(Titel))) = UPPER(N'Mijn eerste stappen met responsive design'))
 INSERT dbo.Blogposts (Titel,Inhoud,Publicatiedatum) VALUES (N'Mijn eerste stappen met responsive design',N'Een website moet bruikbaar blijven op verschillende schermformaten. Daarom gebruik ik media queries om mijn portfolio aan te passen voor desktop, tablet en mobiel.

Hier staat aanvullende informatie over dit blogbericht.','2026-09-11');
IF NOT EXISTS (SELECT 1 FROM dbo.Blogposts WITH (UPDLOCK,HOLDLOCK) WHERE UPPER(LTRIM(RTRIM(Titel))) = UPPER(N'Waarom ik Git gebruik'))
 INSERT dbo.Blogposts (Titel,Inhoud,Publicatiedatum) VALUES (N'Waarom ik Git gebruik',N'Met Git kan ik wijzigingen in mijn project bijhouden. Hierdoor kan ik mijn ontwikkelproces stap voor stap vastleggen en eerdere versies terugvinden.

Hier staat aanvullende informatie over dit blogbericht.','2026-09-11');
SELECT Id,Titel FROM dbo.Projects;
SELECT Id,Titel FROM dbo.Blogposts;
IF @Apply = 1 COMMIT; ELSE ROLLBACK;
