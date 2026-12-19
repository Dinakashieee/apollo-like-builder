// Public CV upload for job applicants. Files are checked and stored by the server,
// so browsers have no direct write access to the private CV bucket.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';

const MAX_BYTES = 5 * 1024 * 1024;
const TYPES: Record<string, { mime: string; magic: number[] }> = {
  pdf: { mime: 'application/pdf', magic: [0x25, 0x50, 0x44, 0x46] },
  doc: { mime: 'application/msword', magic: [0xd0, 0xcf, 0x11, 0xe0] },
  docx: { mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', magic: [0x50, 0x4b, 0x03, 0x04] },
};
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
const invalid = () => reply({ error: 'Choose a PDF or Word file (.pdf, .doc or .docx) no larger than 5 MB.' }, 400);

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return reply({ error: 'Method not allowed' }, 405);
  try {
    if (Number(req.headers.get('content-length') ?? 0) > MAX_BYTES + 100_000) return invalid();
    const form = await req.formData().catch(() => null);
    const file = form?.get('file');
    if (!(file instanceof File)) return invalid();
    const type = TYPES[file.name.split('.').pop()?.toLowerCase() ?? ''];
    if (!type || file.size < 1 || file.size > MAX_BYTES) return invalid();
    const bytes = new Uint8Array(await file.arrayBuffer());
    if (!type.magic.every((byte, i) => bytes[i] === byte)) return invalid();
    const url = Deno.env.get('SUPABASE_URL');
    const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!url || !key) return reply({ error: 'Upload is unavailable.' }, 503);
    const extension = Object.keys(TYPES).find((ext) => TYPES[ext] === type)!;
    const path = `${crypto.randomUUID()}.${extension}`;
    const { error } = await createClient(url, key).storage.from('career-cvs').upload(path, bytes, { contentType: type.mime, upsert: false });
    if (error) return reply({ error: 'Your CV could not be saved.' }, 500);
    return reply({ path });
  } catch {
    return reply({ error: 'Your CV could not be saved.' }, 500);
  }
});
