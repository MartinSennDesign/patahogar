// adopcion.js — Lógica del modal y formulario de adopción

const solicitudes = [];
let perroSeleccionado = null;

// --- Referencias al DOM ---
const modalOverlay   = document.getElementById('modalOverlay');
const modalClose     = document.getElementById('modalClose');
const modalDogInfo   = document.getElementById('modalDogInfo');
const adopcionForm   = document.getElementById('adopcionForm');
const inputNombre    = document.getElementById('inputNombre');
const inputEmail     = document.getElementById('inputEmail');
const inputHogar     = document.getElementById('inputHogar');
const errorNombre    = document.getElementById('errorNombre');
const errorEmail     = document.getElementById('errorEmail');
const errorHogar     = document.getElementById('errorHogar');

function abrirModal(perro) {
  perroSeleccionado = perro;
  modalDogInfo.innerHTML = `
    <div class="modal-dog-emoji">${perro.emoji}</div>
    <div>
      <div class="modal-dog-nombre">${perro.nombre}</div>
      <div class="modal-dog-meta">${perro.raza} · ${perro.edad} · ${perro.genero}</div>
      <div class="modal-dog-meta" style="margin-top:4px; font-size:13px; color:#5DCAA5;">${perro.descripcion}</div>
    </div>
  `;
  limpiarFormulario();
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function cerrarModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
  perroSeleccionado = null;
}

function limpiarFormulario() {
  adopcionForm.reset();
  [inputNombre, inputEmail, inputHogar].forEach(el => el.classList.remove('error'));
  [errorNombre, errorEmail, errorHogar].forEach(el => el.textContent = '');
}

function validarFormulario() {
  let valido = true;

  [inputNombre, inputEmail, inputHogar].forEach(el => el.classList.remove('error'));
  [errorNombre, errorEmail, errorHogar].forEach(el => el.textContent = '');

  if (inputNombre.value.trim().length < 3) {
    inputNombre.classList.add('error');
    errorNombre.textContent = 'Ingresá tu nombre completo (mínimo 3 caracteres).';
    valido = false;
  }

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(inputEmail.value.trim())) {
    inputEmail.classList.add('error');
    errorEmail.textContent = 'Ingresá un email válido.';
    valido = false;
  }

  if (inputHogar.value.trim().length < 20) {
    inputHogar.classList.add('error');
    errorHogar.textContent = 'Contanos un poco más sobre tu hogar (mínimo 20 caracteres).';
    valido = false;
  }

  return valido;
}

function guardarSolicitud() {
  const solicitud = {
    id:         Date.now(),
    perro:      perroSeleccionado,
    nombre:     inputNombre.value.trim(),
    email:      inputEmail.value.trim(),
    hogar:      inputHogar.value.trim(),
    fecha:      new Date().toLocaleDateString('es-AR'),
  };
  solicitudes.push(solicitud);
  renderizarSolicitudes();
  actualizarStatAdoptados();
}

function renderizarSolicitudes() {
  const lista = document.getElementById('solicitudesList');
  lista.innerHTML = '';

  if (solicitudes.length === 0) {
    lista.innerHTML = '<p class="empty-state">Todavía no hiciste ninguna solicitud. ¡Encontrá tu perrito ideal arriba! 🐶</p>';
    return;
  }

  solicitudes.forEach(s => {
    const card = document.createElement('div');
    card.classList.add('solicitud-card');
    card.innerHTML = `
      <div class="solicitud-emoji">${s.perro.emoji}</div>
      <div class="solicitud-info">
        <strong>Solicitud para adoptar a ${s.perro.nombre}</strong>
        <p>Enviada por ${s.nombre} · ${s.fecha}</p>
      </div>
      <span class="solicitud-badge">Pendiente 🐶</span>
    `;
    lista.appendChild(card);
  });
}

function actualizarStatAdoptados() {
  document.getElementById('statAdoptados').textContent = solicitudes.length;
}

function mostrarToastExito(nombre) {
  Toastify({
    text: `¡Solicitud enviada! Pronto te contactamos sobre ${nombre} 🐶`,
    duration: 4000,
    gravity: 'top',
    position: 'right',
    style: {
      background: '#9FE1CB',
      color: '#085041',
      borderRadius: '12px',
      fontWeight: '500',
      fontSize: '14px',
    },
  }).showToast();
}

function mostrarToastError() {
  Toastify({
    text: 'Por favor completá todos los campos correctamente.',
    duration: 3000,
    gravity: 'top',
    position: 'right',
    style: {
      background: '#FAECE7',
      color: '#712B13',
      borderRadius: '12px',
      fontWeight: '500',
      fontSize: '14px',
    },
  }).showToast();
}

// --- Eventos ---
modalClose.addEventListener('click', cerrarModal);

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) cerrarModal();
});

adopcionForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validarFormulario()) {
    mostrarToastError();
    return;
  }
  const nombrePerro = perroSeleccionado.nombre;
  guardarSolicitud();
  cerrarModal();
  mostrarToastExito(nombrePerro);
  document.getElementById('solicitudes').scrollIntoView({ behavior: 'smooth' });
});

// Delegación de eventos en el grid de perros
document.getElementById('dogGrid').addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-adoptar');
  if (!btn) return;
  const perro = obtenerPerroPorId(btn.dataset.id);
  if (perro) abrirModal(perro);
});
