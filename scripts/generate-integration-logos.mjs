import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const set = JSON.parse(readFileSync(require.resolve('@iconify-json/logos/icons.json'), 'utf8'));
const apps = [
  ['Gmail', 'google-gmail-2020'], ['Slack', 'slack-icon'], ['Google Calendar', 'google-calendar-2020'],
  ['Notion', 'notion-icon'], ['Microsoft Teams', 'microsoft-teams'], ['Google Drive', 'google-drive-2020'],
  ['HubSpot', 'hubspot'], ['Stripe', 'stripe'], ['Shopify', 'shopify'], ['Asana', 'asana-icon'],
  ['Trello', 'trello'], ['Salesforce', 'salesforce'], ['Dropbox', 'dropbox'], ['Airtable', 'airtable'],
  ['Zoom', 'zoom-icon'], ['Linear', 'linear-icon'], ['GitHub', 'github-icon'], ['Discord', 'discord-icon'],
  ['WhatsApp', 'whatsapp-icon'], ['Telegram', 'telegram'], ['Figma', 'figma'], ['OneDrive', 'microsoft-onedrive'],
  ['ClickUp', 'clickup-icon'],
];
const logos = apps.map(([name, key]) => {
  const icon = set.icons[key];
  if (!icon) throw new Error(`Logo not found: ${key}`);
  const width = icon.width ?? set.width ?? 256;
  const height = icon.height ?? set.height ?? 256;
  return { name, svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">${icon.body}</svg>` };
});
writeFileSync(new URL('../src/integrationLogos.json', import.meta.url), JSON.stringify(logos, null, 2) + '\n');
