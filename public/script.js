document.getElementById('formRegistro').addEventListener('submit', async (e) => {
    e.preventDefault();

    const datos = {
        nombre: document.getElementById('nombre').value,
        apellido: document.getElementById('apellido').value,
        email: document.getElementById('email').value,
        comentarios: document.getElementById('comentarios').value,
        password: document.getElementById('password').value
    };

    try {
        const respuesta = await fetch('/registro', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos)
        });

        const contenido = await respuesta.json();
        
        if (!respuesta.ok) {
            alert(`Error: ${contenido.error}`);
        } else {
            alert(contenido.mensaje);
            document.getElementById('formRegistro').reset();
        }
    } catch (error) {
        console.error("Error en registro:", error);
    }
});

document.getElementById('btnRegistros').addEventListener('click', async () => {
    try {
        const respuesta = await fetch('/registros');
        const registros = await respuesta.json();
        document.getElementById('listaRegistros').textContent = JSON.stringify(registros, null, 2);
    } catch (error) {
        console.error("Error obteniendo registros:", error);
    }
});
