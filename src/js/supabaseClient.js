const SUPABASE_URL = 'https://TU_REF.supabase.co'; // sin barra final ni /rest/v1/
const SUPABASE_KEY = 'sb_publishable_TU_KEY';

if (!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(SUPABASE_URL) || SUPABASE_URL.includes('xxxx')) {
    console.error('SUPABASE_URL inválida o sin reemplazar:', JSON.stringify(SUPABASE_URL));
}

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);