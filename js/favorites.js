/**
 * CineList - Favorilerim Sayfası Mantığı (favorites.html)
 * LocalStorage'daki favori filmleri listeler, çıkarma ve temizleme işlemlerini yönetir.
 */

document.addEventListener("DOMContentLoaded", () => {
  const favoritesGrid = document.getElementById("favorites-grid");
  if (!favoritesGrid) return;

  const emptyFavoritesMessage = document.getElementById("empty-favorites-message");
  const favoritesCountPill = document.getElementById("favorites-page-count");
  const clearFavoritesBtn = document.getElementById("clear-favorites-btn");

  /**
   * Favori filmleri ekrana çizer ve sayaçları günceller.
   */
  function renderFavoritesPage() {
    const favoriteIds = getFavoriteIds();
    const favoriteMovies = MOVIES.filter((movie) => favoriteIds.includes(movie.id));

    if (favoritesCountPill) {
      favoritesCountPill.textContent = `${favoriteMovies.length} favori film`;
    }

    if (clearFavoritesBtn) {
      clearFavoritesBtn.classList.toggle("hidden", favoriteMovies.length === 0);
    }

    renderGrid(favoritesGrid, favoriteMovies, emptyFavoritesMessage, {
      showRemoveButton: true
    });
  }

  // Tüm favorileri temizleme butonu
  if (clearFavoritesBtn) {
    clearFavoritesBtn.addEventListener("click", () => {
      saveFavoriteIds([]);
      updateFavoriteBadge();
      renderFavoritesPage();
    });
  }

  // Kart veya modal üzerinden favori durumu değiştiğinde listeyi yenile
  document.addEventListener("favoritesUpdated", renderFavoritesPage);

  renderFavoritesPage();
});
