const movies = [
  {
    id: 1,
    title: "El Último Horizonte",
    year: 2026,
    rating: "PG-13",
    score: 8.5,
    genre: "Ciencia ficción",
    type: "pelicula",
    backdrop: "https://image.tmdb.org/t/p/original/3V4kLQg0kSqPLctDCv1x2PQSGRn.jpg",
    poster: "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    overview: "Una astronauta emprende un viaje interestelar para encontrar un nuevo hogar para la humanidad. Lo que descubre en los confines del universo cambiará la comprensión de la existencia."
  },
  {
    id: 2,
    title: "Sombras del Pasado",
    year: 2025,
    rating: "R",
    score: 7.9,
    genre: "Drama",
    type: "pelicula",
    backdrop: "https://image.tmdb.org/t/p/original/nxxCPxKNaXjvGToRInxAgV7I72y.jpg",
    poster: "https://image.tmdb.org/t/p/w500/iOcbD5u5H1Ixw3mhvMyHwU7Wv8.jpg",
    overview: "Un detective retirado vuelve a su pueblo natal para enfrentar los fantasmas de un caso sin resolver que lo atormentó durante décadas."
  },
  {
    id: 3,
    title: "Furia Binaria",
    year: 2026,
    rating: "PG-13",
    score: 8.2,
    genre: "Acción",
    type: "pelicula",
    backdrop: "https://image.tmdb.org/t/p/original/bQXAqRXJ6pMTLBdJKSJQDAiaSip.jpg",
    poster: "https://image.tmdb.org/t/p/w500/A5PmFio3Atf6meVcc2sY1U1is.jpg",
    overview: "En un mundo donde la inteligencia artificial ha tomado el control, un grupo de rebeldes lucha por recuperar la libertad humana."
  },
  {
    id: 4,
    title: "El Jardín Secreto",
    year: 2025,
    rating: "G",
    score: 8.0,
    genre: "Animación",
    type: "pelicula",
    backdrop: "https://image.tmdb.org/t/p/original/7bWxAsNPgTVFkSL1Qq2P9m2a7O0.jpg",
    poster: "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
    overview: "Una niña descubre un jardín mágico que la lleva a un mundo de fantasía donde los animales hablan y los sueños se hacen realidad."
  },
  {
    id: 5,
    title: "Código Rojo",
    year: 2026,
    rating: "R",
    score: 7.5,
    genre: "Acción",
    type: "pelicula",
    backdrop: "https://image.tmdb.org/t/p/original/3V4kLQg0kSqPLctDCv1x2PQSGRn.jpg",
    poster: "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    overview: "Un exagente secreto debe evitar que un ataque cibernético global paralice las principales ciudades del mundo."
  },
  {
    id: 6,
    title: "Mar Profundo",
    year: 2025,
    rating: "PG-13",
    score: 7.8,
    genre: "Ciencia ficción",
    type: "pelicula",
    backdrop: "https://image.tmdb.org/t/p/original/nxxCPxKNaXjvGToRInxAgV7I72y.jpg",
    poster: "https://image.tmdb.org/t/p/w500/iOcbD5u5H1Ixw3mhvMyHwU7Wv8.jpg",
    overview: "Un equipo de oceanógrafos descubre una civilización submarina que amenaza con desatar una fuerza ancestral."
  },
  {
    id: 7,
    title: "Latidos del Corazón",
    year: 2026,
    rating: "PG-13",
    score: 8.8,
    genre: "Drama",
    type: "pelicula",
    backdrop: "https://image.tmdb.org/t/p/original/bQXAqRXJ6pMTLBdJKSJQDAiaSip.jpg",
    poster: "https://image.tmdb.org/t/p/w500/A5PmFio3Atf6meVcc2sY1U1is.jpg",
    overview: "Dos almas destinadas a encontrarse en distintas épocas descubren que el amor trasciende el tiempo y el espacio."
  },
  {
    id: 8,
    title: "Aventura Espacial",
    year: 2026,
    rating: "G",
    score: 8.3,
    genre: "Animación",
    type: "pelicula",
    backdrop: "https://image.tmdb.org/t/p/original/7bWxAsNPgTVFkSL1Qq2P9m2a7O0.jpg",
    poster: "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
    overview: "Un grupo de animales astronautas viaja por la galaxia en una misión para salvar su planeta de un meteorito gigante."
  },
  {
    id: 9,
    title: "Noche de Caos",
    year: 2025,
    rating: "R",
    score: 7.2,
    genre: "Acción",
    type: "pelicula",
    backdrop: "https://image.tmdb.org/t/p/original/3V4kLQg0kSqPLctDCv1x2PQSGRn.jpg",
    poster: "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    overview: "Durante una noche donde todo delito es legal, un padre debe proteger a su familia de una banda violenta."
  },
  {
    id: 10,
    title: "Ecos del Futuro",
    year: 2026,
    rating: "PG-13",
    score: 8.1,
    genre: "Ciencia ficción",
    type: "serie",
    backdrop: "https://image.tmdb.org/t/p/original/nxxCPxKNaXjvGToRInxAgV7I72y.jpg",
    poster: "https://image.tmdb.org/t/p/w500/iOcbD5u5H1Ixw3mhvMyHwU7Wv8.jpg",
    overview: "Una científica recibe señales del futuro que le permiten evitar desastres, pero cada cambio tiene consecuencias impredecibles."
  },
  {
    id: 11,
    title: "Imperio de Cristal",
    year: 2025,
    rating: "R",
    score: 8.7,
    genre: "Drama",
    type: "serie",
    backdrop: "https://image.tmdb.org/t/p/original/bQXAqRXJ6pMTLBdJKSJQDAiaSip.jpg",
    poster: "https://image.tmdb.org/t/p/w500/A5PmFio3Atf6meVcc2sY1U1is.jpg",
    overview: "Tres generaciones de una familia poderosa luchan por el control de un imperio empresarial mientras esconden secretos oscuros."
  },
  {
    id: 12,
    title: "Pequeños Héroes",
    year: 2026,
    rating: "G",
    score: 8.4,
    genre: "Animación",
    type: "serie",
    backdrop: "https://image.tmdb.org/t/p/original/7bWxAsNPgTVFkSL1Qq2P9m2a7O0.jpg",
    poster: "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
    overview: "Un grupo de insectos con superpoderes protege su pequeño mundo de las amenazas del jardín."
  }
];

const categories = [
  { id: "all", label: "Tendencia" },
  { id: "accion", label: "Acción", filter: m => m.genre === "Acción" },
  { id: "ciencia-ficcion", label: "Ciencia ficción", filter: m => m.genre === "Ciencia ficción" },
  { id: "drama", label: "Drama", filter: m => m.genre === "Drama" },
  { id: "animacion", label: "Animación", filter: m => m.genre === "Animación" },
  { id: "peliculas", label: "Películas", filter: m => m.type === "pelicula" },
  { id: "series", label: "Series", filter: m => m.type === "serie" }
];
