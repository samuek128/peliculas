(function () {
  let filteredMovies = [...movies];

  const heroImg = document.getElementById('heroImg');
  const heroTitle = document.getElementById('heroTitle');
  const heroDesc = document.getElementById('heroDesc');
  const categoriesEl = document.getElementById('categories');
  const searchInput = document.getElementById('searchInput');
  const modal = document.getElementById('movieModal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalMeta = document.getElementById('modalMeta');
  const modalDesc = document.getElementById('modalDesc');
  const modalClose = document.getElementById('modalClose');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navAnchors = document.querySelectorAll('.nav-links a');

  function renderHero(movie) {
    heroImg.src = movie.backdrop;
    heroImg.alt = movie.title;
    heroTitle.textContent = movie.title;
    heroDesc.textContent = movie.overview;
  }

  function renderCategories(movieList) {
    categoriesEl.innerHTML = '';

    categories.forEach(cat => {
      const items = cat.id === 'all' ? [...movieList] : movieList.filter(cat.filter || (() => true));
      if (items.length === 0) return;

      const row = document.createElement('section');
      row.className = 'category-row';

      const title = document.createElement('h2');
      title.className = 'category-title';
      title.textContent = cat.label;
      row.appendChild(title);

      const container = document.createElement('div');
      container.className = 'scroll-container';

      items.forEach(movie => {
        const card = createCard(movie);
        container.appendChild(card);
      });

      row.appendChild(container);
      categoriesEl.appendChild(row);
    });

    if (categoriesEl.children.length === 0) {
      categoriesEl.innerHTML = '<div class="empty-state"><div class="icon">🔍</div><p>No se encontraron resultados</p></div>';
    }
  }

  function createCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.dataset.id = movie.id;

    const img = document.createElement('img');
    img.src = movie.poster;
    img.alt = movie.title;
    img.loading = 'lazy';
    card.appendChild(img);

    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    overlay.innerHTML = `
      <h3>${movie.title}</h3>
      <div class="meta">${movie.year} · ${movie.genre} · ⭐ ${movie.score}</div>
      <button class="btn-detail" data-id="${movie.id}">Ver más</button>
    `;
    card.appendChild(overlay);

    card.addEventListener('click', () => openModal(movie));
    return card;
  }

  function openModal(movie) {
    modalImg.src = movie.backdrop;
    modalImg.alt = movie.title;
    modalTitle.textContent = movie.title;
    modalMeta.textContent = `${movie.year} · ${movie.genre} · ${movie.rating} · ⭐ ${movie.score}`;
    modalDesc.textContent = movie.overview;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function filterMovies(query) {
    if (!query.trim()) {
      filteredMovies = [...movies];
    } else {
      const q = query.toLowerCase();
      filteredMovies = movies.filter(m =>
        m.title.toLowerCase().includes(q) ||
        m.genre.toLowerCase().includes(q) ||
        m.overview.toLowerCase().includes(q)
      );
    }
    renderCategories(filteredMovies);
    renderHero(filteredMovies[0] || movies[0]);
  }

  let debounceTimer;
  searchInput.addEventListener('input', function () {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => filterMovies(this.value), 300);
  });

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navAnchors.forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      navAnchors.forEach(x => x.classList.remove('active'));
      a.classList.add('active');
      navLinks.classList.remove('open');
    });
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  renderHero(movies[0]);
  renderCategories(movies);
})();
