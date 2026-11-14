const formAuth = document.getElementById('form-auth');
const authEmail = document.getElementById('auth-email');
const authPassword = document.getElementById('auth-password');

formAuth.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
        await iniciarSesion(authEmail.value.trim(), authPassword.value);
        formAuth.reset();
    } catch (err) {
        alert('No se pudo iniciar sesión: ' + err.message);
    }
});

document.getElementById('btn-registro').addEventListener('click', async () => {
    if (!formAuth.reportValidity()) return;
    try {
        const data = await registrar(authEmail.value.trim(), authPassword.value);
        alert(data.session
            ? 'Cuenta creada. Ya iniciaste sesión.'
            : 'Cuenta creada. Revisá tu correo para confirmar y después iniciá sesión.');
        formAuth.reset();
    } catch (err) {
        alert('No se pudo registrar: ' + err.message);
    }
});

document.getElementById('btn-logout').addEventListener('click', async () => {
    try {
        await cerrarSesion();
    } catch (err) {
        alert('No se pudo cerrar sesión: ' + err.message);
    }
});

(async () => {
    await iniciarAuth();
    await cargarSeries();
})();