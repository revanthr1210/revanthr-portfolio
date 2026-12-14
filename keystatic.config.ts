import { config, fields, singleton, collection } from '@keystatic/core';

/**
 * Revanth edits everything here. Local: npm run dev -> /keystatic
 * Deployed: /keystatic, sign in with GitHub, edits commit to the repo.
 *
 * To switch from local to GitHub mode, change `storage` to:
 *   storage: { kind: 'github', repo: 'revanthr1210/revanthr-portfolio' }
 */
export default config({
  storage: { kind: 'github', repo: 'revanthr1210/revanthr-portfolio' },

  ui: {
    brand: { name: 'Revanth' },
    navigation: {
      Site: ['settings', 'home', 'about'],
      Content: ['work', 'experience', 'toolkit', 'credentials'],
    },
  },

  singletons: {
    settings: singleton({
      label: 'Settings',
      path: 'src/content/settings',
      format: { data: 'json' },
      schema: {
        name: fields.text({ label: 'Full name' }),
        role: fields.text({ label: 'Role' }),
        location: fields.text({ label: 'Location' }),
        email: fields.text({ label: 'Email' }),
        linkedin: fields.url({ label: 'LinkedIn URL' }),
        github: fields.url({ label: 'GitHub URL' }),
        resumeFile: fields.text({
          label: 'Resume file',
          description: 'Put the PDF in /public and write its name here, e.g. resume.pdf. Leave blank to hide the button.',
        }),
        availability: fields.text({ label: 'Availability line' }),
        showLocalTime: fields.checkbox({ label: 'Show local time in the header', defaultValue: true }),
      },
    }),

    home: singleton({
      label: 'Home page',
      path: 'src/content/home',
      format: { data: 'json' },
      schema: {
        headline: fields.text({ label: 'Headline', multiline: true }),
        intro: fields.text({ label: 'Intro paragraph', multiline: true }),
        metrics: fields.array(
          fields.object({
            value: fields.text({ label: 'Value', description: 'e.g. 99%+' }),
            label: fields.text({ label: 'Label', multiline: true }),
            visible: fields.checkbox({ label: 'Show', defaultValue: true }),
          }),
          { label: 'Metrics strip', itemLabel: (p) => p.fields.value.value },
        ),
      },
    }),

    about: singleton({
      label: 'About page',
      path: 'src/content/about',
      format: { data: 'json' },
      schema: {
        heading: fields.text({ label: 'Heading' }),
        photo: fields.image({
          label: 'Photo',
          directory: 'public/images',
          publicPath: '/images/',
          description: 'A candid shot works better than a formal headshot. Leave empty to hide it.',
        }),
        paragraphs: fields.array(fields.text({ label: 'Paragraph', multiline: true }), {
          label: 'Paragraphs',
          itemLabel: (p) => (p.value || '').slice(0, 60),
        }),
      },
    }),
  },

  collections: {
    work: collection({
      label: 'Work areas',
      path: 'src/content/work/*',
      slugField: 'title',
      format: { data: 'json' },
      columns: ['title'],
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        order: fields.integer({ label: 'Order', defaultValue: 1 }),
        visible: fields.checkbox({ label: 'Show on site', defaultValue: true }),
        summary: fields.text({ label: 'Summary', multiline: true }),
        points: fields.array(fields.text({ label: 'Point', multiline: true }), {
          label: 'Detail points',
          itemLabel: (p) => (p.value || '').slice(0, 60),
        }),
        panel: fields.select({
          label: 'Diagram',
          description: 'The drawn panel beside this item.',
          options: [
            { label: 'Billing variance (discrepancy traced)', value: 'variance' },
            { label: 'Filing calendar (compliance)', value: 'calendar' },
            { label: 'Source consolidation (reporting)', value: 'consolidate' },
            { label: 'None', value: 'none' },
          ],
          defaultValue: 'variance',
        }),
        tags: fields.array(fields.text({ label: 'Tag' }), { label: 'Tags', itemLabel: (p) => p.value || '' }),
      },
    }),

    experience: collection({
      label: 'Experience',
      path: 'src/content/experience/*',
      slugField: 'role',
      format: { data: 'json' },
      columns: ['role', 'org'],
      schema: {
        role: fields.slug({ name: { label: 'Role' } }),
        org: fields.text({ label: 'Organisation' }),
        place: fields.text({ label: 'Location' }),
        from: fields.text({ label: 'From', description: 'e.g. Dec 2025' }),
        to: fields.text({ label: 'To', description: 'e.g. Present' }),
        order: fields.integer({ label: 'Order', defaultValue: 1 }),
        visible: fields.checkbox({ label: 'Show on site', defaultValue: true }),
        kind: fields.select({
          label: 'Kind',
          options: [
            { label: 'Job', value: 'job' },
            { label: 'Apprenticeship', value: 'apprenticeship' },
            { label: 'Career break', value: 'break' },
          ],
          defaultValue: 'job',
        }),
        points: fields.array(fields.text({ label: 'Point', multiline: true }), {
          label: 'Points',
          itemLabel: (p) => (p.value || '').slice(0, 60),
        }),
      },
    }),

    toolkit: collection({
      label: 'Toolkit groups',
      path: 'src/content/toolkit/*',
      slugField: 'group',
      format: { data: 'json' },
      columns: ['group'],
      schema: {
        group: fields.slug({ name: { label: 'Group' } }),
        order: fields.integer({ label: 'Order', defaultValue: 1 }),
        visible: fields.checkbox({ label: 'Show on site', defaultValue: true }),
        items: fields.array(
          fields.object({
            name: fields.text({ label: 'Name' }),
            core: fields.checkbox({ label: 'Core skill', defaultValue: false }),
          }),
          { label: 'Items', itemLabel: (p) => p.fields.name.value },
        ),
      },
    }),

    credentials: collection({
      label: 'Certifications & education',
      path: 'src/content/credentials/*',
      slugField: 'title',
      format: { data: 'json' },
      columns: ['title', 'issuer'],
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        issuer: fields.text({ label: 'Issuer' }),
        when: fields.text({ label: 'When' }),
        order: fields.integer({ label: 'Order', defaultValue: 1 }),
        visible: fields.checkbox({ label: 'Show on site', defaultValue: true }),
      },
    }),
  },
});
