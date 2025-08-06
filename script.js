
document
  .querySelector('#contacto-form')
  .addEventListener('submit', async e => {
    e.preventDefault();

    const datos = {
      nombre:      document.querySelector('#nombre').value.trim(),
      apellido:    document.querySelector('#apellido').value.trim(),
      telefono:    document.querySelector('#telefono').value.trim(),
      email:       document.querySelector('#email').value.trim(),
      tipo:        document.querySelector('#tipo').value,
      asunto:      document.querySelector('#asunto').value.trim(),
      descripcion: document.querySelector('#descripcion').value.trim()
    };


    const oblig = ['nombre','apellido','email','tipo','asunto','descripcion'];
    const faltan = oblig.filter(c => !datos[c]);
    if (faltan.length) {
      alert(`Completa: ${faltan.join(', ')}`);
      return;
    }

    
    try {
      const res   = await fetch('mensaje.txt');
      const text  = await res.text();
      document.querySelector('#respuesta').textContent = text;
      e.target.reset();
    } catch {
      document.querySelector('#respuesta').textContent = 'Error al enviar, intenta de nuevo.';
    }
  });
