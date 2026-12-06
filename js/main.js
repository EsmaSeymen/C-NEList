/**
 * CineList - Ana Etkileşim ve Sayfa Mantığı
 * Navigasyon, film kartı oluşturma, detay modalı, arama/filtreleme/sıralama ve form doğrulama.
 */

let activeModalMovieId = null;

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  updateFavoriteBadge();
  initMovieModal();
  initHomePage();
  initMoviesPage();
  initSuggestForm();
});

/**
 * Mobil cihazlar için açılır/kapanır navigasyon menüsünü başlatır.
 */
function initMobileMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");
  if (!menuToggle || !mainNav) return;

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

/**
 * Tek bir film kartı HTML elemanı oluşturur.
 * @param {Object} movie - Film nesnesi
 * @param {Object} options - Kart seçenekleri (showRemoveButton vb.)
 * @returns {HTMLElement}
 */
function createMovieCard(movie, options = {}) {
  const favorited = isFavorite(movie.id);
  const card = document.createElement("article");
  card.className = "movie-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `${movie.title} filminin detaylarını aç`);

  card.innerHTML = `
    <div class="movie-poster-box">
      <img
        src="${movie.poster}"
        alt="${movie.title} afişi"
        class="movie-poster"
        loading="lazy"
      >
      <span class="rating-badge" aria-label="IMDb Puanı ${movie.rating}">&#9733; ${movie.rating.toFixed(1)}</span>
      <span class="type-badge ${movie.type === "Dizi" ? "is-series" : ""}">${movie.type}</span>
      <button
        type="button"
        class="fav-btn ${favorited ? "is-favorite" : ""}"
        data-movie-id="${movie.id}"
        aria-label="${favorited ? "Favorilerden çıkar" : "Favorilere ekle"}"
        aria-pressed="${favorited}"
      >
        ${favorited ? "&#10084;" : "&#9825;"}
      </button>
    </div>
    <div class="movie-info">
      <h3 class="movie-title">${movie.title}</h3>
      <div class="movie-meta">
        <span class="genre-tag">${movie.genre}</span>
        <span>${movie.year}</span>
      </div>
      ${
        options.showRemoveButton
          ? `<button type="button" class="remove-fav-btn" data-remove-id="${movie.id}">Favoriden Çıkar</button>`
          : ""
      }
    </div>
  `;

  // Kalp butonuna tıklama: modal açılmasını engelle ve favoriyi değiştir
  const favBtn = card.querySelector(".fav-btn");
  favBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isNowFav = toggleFavorite(movie.id);
    syncFavoriteButtonsOnPage(movie.id, isNowFav);
    document.dispatchEvent(new CustomEvent("favoritesUpdated", { detail: { movieId: movie.id } }));
  });

  // Favorilerim sayfasındaki "Favoriden Çıkar" butonu
  const removeBtn = card.querySelector(".remove-fav-btn");
  if (removeBtn) {
    removeBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleFavorite(movie.id);
      document.dispatchEvent(new CustomEvent("favoritesUpdated", { detail: { movieId: movie.id } }));
    });
  }

  // Kartın kendisine tıklanınca detay modalını aç
  card.addEventListener("click", () => {
    openMovieModal(movie.id);
  });

  // Klavye (Enter veya Space) ile detay modalını açma desteği
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openMovieModal(movie.id);
    }
  });

  return card;
}

/**
 * Sayfadaki aynı filme ait tüm kalp butonlarının görünümünü günceller.
 * @param {number} movieId
 * @param {boolean} favorited
 */
function syncFavoriteButtonsOnPage(movieId, favorited) {
  const buttons = document.querySelectorAll(`.fav-btn[data-movie-id="${movieId}"]`);
  buttons.forEach((btn) => {
    btn.classList.toggle("is-favorite", favorited);
    btn.setAttribute("aria-pressed", String(favorited));
    btn.setAttribute("aria-label", favorited ? "Favorilerden çıkar" : "Favorilere ekle");
    btn.innerHTML = favorited ? "&#10084;" : "&#9825;";
  });
}

/**
 * Film Detay Modalını başlatır (kapatma ve favori butonu olayları).
 */
function initMovieModal() {
  const modal = document.getElementById("movie-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  const modalFavBtn = document.getElementById("modal-fav-btn");
  if (!modal) return;

  // Kapatma butonuna veya arka plana tıklama
  modal.addEventListener("click", (event) => {
    if (event.target.dataset.closeModal === "true") {
      closeMovieModal();
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeMovieModal);
  }

  // Escape tuşu ile modalı kapatma
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) {
      closeMovieModal();
    }
  });

  // Modal içindeki Favorilere Ekle / Çıkar butonu
  if (modalFavBtn) {
    modalFavBtn.addEventListener("click", () => {
      if (activeModalMovieId === null) return;
      const isNowFav = toggleFavorite(activeModalMovieId);
      updateModalFavButton(isNowFav);
      syncFavoriteButtonsOnPage(activeModalMovieId, isNowFav);
      document.dispatchEvent(
        new CustomEvent("favoritesUpdated", { detail: { movieId: activeModalMovieId } })
      );
    });
  }

  // Modal içindeki Yorum Gönderme Formu
  const reviewForm = document.getElementById("review-form");
  if (reviewForm) {
    const authorInput = document.getElementById("review-author");
    const ratingSelect = document.getElementById("review-rating");
    const textInput = document.getElementById("review-text");
    const reviewError = document.getElementById("review-error");

    reviewForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (activeModalMovieId === null) return;

      const author = authorInput.value.trim();
      const text = textInput.value.trim();
      const rating = Number(ratingSelect.value) || 5;

      if (!author || !text) {
        reviewError.textContent = "Lütfen adınızı ve yorumunuzu boş bırakmayın.";
        return;
      }

      reviewError.textContent = "";
      const today = new Date().toLocaleDateString("tr-TR", {
        day: "numeric",
        month: "long",
        year: "numeric"
      });

      addReviewForMovie(activeModalMovieId, {
        author,
        rating,
        date: today,
        text
      });

      reviewForm.reset();
      renderModalReviews(activeModalMovieId);
    });
  }
}

/**
 * Seçilen film veya dizinin yorumlarını modal içinde listeler.
 * @param {number} movieId
 */
function renderModalReviews(movieId) {
  const listEl = document.getElementById("modal-reviews-list");
  const titleEl = document.getElementById("modal-reviews-title");
  if (!listEl || !titleEl) return;

  const reviews = getReviewsForMovie(movieId);
  titleEl.textContent = `Yorumlar (${reviews.length})`;
  listEl.innerHTML = "";

  reviews.forEach((review) => {
    const item = document.createElement("div");
    item.className = "review-item";

    const header = document.createElement("div");
    header.className = "review-item-header";

    const authorSpan = document.createElement("span");
    authorSpan.className = "review-author";
    authorSpan.textContent = review.author;

    const metaSpan = document.createElement("div");
    metaSpan.className = "review-meta";

    const starsSpan = document.createElement("span");
    starsSpan.className = "review-stars";
    starsSpan.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

    const dateSpan = document.createElement("span");
    dateSpan.className = "review-date";
    dateSpan.textContent = review.date;

    metaSpan.appendChild(starsSpan);
    metaSpan.appendChild(dateSpan);
    header.appendChild(authorSpan);
    header.appendChild(metaSpan);

    const textP = document.createElement("p");
    textP.className = "review-text";
    textP.textContent = review.text;

    item.appendChild(header);
    item.appendChild(textP);
    listEl.appendChild(item);
  });
}

/**
 * Seçilen filmin detaylarını modal penceresinde gösterir.
 * @param {number} movieId
 */
function openMovieModal(movieId) {
  const movie = MOVIES.find((item) => item.id === movieId);
  const modal = document.getElementById("movie-modal");
  if (!movie || !modal) return;

  activeModalMovieId = movieId;

  document.getElementById("modal-poster").src = movie.poster;
  document.getElementById("modal-poster").alt = `${movie.title} afişi`;
  const modalTypeEl = document.getElementById("modal-type");
  if (modalTypeEl) {
    modalTypeEl.textContent = movie.type;
  }
  document.getElementById("modal-genre").textContent = movie.genre;
  document.getElementById("modal-year").textContent = movie.year;
  document.getElementById("modal-rating").textContent = `★ ${movie.rating.toFixed(1)} IMDb`;
  document.getElementById("modal-title").textContent = movie.title;
  document.getElementById("modal-description").textContent = movie.description;
  document.getElementById("modal-director").textContent = movie.director;
  document.getElementById("modal-cast").textContent = movie.cast;

  updateModalFavButton(isFavorite(movieId));
  renderModalReviews(movieId);

  const reviewError = document.getElementById("review-error");
  if (reviewError) reviewError.textContent = "";

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

/**
 * Modal içindeki favori butonunun metnini günceller.
 * @param {boolean} favorited
 */
function updateModalFavButton(favorited) {
  const modalFavBtn = document.getElementById("modal-fav-btn");
  if (!modalFavBtn) return;
  modalFavBtn.textContent = favorited ? "Favorilerden Çıkar" : "Favorilere Ekle";
}

/**
 * Film Detay Modalını kapatır.
 */
function closeMovieModal() {
  const modal = document.getElementById("movie-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  document.body.style.overflow = "";
  activeModalMovieId = null;
}

/* ==========================================================================
   SAYFA 1: ANA SAYFA (index.html)
   ========================================================================== */
function initHomePage() {
  const featuredGrid = document.getElementById("featured-movies-grid");
  const popularGrid = document.getElementById("popular-movies-grid");
  if (!featuredGrid || !popularGrid) return;

  let selectedGenre = "Tümü";

  function renderHomeSections() {
    const filteredByGenre =
      selectedGenre === "Tümü"
        ? MOVIES
        : MOVIES.filter((movie) => movie.genre === selectedGenre);

    const featuredMovies = filteredByGenre.filter((movie) => movie.featured);
    const popularMovies = filteredByGenre.filter((movie) => movie.popular);

    renderGrid(featuredGrid, featuredMovies, document.getElementById("featured-empty"));
    renderGrid(popularGrid, popularMovies, document.getElementById("popular-empty"));

    const homeCount = document.getElementById("home-movie-count");
    if (homeCount) {
      homeCount.textContent = `${filteredByGenre.length} Yapım`;
    }
  }

  // Kategori butonlarına tıklama
  const categoryPills = document.querySelectorAll("#home-category-pills .category-pill");
  categoryPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      categoryPills.forEach((item) => item.classList.remove("active"));
      pill.classList.add("active");
      selectedGenre = pill.dataset.genre;
      renderHomeSections();
    });
  });

  // Ana sayfa hızlı arama (input ve submit)
  const searchForm = document.getElementById("hero-search-form");
  const searchInput = document.getElementById("home-search-input");
  const resultsSection = document.getElementById("home-search-results-section");
  const resultsGrid = document.getElementById("home-search-grid");
  const resultsCount = document.getElementById("home-search-count");
  const resultsEmpty = document.getElementById("home-search-empty");
  const clearSearchBtn = document.getElementById("clear-home-search");

  function performHomeSearch() {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
      resultsSection.classList.add("hidden");
      return;
    }

    const matches = MOVIES.filter(
      (movie) =>
        movie.title.toLowerCase().includes(query) ||
        movie.director.toLowerCase().includes(query) ||
        movie.genre.toLowerCase().includes(query)
    );

    resultsSection.classList.remove("hidden");
    resultsCount.textContent = `"${searchInput.value.trim()}" için ${matches.length} film bulundu`;
    renderGrid(resultsGrid, matches, resultsEmpty);
  }

  if (searchInput) {
    searchInput.addEventListener("input", performHomeSearch);
  }

  if (searchForm) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      performHomeSearch();
      if (!resultsSection.classList.contains("hidden")) {
        resultsSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      resultsSection.classList.add("hidden");
    });
  }

  renderHomeSections();
}

/* ==========================================================================
   SAYFA 2: FİLMLER KATALOĞU (movies.html)
   ========================================================================== */
function initMoviesPage() {
  const catalogGrid = document.getElementById("movies-grid");
  if (!catalogGrid) return;

  const searchInput = document.getElementById("catalog-search-input");
  const typeSelect = document.getElementById("type-filter");
  const genreSelect = document.getElementById("genre-filter");
  const sortSelect = document.getElementById("sort-select");
  const resetBtn = document.getElementById("reset-filters-btn");
  const emptyResetBtn = document.getElementById("empty-reset-btn");
  const countBadge = document.getElementById("movies-count-badge");
  const emptyMessage = document.getElementById("empty-movies-message");
  const loadingIndicator = document.getElementById("loading-indicator");
  const catalogTitle = document.getElementById("catalog-title");
  const navFilmsLink = document.getElementById("nav-films-link");
  const navSeriesLink = document.getElementById("nav-series-link");

  // URL parametresinden (?type=Film veya ?type=Dizi) başlangıç tipini oku
  const urlParams = new URLSearchParams(window.location.search);
  const initialType = urlParams.get("type");
  if (typeSelect && (initialType === "Film" || initialType === "Dizi")) {
    typeSelect.value = initialType;
  }

  function updateCatalogHeaderState(selectedType) {
    if (catalogTitle) {
      if (selectedType === "Film") catalogTitle.textContent = "Film Kataloğu";
      else if (selectedType === "Dizi") catalogTitle.textContent = "Dizi Kataloğu";
      else catalogTitle.textContent = "Film & Dizi Kataloğu";
    }

    if (navFilmsLink && navSeriesLink) {
      navFilmsLink.classList.toggle("active", selectedType === "Film");
      navSeriesLink.classList.toggle("active", selectedType === "Dizi");
    }
  }

  function applyCatalogFilters() {
    const query = searchInput.value.trim().toLowerCase();
    const selectedType = typeSelect ? typeSelect.value : "Tümü";
    const selectedGenre = genreSelect.value;
    const sortBy = sortSelect.value;

    updateCatalogHeaderState(selectedType);

    let result = MOVIES.filter((movie) => {
      const matchesTitle = movie.title.toLowerCase().includes(query);
      const matchesType = selectedType === "Tümü" || movie.type === selectedType;
      const matchesGenre = selectedGenre === "Tümü" || movie.genre === selectedGenre;
      return matchesTitle && matchesType && matchesGenre;
    });

    // Sıralama işlemi
    if (sortBy === "rating-desc") {
      result = [...result].sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "rating-asc") {
      result = [...result].sort((a, b) => a.rating - b.rating);
    } else if (sortBy === "year-desc") {
      result = [...result].sort((a, b) => b.year - a.year);
    } else if (sortBy === "year-asc") {
      result = [...result].sort((a, b) => a.year - b.year);
    }

    if (countBadge) {
      countBadge.textContent = `${result.length} yapım listeleniyor`;
    }

    renderGrid(catalogGrid, result, emptyMessage);
  }

  function resetCatalogFilters() {
    searchInput.value = "";
    if (typeSelect) typeSelect.value = "Tümü";
    genreSelect.value = "Tümü";
    sortSelect.value = "default";
    applyCatalogFilters();
  }

  searchInput.addEventListener("input", applyCatalogFilters);
  if (typeSelect) typeSelect.addEventListener("change", applyCatalogFilters);
  genreSelect.addEventListener("change", applyCatalogFilters);
  sortSelect.addEventListener("change", applyCatalogFilters);
  resetBtn.addEventListener("click", resetCatalogFilters);
  if (emptyResetBtn) {
    emptyResetBtn.addEventListener("click", resetCatalogFilters);
  }

  // Kısa yükleniyor animasyonu sonrası filmleri göster
  if (loadingIndicator) {
    loadingIndicator.classList.remove("hidden");
    catalogGrid.classList.add("hidden");
    setTimeout(() => {
      loadingIndicator.classList.add("hidden");
      catalogGrid.classList.remove("hidden");
      applyCatalogFilters();
    }, 180);
  } else {
    applyCatalogFilters();
  }
}

/* ==========================================================================
   FİLM ÖNERİ FORMU VE DOĞRULAMA (index.html)
   ========================================================================== */
function initSuggestForm() {
  const form = document.getElementById("suggest-form");
  if (!form) return;

  const nameInput = document.getElementById("suggest-name");
  const emailInput = document.getElementById("suggest-email");
  const movieInput = document.getElementById("suggest-movie");

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const movieError = document.getElementById("movie-error");
  const feedbackBox = document.getElementById("form-feedback");

  // Basit ve güvenilir e-posta doğrulama deseni
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function clearFieldErrors() {
    [nameInput, emailInput, movieInput].forEach((input) => input.classList.remove("input-error"));
    [nameError, emailError, movieError].forEach((span) => (span.textContent = ""));
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearFieldErrors();
    feedbackBox.classList.add("hidden");
    feedbackBox.classList.remove("success", "error");

    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const movieValue = movieInput.value.trim();

    let isValid = true;

    if (!nameValue) {
      nameInput.classList.add("input-error");
      nameError.textContent = "Lütfen adınızı ve soyadınızı girin.";
      isValid = false;
    }

    if (!emailValue) {
      emailInput.classList.add("input-error");
      emailError.textContent = "Lütfen e-posta adresinizi girin.";
      isValid = false;
    } else if (!emailRegex.test(emailValue)) {
      emailInput.classList.add("input-error");
      emailError.textContent = "Lütfen geçerli bir e-posta adresi girin (örn: ad@site.com).";
      isValid = false;
    }

    if (!movieValue) {
      movieInput.classList.add("input-error");
      movieError.textContent = "Lütfen önermek istediğiniz filmi yazın.";
      isValid = false;
    }

    if (!isValid) {
      feedbackBox.textContent = "Lütfen formdaki eksik veya hatalı alanları düzeltin.";
      feedbackBox.classList.add("error");
      feedbackBox.classList.remove("hidden");
      return;
    }

    // Başarılı gönderim
    feedbackBox.textContent = `Teşekkürler ${nameValue}! "${movieValue}" film öneriniz başarıyla alındı.`;
    feedbackBox.classList.add("success");
    feedbackBox.classList.remove("hidden");
    form.reset();
  });
}

/**
 * Verilen film listesini hedef grid içine yerleştirir; liste boşsa boş durum mesajını gösterir.
 * @param {HTMLElement} container
 * @param {Array} moviesList
 * @param {HTMLElement|null} emptyEl
 * @param {Object} cardOptions
 */
function renderGrid(container, moviesList, emptyEl, cardOptions = {}) {
  container.innerHTML = "";

  if (moviesList.length === 0) {
    if (emptyEl) emptyEl.classList.remove("hidden");
    return;
  }

  if (emptyEl) emptyEl.classList.add("hidden");

  moviesList.forEach((movie) => {
    const card = createMovieCard(movie, cardOptions);
    container.appendChild(card);
  });
}
