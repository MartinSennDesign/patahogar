// perros.js — Carga los perros desde el JSON y renderiza las cards

let todosLosPerros = [];

const tagColorMap = {
  mint:     'tag-mint',
  peach:    'tag-peach',
  butter:   'tag-butter',
  lavender: 'tag-lavender',
};

function crearCardPerro(perro) {
  const tagClass = tagColorMap[perro.colorCard] || 'tag-mint';
  const tagsHTML = perro.temperamento
    .map(t => `<span class="tag ${tagClass}">${t}</span>`)
    .join('');

  const card = document.createElement('div');
  card.classList.add('dog-card');
  card.dataset.id = perro.id;
  card.dataset.tamano = perro.tamaño;

  card.innerHTML = `
    <div class="dog-img ${perro.colorCard}">${perro.emoji}</div>
    <div class="dog-info">
      <div class="dog-name">${perro.nombre}</div>
      <div class="dog-meta">${perro.raza} &middot; ${perro.edad} &middot; ${perro.genero}</div>
      <div class="dog-tags">${tagsHTML}</div>
      <button class="btn-adoptar" data-id="${perro.id}">
        Quiero adopt${perro.genero === 'Hembra' ? 'arla' : 'arlo'} 🐶
      </button>
    </div>
  `;

  return card;
}

function renderizarPerros(perros) {
  const grid = document.getElementById('dogGrid');
  grid.innerHTML = '';

  if (perros.length === 0) {
    grid.innerHTML = '<p class="empty-state">No hay perritos con ese filtro por ahora. 🐶</p>';
    return;
  }

  perros.forEach(perro => {
    const card = crearCardPerro(perro);
    grid.appendChild(card);
  });
}

function filtrarPerros(tamaño) {
  if (tamaño === 'todos') {
    renderizarPerros(todosLosPerros);
  } else {
    const filtrados = todosLosPerros.filter(p => p.tamaño === tamaño);
    renderizarPerros(filtrados);
  }
}

function inicializarFiltros() {
  const chips = document.querySelectorAll('.chip');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      filtrarPerros(chip.dataset.filtro);
    });
  });
}

async function cargarPerros() {
  try {
    const response = await fetch('data/perros.json');
    if (!response.ok) throw new Error('Error HTTP: ' + response.status);
    todosLosPerros = await response.json();
    renderizarPerros(todosLosPerros);
    actualizarStatEspera();
    inicializarFiltros();
  } catch (error) {
    const grid = document.getElementById('dogGrid');
    grid.innerHTML = '<p class="empty-state">No se pudieron cargar los perritos. Abrí la app con Live Server.</p>';
  }
}

function actualizarStatEspera() {
  document.getElementById('statEspera').textContent = todosLosPerros.length;
}

function obtenerPerroPorId(id) {
  return todosLosPerros.find(p => p.id === Number(id));
}
