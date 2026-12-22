# Externe planning voor Plex-controles

**Voorbereid, nog niet geactiveerd.** De GitHub-cronplanning blijft voorlopig
actief. Deze Worker draait buiten het thuisnetwerk en start iedere twee minuten
`Plex bereikbaarheid` via `workflow_dispatch`, zodat GitHub's vertraagde
`schedule`-events niet meer de primaire planning zijn. De bestaande workflow
controleert Plex, maakt incidenten en werkt de publieke samenvatting bij.

Dit is geen harde beschikbaarheidsgarantie: GitHub-runnerwachtrijen en storingen
bij Cloudflare of GitHub kunnen nog vertraging veroorzaken. Een al geopende
Upptime-pagina moet worden ververst. De Worker heeft geen publiek HTTP-endpoint.

## Benodigde toegang

1. Cloudflare: een account met Workers ingeschakeld en een API-token voor
   **Account / Workers Scripts / Edit**, beperkt tot dat account. Voor deployment
   met Wrangler kan ook **Account / Account Settings / Read** nodig zijn.
   Het bestaande DNS-token is onvoldoende; wijzig dat token niet.
2. GitHub: maak een fine-grained token voor eigenaar `mduijm`, uitsluitend
   repository `plex-status`, met **Actions: Read and write**. Kies een einddatum
   en plan vernieuwing. Geen Contents-, Issues- of organisatierechten nodig.
   Gebruik hiervoor niet het brede OAuth-token van de lokale `gh`-sessie.

Bewaar tokens in een secret manager of beschermd lokaal bestand, nooit in deze
repository of in chat. De runtime krijgt alleen het beperkte GitHub-token als
Worker secret `GITHUB_ACTIONS_TOKEN`; het Cloudflare-token is alleen voor beheer.

## Activeren

Gebruik een actuele Wrangler-installatie en de bovenstaande accounttoegang.
Voer vanuit deze map uit:

```sh
wrangler secret put GITHUB_ACTIONS_TOKEN
wrangler deploy
```

Voer het GitHub-token uitsluitend in bij de beveiligde secretprompt. Bij meerdere
Cloudflare-accounts stel je lokaal `CLOUDFLARE_ACCOUNT_ID` in. Sla tokens niet op
in `wrangler.jsonc`, shellgeschiedenis of versiebeheer. Een nieuwe Cron Trigger
kan volgens Cloudflare tot circa 15 minuten nodig hebben om actief te worden.

Controleer vervolgens gedurende minimaal 15 minuten of GitHub Actions nieuwe
`workflow_dispatch`-runs toont en of deze succesvol eindigen. De Worker slaat een
trigger over wanneer de monitor korter dan acht minuten geleden al in de wachtrij
stond of draaide. Dit voorkomt stapeling bij langzame runs. Hij probeert bij de
volgende tick opnieuw. Een HTTP 204 bevestigt alleen het starten, niet een
succesvolle Plex-meting. Controleer de voltooiing in Actions.

De bestaande `schedule` blijft een reservepad. De Worker start alleen de vaste
workflow op `master` en krijgt geen bevoegdheid om configuratie of issues te
wijzigen. Het repositorygebonden `GITHUB_TOKEN` van de workflow beheert die taken.

## Uitval en herstel

Bekijk bij ontbrekende controles de Cron Trigger, Worker-uitvoer en de einddatum
van het GitHub-token. Log nooit secrets of Authorization-headers. Een verlopen
GitHub-token geeft een HTTP 401/403; vervang het met `wrangler secret put`.
Verwijder de Cron Trigger om de externe planning te stoppen; de bestaande GitHub
planning blijft dan actief, met zijn bekende beperkingen.

Bronnen: [Cloudflare Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/)
en [GitHub schedule-beperkingen](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule).
