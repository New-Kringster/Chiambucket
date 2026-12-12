import type { HomelabCopy } from './en';

/* The homelab page's German words, in the shape of en.tsx. */
const de: HomelabCopy = {
  meta: {
    title: 'Homelab | Braven Chiam',
    description: 'Meine Fotos und Backups liegen auf einem Server in meinem Zimmer. Für das Training eines neuronalen Netzes, das Wasserzähler abliest, habe ich einen Gaming-Laptop eingesetzt.',
  },
  jsonLd: {
    headline: 'Homelab | Braven Chiam',
    about: ['Self-Hosting', 'KI-Agenten', 'Infrastrukturautomatisierung', 'Docker', 'Unraid', 'UniFi', 'Cloudflare'],
  },

  details: 'Details zu {name}',
  close: 'Schließen',

  hero: {
    title: 'Homelab',
    sub: 'Meine Fotos und Backups liegen auf einem Server in meinem Zimmer. Für das Training eines neuronalen Netzes, das Wasserzähler abliest, habe ich einen Gaming-Laptop eingesetzt.',
  },

  core: {
    title: 'Systemübersicht',
    lead: 'Auf braven-agents laufen meine Programmieragenten. Über SSH und APIs verwalten sie Container, prüfen Festplatten und konfigurieren mein Netzwerk.',
    hint: 'Wähle ein System, um zu sehen, was die Agenten dort tun.',
    mapLabel: 'Wie braven-agents mit jedem anderen System verbunden ist',
    coreTag: 'Der Kern',
    coreRole: 'Darauf laufen Claude Code, Codex und OpenCode, dazu Hermes für geplante Jobs, und in T3 Code starte und verfolge ich ihre Arbeit.',
    groups: { machines: 'Rechner', edge: 'Netz und Edge', platforms: 'Plattformen' },
    doesLabel: 'Was die Agenten hier tun',
    planned: 'Geplant',
    proxmoxName: 'Proxmox-Server',
    nodes: {
      newmain: { role: 'Speicher und selbst gehostete Dienste', via: 'Unraid API',
        does: ['Docker-Container starten, updaten und neu starten', 'Das Array und den Zustand jeder Festplatte im Blick behalten', 'Shares und virtuelle Maschinen anlegen'] },
      caca: { role: 'Dev-Umgebung für ein noch geheimes Projekt', via: 'SSH',
        does: ['Das Projekt bauen und testen', 'Seine Tools und Pakete aktuell halten'] },
      servertop: { role: 'Brücke zu meiner iCloud', via: 'SSH',
        does: ['Termine in meinen Kalendern lesen und eintragen', 'Erinnerungen lesen und anlegen', 'Andere iCloud-Aufgaben erledigen, die einen Mac brauchen'] },
      blade: { role: 'GPU-Jobs', via: 'SSH',
        does: ['Trainingsjobs auf der RTX 3080 laufen lassen, wie die, mit denen DrumNet trainiert wurde', 'Größere Modelle und andere GPU-lastige Arbeit ausführen'] },
      proxmox: { role: 'Virtuelle Maschinen, Hardware noch offen', via: 'Noch inaktiv',
        does: ['Er wird gerade noch zusammengestellt, also läuft darauf noch nichts.'] },
      unifi: { role: 'Das ganze Heimnetz', via: 'UniFi API',
        does: ['Netzwerke und VLANs anlegen', 'Firewallregeln und Portweiterleitungen hinzufügen', 'Verbundene Geräte finden und verwalten'] },
      npm: { role: 'Reverse Proxy für öffentliche Dienste', via: 'NPM API',
        does: ['Für jede neue Subdomain einen Proxy-Host anlegen', 'SSL-Zertifikate ausstellen und erneuern', 'Festlegen, wer einen Dienst erreichen darf'] },
      cloudflare: { role: 'DNS und Edge-Dienste', via: 'Cloudflare API',
        does: ['DNS-Einträge anlegen und ändern', 'Cloudflare Tunnels für neue Apps öffnen', 'Workers deployen und R2-Speicher verwalten'] },
      github: { role: 'Mein Code', via: 'GitHub CLI',
        does: ['Repositories, Branches und Pull Requests anlegen', 'Ihre Änderungen pushen'] },
      vercel: { role: 'Hosting für diese Website', via: 'Vercel API',
        does: ['Previews deployen und prüfen, ob die Builds durchlaufen', 'Diese Website live schalten, wenn ich darum bitte'] },
      shebang: { role: 'Meine Hosting-Plattform', via: 'Shebang MCP',
        does: ['Seiten und Dateien veröffentlichen', 'Einer neuen App eine eigene Datenbank und Anmeldung geben'] },
    },
  },

  prompt: {
    title: 'Eine Notiz-App bereitstellen',
    lead: 'An diesem Beispiel zeige ich, wie ich mit einem Agenten eine Docker-App online stelle, vom ersten Test bis zum DNS-Eintrag.',
    requestLabel: 'Die Anfrage',
    request: 'Stell meine neue Notizen-App unter notes.chiambucket.com online.',
    steps: [
      { at: 'braven-agents', t: 'Ein Agent schreibt die App und ihre Docker-Compose-Datei und testet sie dann.' },
      { at: 'NewMain', t: 'Er startet die App als Container auf NewMain.' },
      { at: 'Nginx Proxy Manager', t: 'Er legt einen Proxy-Host für die neue Subdomain an und holt ein SSL-Zertifikat dafür.' },
      { at: 'Cloudflare', t: 'Er legt den DNS-Eintrag an, der die Subdomain zu mir nach Hause leitet.' },
      { at: 'UniFi', t: 'Braucht die App einen Port oder eine Firewallregel, richtet er das auf dem Router ein.' },
      { at: 'braven-agents', t: 'Er ruft die Adresse auf, prüft, ob die App antwortet, und schickt mir dann den Link.' },
    ],
    ownTitle: 'Tägliche Prüfung',
    own: 'Die tägliche Prüfung kann gestoppte Container und virtuelle Maschinen neu starten oder Laufwerke wieder einbinden.',
    waitTitle: 'Meine Freigabe',
    wait: 'Ich prüfe Anfragen zum Löschen von Daten, zu Änderungen am Speicherverbund und zum Neustart von Rechnern.',
  },

  machines: {
    drum: 'DrumNet ansehen',
    tag: 'Das Rack',
    title: 'Die Rechner',
    photoAlt: 'Der Rechner {name}',
    lead: 'Die Angaben beziehen sich auf den abgebildeten Aufbau. Für Proxmox plane ich einen sechsten Rechner.',
    planned: 'Geplant',
    items: {
      agents: {
        name: 'braven-agents', role: 'Der Kern',
        blurb: 'In dieser Ubuntu-Umgebung laufen Claude Code, Codex und geplante Aufgaben. Hier beginne ich die meisten Arbeiten am Homelab.',
        specs: [
          { k: 'OS', v: 'Ubuntu' },
          { k: 'CPU', v: 'Ryzen 9 5950X, 16 Kerne' },
          { k: 'RAM', v: '64 GB DDR4' },
          { k: 'GPU', v: 'GTX 1070 8 GB' },
          { k: 'Speicher', v: '2 × 2 TB NVMe' },
        ],
      },
      newmain: {
        name: 'NewMain', role: 'Speicher und Dienste',
        blurb: 'NewMain bewahrt meine Dateien, Fotos und Backups auf fünf Festplatten in einem paritätsgeschützten Unraid-Array auf und betreibt in Docker die selbst gehosteten Dienste weiter unten auf dieser Seite.',
        specs: [
          { k: 'OS', v: 'Unraid' },
          { k: 'CPU', v: '2 × Xeon E5-2470 v2, 20 Kerne' },
          { k: 'RAM', v: '128 GB DDR3' },
          { k: 'Array', v: '5 Festplatten, mit Parität' },
          { k: 'Controller', v: 'PERC H710P im IT-Modus' },
        ],
      },
      caca: {
        name: 'CaCa', role: 'Dev-Umgebung',
        blurb: 'CaCa ist ein kleiner ThinkCentre, der als Entwicklungsumgebung für ein Projekt dient, über das ich noch nicht reden darf.',
        specs: [
          { k: 'CPU', v: 'Core i7-6700T' },
          { k: 'RAM', v: '32 GB DDR4' },
          { k: 'Speicher', v: '1 TB NVMe-SSD' },
        ],
      },
      servertop: {
        name: 'Servertop', role: 'iCloud-Brücke',
        blurb: 'Servertop ist ein MacBook Air, das bei meiner iCloud angemeldet bleibt, sodass die Agenten darüber meine Kalender, Erinnerungen und andere persönliche Sachen erreichen.',
        specs: [
          { k: 'Modell', v: 'MacBook Air, M1' },
          { k: 'RAM', v: '8 GB' },
          { k: 'Speicher', v: '256 GB SSD' },
        ],
      },
      blade: {
        name: 'Razer Blade 15', role: 'GPU-Knoten',
        blurb: 'Dieser Laptop läuft mit Ubuntu und übernimmt die GPU-lastige Arbeit, und es ist derselbe Rechner, der DrumNet für den OCR Reader trainiert hat.',
        specs: [
          { k: 'OS', v: 'Ubuntu' },
          { k: 'CPU', v: 'Core i7, 10. Gen.' },
          { k: 'GPU', v: 'RTX 3080 Laptop GPU' },
          { k: 'RAM', v: '32 GB' },
          { k: 'Speicher', v: '2 × 1 TB SSD' },
        ],
      },
      proxmox: {
        name: 'Proxmox-Server', role: 'VM-Host',
        blurb: 'Ein neuer Proxmox-Server wird gerade noch zusammengestellt, und seine Hardware steht noch nicht fest.',
        specs: [
          { k: 'OS', v: 'Proxmox VE' },
          { k: 'Hardware', v: 'Noch offen' },
        ],
      },
    },
    rack: {
      alt: 'Das Rack in meinem Zimmer, oben das Patchpanel und blaue Kabel, darunter die Server hinter einer Gittertür',
      caption: 'braven-agents, NewMain und CaCa teilen sich dieses Rack in meinem Zimmer.',
    },
  },

  stack: {
    tag: 'Software',
    title: 'Selbst gehostete Dienste',
    lead: 'NewMain betreibt diese Dienste für mich und meine Projekte. Wähle einen aus, um zu sehen, was er macht.',
    filterLabel: 'Dienste filtern',
    categories: {
      all: 'Alle',
      access: 'Zugang',
      files: 'Dateien',
      media: 'Medien, Tools',
      monitoring: 'Monitoring',
      projects: 'Für Projekte',
    },
    checkedAt: 'Geprüft um {time}',
    checking: 'Prüfe Status',
    showFewer: 'Weniger',
    showAll: 'Alle {n} Dienste',
    status: { up: 'Online', down: 'Offline', wait: 'Prüfe', self: 'Privat' },
    loadLabel: 'Last: {label}',
    weights: {
      extreme: 'Höchste',
      'very-high': 'Sehr hoch',
      high: 'Hoch',
      moderate: 'Mittel',
      low: 'Gering',
      diagnostic: 'Bei Bedarf',
    },
    facts: { runsOn: 'Läuft auf', load: 'Last', access: 'Zugang', category: 'Bereich' },
    access: {
      public: 'Öffentlich, über Nginx Proxy Manager und CrowdSec',
      private: 'Privat, im Tailscale-Netz',
    },
    visit: '{host} öffnen',
  },

  services: {
    npm: {
      blurb: 'Er steht als Reverse Proxy vor jedem öffentlichen Dienst, terminiert SSL, leitet jede Subdomain von chiambucket.com an ihren Container weiter und betreibt einen CrowdSec-Bouncer, der feindliche IPs sperrt.',
      long: [
        'Der gesamte öffentliche Traffic kommt an einer Adresse an und geht zuerst an NPM, sodass kein Container direkt im Internet steht.',
        'CrowdSec achtet im Traffic auf Angriffsmuster und sperrt die Quelle. Weil alles durch NPM läuft, fällt jeder öffentliche Dienst aus, sobald NPM ausfällt.',
      ],
    },
    tailscale: { blurb: 'Ein WireGuard-Mesh, das alle meine Geräte in ein privates Netz bringt, und darüber komme ich von überall nach Hause.' },
    shadowsocks: { blurb: 'Ein Proxy, der meinen Traffic wie normales HTTPS aussehen lässt, damit ich auch aus eingeschränkten Schulnetzen nach Hause komme.' },
    twingate: { blurb: 'Ein Zero-Trust-Connector, den ich als weiteren Zugang behalte, neben Tailscale, WireGuard und UniFi Teleport.' },
    pihole: { blurb: 'Er blockiert Werbung und Tracker auf DNS-Ebene für das ganze Netzwerk, auch wenn ich ihn inzwischen vor allem zur Fehlersuche nutze.' },
    immich: {
      blurb: 'Immich ersetzt Google Fotos als meine Fotobibliothek, mit automatischen Backups vom Handy, Suche und Alben, und es ist der Dienst, den ich am meisten nutze.',
      long: [
        'Jedes Foto und Video von meinem Handy wird hier automatisch gesichert und bleibt auf meinem eigenen Speicher.',
        'Es ist der schwerste Dienst auf NewMain, und beim Dimensionieren habe ich gelernt, CPU, Arbeitsspeicher und Speicherplatz für eine echte Last einzuplanen.',
      ],
    },
    lychee: { blurb: 'Lychee ist die Fotogalerie hinter der Fotografie-Seite dieser Website.' },
    pingvin: { blurb: 'Hier lade ich Dateien hoch, die für Chat-Apps zu groß sind, und bekomme einen Link zum Verschicken.' },
    pairdrop: { blurb: 'Es schickt eine Datei vom Browser aus zwischen zwei beliebigen Geräten, wie AirDrop, ganz ohne Konten.' },
    fbq: {
      blurb: 'Es gibt mir Zugriff im Browser und Freigabelinks für dieselben Dateien, die ich zu Hause über NFS und SMB nutze.',
      long: ['Davor hatte ich Nextcloud, den ursprünglichen FileBrowser, Alist und SFTPGo, und das hier ist geblieben.'],
    },
    syncthing: { blurb: 'Es hält Dateien zwischen meinen Geräten ständig synchron, mit Versionierung.' },
    fireshare: { blurb: 'Meine Freunde und ich laden hier Gaming-Clips hoch und teilen sie, ohne Upload-Limit.' },
    neko: { blurb: 'Es betreibt einen geteilten Browser in einem Tab, sodass wir im selben Raum auf einem Bildschirm zusammen schauen oder recherchieren können.' },
    crafty: { blurb: 'Crafty verwaltet meine Minecraft-Server.' },
    paperless: { blurb: 'Ein Dokumentenarchiv, das jedes PDF und jeden Scan per OCR erfasst, sodass ich sie von jedem Gerät aus durchsuchen kann.' },
    vscode: { blurb: 'Es bringt VS Code in den Browser, damit ich Config-Dateien auf dem Server bearbeiten kann.' },
    upstat: { blurb: 'Es verfolgt Uptime und Antwortzeit jedes Dienstes und Containers, damit Probleme früh auffallen.' },
    netdata: { blurb: 'Es zeichnet sekündlich Messwerte für CPU, Festplatten, Netzwerk und Container auf.' },
    upsnap: { blurb: 'Ein Panel für Wake-on-LAN, das schlafende Rechner aufweckt.' },
    openspeedtest: { blurb: 'Ein selbst gehosteter Speedtest, der den Durchsatz zwischen dem Server und meinem jeweiligen Standort misst.' },
    portainer: { blurb: 'Es gibt mir eine Web-Oberfläche für die Docker-Container auf NewMain.' },
    coturn: {
      blurb: 'Diesen TURN- und STUN-Server habe ich für Project June aufgesetzt, damit seine drei WebRTC-Kamerastreams durch das NAT im Mobilfunknetz kommen.',
      long: [
        'Project June streamt drei Live-Kamerabilder über 5G, aber Mobilfunknetze stecken Geräte hinter mehrere Schichten NAT, durch die WebRTC allein nicht durchkommt.',
        'Mein eigener TURN- und STUN-Server gibt den Streams eine feste öffentliche Adresse als Treffpunkt, sodass ich den Rover von überall fahren kann, und er braucht kaum CPU.',
      ],
    },
    mosquitto: { blurb: 'Diesen MQTT-Broker habe ich zuerst für Telemetrie und Steuerung von Project June aufgesetzt, und heute trägt er die Nachrichten zwischen meinen ESP32-Schulprojekten und ihren Dashboards.' },
    nginx: { blurb: 'Zwei kleine nginx-Container liefern meine statischen Seiten und Projektdemos aus.' },
  },

  tubs: {
    title: 'Shebang Tubs',
    lead: 'Lass dich nicht mehr ausbremsen. Entwickle schnell und veröffentliche noch schneller. Und das Beste? Du hostest es selbst und es gehört dir.',
    status: 'Shebang Tubs ist noch in Entwicklung. Eine erste Vorschau ist bald verfügbar.',
    opening: 'Gib deinem Agenten eine Idee und du bekommst einen Link zurück, den du mit der ganzen Welt teilen kannst.',
    body: 'Tubs ist eine PaaS, die du für deine Agenten selbst hosten kannst. Sie ist darauf ausgelegt, deinen Auftrag mit einem einzigen Prompt von Anfang bis Ende zu erledigen. Gib deinem bevorzugten Coding-Agenten den Prompt und er übernimmt den Rest, von der Authentifizierung über die Infrastruktur und DNS bis hin zu Setups mit mehreren Knoten und mehr. Richte Tubs einmal ein und es nervt dich nie wieder mit irgendeinem Scheiß. Gib deinen Agenten die beste Umgebung zum Entwickeln und Veröffentlichen!',
    contribution: 'Wenn du deinen Agenten nicht die Kontrolle überlassen willst, ist das Projekt wohl nichts für dich. Wenn du neugierig bist, probier es aus und unterstütze das Projekt mit einem eigenen Beitrag ❤️',
    source: 'Auf GitHub ansehen',
    feed: 'Die Fische um Tubbie füttern',
  },

  cta: {
    projects: 'Meine Projekte',
    contact: 'Kontakt',
  },
};

export default de;
