> **Vervangen op 22 december 2026:** [status.duijm.com](https://status.duijm.com/) draait nu op HetrixTools met controles iedere minuut. Alle workflows in deze repository zijn uitgeschakeld. De Cloudflare-planner is niet geactiveerd. Onderstaande Upptime-documentatie is historisch; de actuele handleiding staat in [PALMServer](https://github.com/mduijm/PALMServer#publieke-plex-statuspagina-beheren-hetrixtools).

# Plex · Serverstatus

Publieke statuspagina: **https://status.duijm.com/**

Deze repository gebruikt [Upptime](https://upptime.js.org/) om alleen de publieke
Plex-bereikbaarheid te meten. De metingen en website draaien op GitHub en blijven
onafhankelijk van het thuisnetwerk. Uptime Kuma blijft intern.

De controle vraagt het bestaande publieke Plex identity-endpoint via HTTPS op,
vereist HTTP 200 én een echte Plex XML-respons. Er is geen Plex-token nodig.
Beschikbaarheid van dit endpoint garandeert geen succesvolle afspeelsessie.

## Storingen en onderhoud

Upptime opent automatisch een issue bij onbereikbaarheid en sluit dat na herstel.
Voeg aan dat issue een korte publieke update toe wanneer de oorzaak bekend is.
Beschrijf alleen wat voor gebruikers relevant is, bijvoorbeeld onderhoud,
serverherstart of een bevestigde verbindingsstoring. Vermeld geen tokens,
interne IP-adressen, gebruikersnamen, bibliotheekinhoud of ruwe logregels.

Gebruik bij een onbekende oorzaak: “Plex is momenteel niet bereikbaar. De oorzaak
wordt onderzocht. Hier volgt een update zodra er meer bekend is.”

Voor gepland onderhoud kun je een issue met het label `maintenance` maken;
volg daarbij de [Upptime-onderhoudsdocumentatie](https://upptime.js.org/docs/scheduled-maintenance/).

## Beheer

- `.upptimerc.yml`: alleen Plex, Nederlandse teksten en het statusdomein.
- `Plex bereikbaarheid`: ongeveer iedere vijf minuten; GitHub kan runs vertragen.
- `Publiceer statuspagina`: bouwt de Upptime-site en publiceert via GitHub Pages.
- Alleen tijdelijke, repositorygebonden `GITHUB_TOKEN`-rechten worden gebruikt.
  Er is geen persoonlijke PAT, Plex-token of DNS-token in deze repository nodig.
- Actions zijn op vaste commits gezet. Updates daarvan zijn bewuste beheertaken;
  de standaard automatische Upptime-template-updater is niet geïnstalleerd.
- De publicatiejob verplicht HTTPS zodra GitHub het domeincertificaat heeft
  uitgegeven. Bij de eerste domeinkoppeling kan DNS-/certificaatverwerking duren.
- De handmatige workflow `Rond HTTPS-uitgifte af` kan die eerste uitgifte maximaal
  circa 40 minuten volgen, controleert het certificaat met normale TLS-validatie
  en schakelt daarna HTTPS-verplichting in. Deze workflow draait ook zonder dat
  een computer thuis beschikbaar is.
- Bewaar de site los van interne serverconfiguratie en monitoring.

Deze README kan door de Upptime-samenvatting worden aangevuld. De configuratie
en workflows blijven de bron voor het beheer.

## Externe planning (voorbereid)

GitHub heeft bij deze repository controles uren vertraagd. Een Cloudflare Worker
voor het iedere twee minuten starten van de bestaande controle is voorbereid in
[external-scheduler](external-scheduler/README.md). Deze is nog niet geactiveerd:
hiervoor zijn beperkte Cloudflare Workers-toegang en een repositorygebonden
GitHub Actions-token nodig. Tot activering blijft de bestaande GitHub-planning
actief en is snelle detectie niet gegarandeerd.
