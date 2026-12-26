/**
 * ANIK HELP ZONE — Secure Serverless Proxy for PhotoRoom / remove.bg Official API
 *
 * Deploy on Cloudflare Workers (free tier) so your secret API key is NEVER exposed
 * in frontend JavaScript.
 *
 * 1. Create a Worker at https://dash.cloudflare.com -> Workers & Pages
 * 2. Paste this file into the Worker editor
 * 3. Add Secret Environment Variables:
 *      PHOTOROOM_API_KEY = <your key from https://www.photoroom.com/api>
 *      REMOVEBG_API_KEY  = <optional key from https://www.remove.bg/api>
 * 4. Copy your Worker URL into js/config.js -> bgRemoval.proxyUrl
 */

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*', // Restrict to your domain in production, e.g. 'https://anikhelpzone.com'
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    if (request.method !== 'POST') {
      return new Response('Method Not Allowed', { status: 405, headers: CORS_HEADERS });
    }

    try {
      const form = await request.formData();
      const file = form.get('image_file');
      const provider = (form.get('provider') || 'photoroom').toString().toLowerCase();

      if (!file) {
        return new Response('Missing image_file', { status: 400, headers: CORS_HEADERS });
      }

      const outForm = new FormData();
      outForm.append('image_file', file);

      let targetUrl = 'https://sdk.photoroom.com/v1/segment';
      let headers = {};

      if (provider === 'removebg' && env.REMOVEBG_API_KEY) {
        targetUrl = 'https://api.remove.bg/v1.0/removebg';
        headers['X-Api-Key'] = env.REMOVEBG_API_KEY;
        outForm.append('size', 'auto');
      } else if (env.PHOTOROOM_API_KEY) {
        targetUrl = 'https://sdk.photoroom.com/v1/segment';
        headers['x-api-key'] = env.PHOTOROOM_API_KEY;
      } else {
        return new Response('No API key configured on Worker', { status: 500, headers: CORS_HEADERS });
      }

      const upstream = await fetch(targetUrl, {
        method: 'POST',
        headers,
        body: outForm,
      });

      const body = await upstream.arrayBuffer();
      const respHeaders = new Headers(CORS_HEADERS);
      respHeaders.set('Content-Type', upstream.headers.get('Content-Type') || 'image/png');
      return new Response(body, { status: upstream.status, headers: respHeaders });
    } catch (err) {
      return new Response('Proxy Error: ' + err.message, { status: 500, headers: CORS_HEADERS });
    }
  },
};
