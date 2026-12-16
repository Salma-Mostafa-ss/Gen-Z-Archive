window.addEventListener("DOMContentLoaded", function () {
  const userNameTitle = document.getElementById("userNameTitle");
  const userEmailText = document.getElementById("userEmailText");
  const authActionBtn = document.getElementById("authActionBtn");
  const highScoreValue = document.getElementById("highScoreValue");
  const personalityValue = document.getElementById("personalityValue");
  const favoritesList = document.getElementById("favoritesList");
  const favoritesCount = document.getElementById("favoritesCount");
  const emptyFavoritesMsg = document.getElementById("emptyFavoritesMsg");

  function safeParse(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  const currentUser = safeParse("currentUser", null);
  if (currentUser && currentUser.name) {
    userNameTitle.textContent = `Welcome, ${currentUser.name}`;
    userEmailText.textContent = currentUser.email || "";
    authActionBtn.textContent = "Log Out";
    authActionBtn.href = "#";
    authActionBtn.addEventListener("click", function (e) {
      e.preventDefault();
      localStorage.removeItem("currentUser");
      window.location.href = "login.html";
    });
  } else {
    userNameTitle.textContent = "Guest Profile";
    userEmailText.textContent = "Log in to link your account session.";
    authActionBtn.textContent = "Log In";
    authActionBtn.href = "login.html";
  }

  const rawScore =
    localStorage.getItem("guessHighScore") ??
    localStorage.getItem("highScore") ??
    localStorage.getItem("guessingHighScore") ??
    0;
  const parsedScore = typeof rawScore === "string" && rawScore.startsWith("{")
    ? (safeParse("guessHighScore", {}).score ?? 0)
    : Number(rawScore) || 0;
  highScoreValue.textContent = parsedScore;

  const rawPersonality =
    localStorage.getItem("personalityQuizResult") ??
    localStorage.getItem("personalityResult") ??
    localStorage.getItem("quizResult") ??
    (currentUser && currentUser.personalityQuizResult) ??
    "";

  let personalityText = "Not taken yet";
  if (rawPersonality) {
    if (typeof rawPersonality === "object") {
      personalityText = rawPersonality.title || rawPersonality.name || rawPersonality.result || "Completed";
    } else if (String(rawPersonality).trim().startsWith("{")) {
      const pObj =
        safeParse("personalityQuizResult", null) ||
        safeParse("personalityResult", null) ||
        safeParse("quizResult", null);
      personalityText = (pObj && (pObj.title || pObj.name || pObj.result)) || "Completed";
    } else {
      personalityText = String(rawPersonality);
    }
  }
  personalityValue.textContent = personalityText;

  const favKeyCandidates = ["favorites", "myFavorites", "favoriteShows"];
  let activeFavKey = "favorites";
  let favorites = [];

  for (const key of favKeyCandidates) {
    const val = safeParse(key, null);
    if (Array.isArray(val)) {
      activeFavKey = key;
      favorites = val;
      break;
    }
  }

  function normalizeItem(item, index) {
    if (typeof item === "string") {
      return { id: item, title: item, channel: "", image: "" };
    }
    return {
      id: item.id ?? item.title ?? item.name ?? index,
      title: item.title || item.name || "Untitled Show",
      channel: item.channel || "",
      image: item.image || item.img || ""
    };
  }

  function saveFavorites(updatedList) {
    localStorage.setItem(activeFavKey, JSON.stringify(updatedList));
  }

  function renderFavorites() {
    favoritesList.innerHTML = "";
    favoritesCount.textContent = `${favorites.length} ${favorites.length === 1 ? "item" : "items"}`;

    if (!favorites.length) {
      emptyFavoritesMsg.style.display = "block";
      return;
    }

    emptyFavoritesMsg.style.display = "none";

    favorites.forEach((rawItem, idx) => {
      const show = normalizeItem(rawItem, idx);
      const card = document.createElement("article");
      card.className = "fav-card";

      const imgHtml = show.image
        ? `<img src="${show.image}" alt="${show.title}" class="fav-img" />`
        : `<div class="fav-img placeholder-img">No Image</div>`;

      const channelHtml = show.channel
        ? `<span class="fav-channel">${show.channel}</span>`
        : "";

      card.innerHTML = `
        ${imgHtml}
        <div class="fav-body">
          <h3>${show.title}</h3>
          ${channelHtml}
          <button type="button" class="remove-btn" data-index="${idx}">Remove</button>
        </div>
      `;

      card.querySelector(".remove-btn").addEventListener("click", function () {
        favorites.splice(idx, 1);
        saveFavorites(favorites);
        renderFavorites();
      });

      favoritesList.appendChild(card);
    });
  }

  renderFavorites();
});