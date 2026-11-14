let usuarioActual = null;

function actualizarUI() {
    const logueado = !!usuarioActual;
    document.getElementById('panel-auth').hidden = logueado;
    document.getElementById('panel-form').hidden = !logueado;
    document.getElementById('info-usuario').hidden = !logueado;
    document.getElementById('email-actual').textContent = logueado ? usuarioActual.email : '';
}

async function iniciarAuth() {
    const { data: { session } } = await supabaseClient.auth.getSession();
    usuarioActual = session ? session.user : null;
    actualizarUI();

    supabaseClient.auth.onAuthStateChange((event, session) => {
        if (event !== 'SIGNED_IN' && event !== 'SIGNED_OUT') return;
        usuarioActual = session ? session.user : null;
        actualizarUI();
        // sin await de llamadas a Supabase dentro de este callback
        setTimeout(() => cargarSeries(), 0);
    });
}

async function registrar(email, password) {
    const { data, error } = await supabaseClient.auth.signUp({ email, password });
    if (error) throw new Error(error.message);
    return data;
}

async function iniciarSesion(email, password) {
    const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
}

async function cerrarSesion() {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw new Error(error.message);
}