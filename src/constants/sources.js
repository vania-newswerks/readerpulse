import { C } from './theme';

// ── Data source definitions ──────────────────────────────────────────────────
// authType: 'oauth' = real OAuth flow via Netlify Functions
// authType: 'apikey' = manual credential entry (future phases)
// authType: 'upload' = file upload (CSV/JSON)

export const SOURCE_GROUPS = {
  'Analytics & Search': {
    ga4: {
      label: 'Google Analytics 4',
      icon: 'ti-chart-line',
      color: '#E37400',
      authType: 'oauth',
      oauthProvider: 'google',
      scopes: ['https://www.googleapis.com/auth/analytics.readonly'],
      fields: ['Property ID'],
    },
    gsc: {
      label: 'Google Search Console',
      icon: 'ti-search',
      color: '#4285F4',
      authType: 'oauth',
      oauthProvider: 'google',
      scopes: ['https://www.googleapis.com/auth/webmasters.readonly'],
      fields: ['Site URL'],
    },
    parsely: {
      label: 'Parse.ly',
      icon: 'ti-chart-dots',
      color: '#2D2D2D',
      authType: 'apikey',
      fields: ['API Key', 'Site Domain'],
    },
    wp: {
      label: 'WordPress / Jetpack',
      icon: 'ti-brand-wordpress',
      color: '#21759B',
      authType: 'apikey',
      fields: ['Site URL', 'App Password', 'Username'],
    },
  },
  'Social Media': {
    meta: {
      label: 'Meta / Instagram',
      icon: 'ti-brand-instagram',
      color: '#E1306C',
      authType: 'apikey',
      fields: ['Page ID', 'Access Token', 'Instagram Business ID'],
    },
    tiktok: {
      label: 'TikTok',
      icon: 'ti-brand-tiktok',
      color: '#555',
      authType: 'apikey',
      fields: ['Client Key', 'Client Secret', 'Account ID'],
    },
    youtube: {
      label: 'YouTube',
      icon: 'ti-brand-youtube',
      color: '#FF0000',
      authType: 'apikey',
      fields: ['Channel ID', 'API Key'],
    },
    twitter: {
      label: 'X / Twitter',
      icon: 'ti-brand-x',
      color: '#333',
      authType: 'apikey',
      fields: ['API Key', 'API Secret', 'Bearer Token'],
    },
  },
  'Email & Messaging': {
    mailchimp: {
      label: 'Mailchimp',
      icon: 'ti-mail',
      color: '#C8A800',
      authType: 'oauth',
      oauthProvider: 'mailchimp',
      fields: [],
    },
    substack: {
      label: 'Substack',
      icon: 'ti-news',
      color: '#FF6719',
      authType: 'apikey',
      fields: ['Publication URL', 'API Key'],
    },
    constantcontact: {
      label: 'Constant Contact',
      icon: 'ti-send',
      color: '#1856A5',
      authType: 'apikey',
      fields: ['API Key', 'Client ID', 'List ID'],
    },
    sms: {
      label: 'SMS / WhatsApp',
      icon: 'ti-message',
      color: '#25D366',
      authType: 'apikey',
      fields: ['Platform', 'API Key', 'Sender ID'],
    },
    onesignal: {
      label: 'Push Notifications',
      icon: 'ti-bell',
      color: '#E54B4D',
      authType: 'apikey',
      fields: ['App ID', 'REST API Key'],
    },
  },
  'Membership & Donors': {
    donorbox: {
      label: 'Donorbox',
      icon: 'ti-heart',
      color: '#5867DD',
      authType: 'apikey',
      fields: ['API Key', 'Organization ID'],
    },
    memberful: {
      label: 'Memberful',
      icon: 'ti-id-badge',
      color: '#2563EB',
      authType: 'apikey',
      fields: ['Subdomain', 'API Key'],
    },
    stripe: {
      label: 'Stripe',
      icon: 'ti-credit-card',
      color: '#635BFF',
      authType: 'apikey',
      fields: ['Secret Key', 'Webhook Secret'],
    },
    patreon: {
      label: 'Patreon',
      icon: 'ti-crown',
      color: '#FF424D',
      authType: 'apikey',
      fields: ['Creator Access Token', 'Client ID'],
    },
  },
  'Events & Community': {
    eventbrite: {
      label: 'Eventbrite',
      icon: 'ti-calendar-event',
      color: '#F05537',
      authType: 'apikey',
      fields: ['API Key', 'Organization ID'],
    },
    zoom: {
      label: 'Zoom Webinars',
      icon: 'ti-video',
      color: '#2D8CFF',
      authType: 'apikey',
      fields: ['Account ID', 'Client ID', 'Client Secret'],
    },
    discord: {
      label: 'Discord',
      icon: 'ti-brand-discord',
      color: '#5865F2',
      authType: 'apikey',
      fields: ['Bot Token', 'Server ID'],
    },
  },
  'Audio & Podcast': {
    spotify: {
      label: 'Spotify / Podcasts',
      icon: 'ti-brand-spotify',
      color: '#1DB954',
      authType: 'apikey',
      fields: ['Client ID', 'Client Secret', 'Show ID'],
    },
    apple: {
      label: 'Apple Podcasts',
      icon: 'ti-brand-apple',
      color: '#FC3C44',
      authType: 'apikey',
      fields: ['Key ID', 'Issuer ID', 'Private Key'],
    },
    megaphone: {
      label: 'Megaphone / Simplecast',
      icon: 'ti-microphone',
      color: '#7B61FF',
      authType: 'apikey',
      fields: ['API Token', 'Podcast ID'],
    },
  },
  'CRM & First-Party': {
    survey: {
      label: 'Survey / CSV Upload',
      icon: 'ti-upload',
      color: C.teal,
      authType: 'upload',
      fields: [],
    },
    salesforce: {
      label: 'Salesforce CRM',
      icon: 'ti-building',
      color: '#00A1E0',
      authType: 'apikey',
      fields: ['Instance URL', 'Client ID', 'Client Secret'],
    },
    hubspot: {
      label: 'HubSpot',
      icon: 'ti-hexagon',
      color: '#FF7A59',
      authType: 'apikey',
      fields: ['Private App Token', 'Portal ID'],
    },
    airtable: {
      label: 'Airtable',
      icon: 'ti-table',
      color: '#18BFFF',
      authType: 'apikey',
      fields: ['API Key', 'Base ID', 'Table Name'],
    },
  },
};

// Flat lookup of all sources
export const ALL_SOURCES = Object.values(SOURCE_GROUPS).reduce(
  (acc, group) => ({ ...acc, ...group }),
  {}
);
