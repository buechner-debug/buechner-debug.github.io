export default {
  nav: { skip: 'Skip to content', can: 'Skills', goal: 'Goal', contact: 'Contact' },
  hero: {
    eyebrow: 'AI automation · Germany',
    title: 'I build automations that take over routine work.',
    lede: 'With n8n and language models, backed by more than ten years of hands-on IT. My next goal: AI engineer.',
    cta: 'Write to me',
  },
  flow: {
    tag: 'Example',
    title: 'Sorting the inbox',
    hint: 'Pick an email and run it:',
    n0k: 'Trigger', n0: 'New email',
    n1k: 'AI', n1: 'Detect the request',
    n2k: 'Switch', n2: 'By category',
    received: 'Email from',
    classified: 'Category',
    done: 'Finished in',
    seconds: 's',
    mails: [
      { subject: 'Invoice no. 2026-118', from: 'accounts@supplier.example', branch: 0, conf: '0.97' },
      { subject: 'Printer on 2nd floor not printing', from: 'reception@company.example', branch: 1, conf: '0.93' },
      { subject: 'Time for an intro call?', from: 'k.meyer@client.example', branch: 2, conf: '0.91' },
    ],
    branches: [
      { name: 'Invoice', action: 'File under “Invoices”, notify accounting', log: 'PDF filed, accounting notified' },
      { name: 'Support', action: 'Open a ticket, set priority', log: 'Ticket #4812 opened, priority normal' },
      { name: 'Meeting', action: 'Draft a reply with free slots', log: 'Draft with three free slots created' },
    ],
  },
  can: {
    title: 'What I can do',
    a: { title: 'AI automation', text: 'Mapping processes, simplifying them and building them as workflows: emails, forms, data between tools. I use language models where rules alone are not enough.' },
    b: { title: 'Web development', text: 'Websites and small applications, including this one.' },
    c: { title: 'IT in practice', text: 'More than ten years of support and administration. I know where day-to-day work in companies gets stuck, and I build things that hold up there.' },
  },
  goal: {
    title: 'Where I’m heading',
    text: 'I’m becoming an AI engineer. Next, I’m building agents that connect language models to real systems and run reliably in production.',
    link: 'Current work on GitHub',
  },
  contact: {
    title: 'Got a process that could be automated?',
    text: 'Tell me briefly what it is about. I’ll get back to you with an honest assessment.',
    copy: 'Copy address',
    copied: 'Copied',
  },
  foot: { imprint: 'Legal notice', privacy: 'Privacy' },
};
