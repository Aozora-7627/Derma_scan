// supabase-config.js
const SUPABASE_URL = "https://tnnkuzcdeqxysweunoee.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_hsUhZZr4tUtVcIDC0xaZdg_ju3FMRkP";

// Initialize the global Supabase client
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Helper: Check if a user is signed in and update navbar UI if elements exist
async function getCurrentUser() {
    const { data: { user } } = await supabaseClient.auth.getUser();
    return user;
}

async function signOutUser() {
    await supabaseClient.auth.signOut();
    window.location.href = "sign-in_form.html";
}