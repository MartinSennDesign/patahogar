// donacion.js — Lógica del panel de donaciones

let montoSeleccionado = null;
let totalDonado = 0;

const amountBtns         = document.querySelectorAll('.amount-btn');
const customAmountDiv    = document.getElementById('customAmount');
const montoCustomInput   = document.getElementById('montoCustom');
const btnConfirmar       = document.getElementById('btnConfirmarDonacion');
const btnDonarNav        = document.getElementById('btnDonarNav');

// Selección de monto predefinido
amountBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    amountBtns.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');

    if (btn.dataset.monto === 'otro') {
      customAmountDiv.style.display = 'block';
      montoSeleccionado = null;
      montoCustomInput.focus();
    } else {
      customAmountDiv.style.display = 'none';
      montoSeleccionado = Number(btn.dataset.monto);
      montoCustomInput.value = '';
    }
  });
});

// Confirmar donación
btnConfirmar.addEventListener('click', () => {
  let monto = montoSeleccionado;

  if (!monto && montoCustomInput.value) {
    monto = Number(montoCustomInput.value);
  }

  if (!monto || monto <= 0) {
    mostrarToastDonacionError();
    return;
  }

  totalDonado += monto;
  actualizarStatDonado();
  mostrarToastDonacionExito(monto);

  // Reset UI
  amountBtns.forEach(b => b.classList.remove('selected'));
  customAmountDiv.style.display = 'none';
  montoCustomInput.value = '';
  montoSeleccionado = null;
});

// Botón donar del nav lleva a la sección
btnDonarNav.addEventListener('click', () => {
  document.getElementById('donaciones').scrollIntoView({ behavior: 'smooth' });
});

function actualizarStatDonado() {
  const stat = document.getElementById('statDonado');
  if (totalDonado >= 1000) {
    stat.textContent = `$${(totalDonado / 1000).toFixed(1)}k`;
  } else {
    stat.textContent = `$${totalDonado}`;
  }
}

function mostrarToastDonacionExito(monto) {
  Toastify({
    text: `¡Gracias por donar $${monto.toLocaleString('es-AR')}! Hacés la diferencia 🐶`,
    duration: 4500,
    gravity: 'top',
    position: 'right',
    style: {
      background: '#FAC775',
      color: '#633806',
      borderRadius: '12px',
      fontWeight: '500',
      fontSize: '14px',
    },
  }).showToast();
}

function mostrarToastDonacionError() {
  Toastify({
    text: 'Seleccioná un monto para donar.',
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
