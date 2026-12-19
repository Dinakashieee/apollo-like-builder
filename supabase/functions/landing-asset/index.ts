// Public image link for landing pages. An image is served only while a published
// landing page in its workspace still uses it, so access ends when the page is
// unpublished or the image is replaced. Editors read images through storage rules.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';

const PATH = /^[0-9a-f-]{36}\/[0-9a-f-]{36}\.[a-z0-9]{2,5}$/;
const notFound = () => new Response('Not found', { status: 404, headers: corsHeaders });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('Method not allowed', { status: 405, headers: corsHeaders });
  try {
    const path = new URL(req.url).searchParams.get('path') ?? '';
    if (!PATH.test(path)) return notFound();
    const url = Deno.env.get('SUPABASE_URL');
    const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!url || !key) return new Response('Unavailable', { status: 503, headers: corsHeaders });
    const admin = createClient(url, key);
    const { data: pages, error } = await admin.from('landing_pages')
      .select('hero_image_url, logo_url, blocks')
      .eq('workspace_id', path.split('/')[0]).eq('published', true).limit(1000);
    if (error) return new Response('Unavailable', { status: 503, headers: corsHeaders });
    const needle = `landing-asset?path=${path}`;
    const used = (pages ?? []).some((page) => JSON.stringify([page.hero_image_url, page.logo_url, page.blocks]).includes(needle));
    if (!used) return notFound();
    const { data: signed } = await admin.storage.from('landing-assets').createSignedUrl(path, 300);
    if (!signed?.signedUrl) return notFound();
    return new Response(null, { status: 302, headers: { ...corsHeaders, Location: signed.signedUrl, 'Cache-Control': 'no-store' } });
  } catch {
    return new Response('Unavailable', { status: 500, headers: corsHeaders });
  }
});
