export default {
  nav: { skip: 'Zum Inhalt', can: 'Können', goal: 'Ziel', contact: 'Kontakt' },
  hero: {
    eyebrow: 'KI-Automation · Bad Lauchstädt',
    title: 'Ich baue Automationen, die Routinearbeit übernehmen.',
    lede: 'Mit n8n und Sprachmodellen. Dahinter stehen über zehn Jahre IT-Praxis. Mein nächstes Ziel: KI-Engineer.',
    cta: 'Schreib mir',
  },
  flow: {
    tag: 'Beispiel',
    title: 'Posteingang sortieren',
    hint: 'E-Mail wählen und durchlaufen lassen:',
    n0k: 'Trigger', n0: 'Neue E-Mail',
    n1k: 'KI', n1: 'Anliegen erkennen',
    n2k: 'Weiche', n2: 'Nach Kategorie',
    received: 'E-Mail von',
    classified: 'Kategorie',
    done: 'Ausgeführt in',
    seconds: 's',
    mails: [
      { subject: 'Rechnung Nr. 2026-118', from: 'buchhaltung@lieferant.example', branch: 0, conf: '0,97' },
      { subject: 'Drucker im 2. OG druckt nicht', from: 'empfang@firma.example', branch: 1, conf: '0,93' },
      { subject: 'Termin für ein Erstgespräch?', from: 'k.meyer@kunde.example', branch: 2, conf: '0,91' },
    ],
    branches: [
      { name: 'Rechnung', action: 'In „Rechnungen“ ablegen, Buchhaltung informieren', log: 'PDF abgelegt, Buchhaltung benachrichtigt' },
      { name: 'Support', action: 'Ticket anlegen, Priorität setzen', log: 'Ticket #4812 angelegt, Priorität normal' },
      { name: 'Termin', action: 'Antwortentwurf mit freien Zeiten', log: 'Entwurf mit drei freien Terminen erstellt' },
    ],
  },
  can: {
    title: 'Was ich kann',
    a: { title: 'KI-Automation', text: 'Abläufe aufnehmen, vereinfachen und als Workflow bauen: E-Mails, Formulare, Daten zwischen Tools. Sprachmodelle setze ich dort ein, wo Regeln allein nicht reichen.' },
    b: { title: 'Web-Entwicklung', text: 'Websites und kleine Anwendungen, inklusive dieser Seite.' },
    c: { title: 'IT-Praxis', text: 'Über zehn Jahre Support und Administration. Ich weiß, wo der Alltag in Firmen hakt, und baue Lösungen, die dort auch laufen.' },
  },
  goal: {
    title: 'Wohin ich will',
    text: 'Ich werde KI-Engineer. Als Nächstes baue ich Agenten, die Sprachmodelle mit echten Systemen verbinden und im Betrieb zuverlässig laufen.',
    link: 'Arbeitsstand auf GitHub',
  },
  contact: {
    title: 'Ein Ablauf, der sich automatisieren ließe?',
    text: 'Schreib mir kurz, worum es geht. Ich melde mich mit einer ehrlichen Einschätzung.',
    copy: 'Adresse kopieren',
    copied: 'Kopiert',
  },
  foot: { imprint: 'Impressum', privacy: 'Datenschutz' },
};
