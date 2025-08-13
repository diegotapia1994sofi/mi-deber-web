//Actualiza etiqueta e ícono según la calificación
function actualizarEtiqueta() {
  const valor = document.getElementById('calificacion').value;
  const valorSpan = document.getElementById('valorCalificacion');
  const etiquetaSpan = document.getElementById('etiquetaCalificacion');
  const iconoSpan = document.getElementById('iconoCalificacion');

  valorSpan.textContent = valor;

  let etiqueta = "";
  let icono = "";

  if (valor >= 9) {
    etiqueta = "Promotor";
    icono = "😄";
  } else if (valor >= 7) {
    etiqueta = "Neutro";
    icono = "😐";
  } else {
    etiqueta = "Detractor";
    icono = "😞";
  }

  etiquetaSpan.textContent = etiqueta;
  iconoSpan.textContent = icono;

  // Animación del ícono
  iconoSpan.classList.add("animado");
  setTimeout(() => iconoSpan.classList.remove("animado"), 300);
}

//Validación y confirmación del formulario
document.getElementById('feedbackForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const campos = [
    'nombre',
    'cedula',
    'correo',
    'celular',
    'placa',
    'detalle'
  ];

  const todosCompletos = campos.every(id => {
    const valor = document.getElementById(id).value.trim();
    return valor !== "";
  });

  if (todosCompletos) {
    document.getElementById('mensajeConfirmacion').classList.remove('hidden');
    this.reset();
    actualizarEtiqueta(); // Reinicia visualmente el medidor
  } else {
    alert('Por favor, completa todos los campos correctamente.');
  }
});