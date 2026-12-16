  window.addEventListener("DOMContentLoaded", function () {
  const FAV_KEY = "favoriteSoundtracks";

  const items = [
    {
      title: "دروب ريمي (Remi)",
      artist: "رشا رزق",
      tag: "#ThemeSong",
      image: "../images/ريمي.jpeg",
      audio: "../audio/Remi.mp3",
      lyrics: [
        { time: 0, text: "أنتِ الأمان أنتِ الحنان" },
        { time: 6, text: "من تحت قدميكِ لنا الجنان" },
        { time: 12, text: "عندما تضحكين تضحك الحياة" },
        { time: 18, text: "تزهر الآمال في طريقنا" }
      ]
    },
    {
      title: "عهد الأصدقاء",
      artist: "رشا رزق",
      tag: "#ClassicOST",
      image: "../images/عهد الاصدقاء.png",
      audio: "../audio/عهد الاصدقاء.mp3",
      lyrics: [
        { time: 0, text: "حلمنا نهار نهارنا عمل" },
        { time: 6, text: "نملك الخيار وخيارنا الأمل" },
        { time: 12, text: "وتهدينا الحياة أضواءً في آخر النفق" },
        { time: 18, text: "تدعونا كي ننسى ألماً عشناه" }
      ]
    },
    {
      title: "القناص (Hunter X Hunter)",
      artist: "رشا رزق",
      tag: "#Opening",
      image: "../images/القناص.png",
      audio: "../audio/قناص.mp3",
      lyrics: [
        { time: 0, text: "قد لمعت عيناه بالعزم انتفضت يمناه" },
        { time: 6, text: "في هدوء الليل من هو الصامد المغامر" },
        { time: 12, text: "في وجه السيل يبعد عن عينيه الراحة" },
        { time: 18, text: "يتحدى خصماً في الساحة" }
      ]
    },
    {
      title: "بي باتل (Beybattle)",
      artist: "طارق العربي طرقان",
      tag: "#ActionOST",
      image: "../images/beybattle.png",
      audio: "../audio/beybattle.mp3",
      lyrics: [
        { time: 0, text: "هيا نحو التحدي والمغامرة" },
        { time: 6, text: "بعزم وإرادة لا تنكسر" },
        { time: 12, text: "ننطلق نحو الفوز بكل قوة" }
      ]
    },
    {
      title: "Blazing Teens",
      artist: "طارق العربي طرقان",
      tag: "#Memories",
      image: "../images/blazing.png",
      audio: "../audio/Blazing.mp3",
      lyrics: [
        { time: 0, text: "شرارة الحماس تنطلق من جديد" },
        { time: 6, text: "مع الأصدقاء في كل تحدٍ مثير" },
        { time: 12, text: "نحو القمة بعزيمة لا تلين" }
      ]
    }
  ];

  const galleryCards = document.getElementById("galleryCards");
  const galleryDots = document.getElementById("galleryDots");
  const gPrevBtn = document.getElementById("gPrevBtn");
  const gNextBtn = document.getElementById("gNextBtn");
  const nowPlayingText = document.getElementById("nowPlayingText");
  const togglePlayBtn = document.getElementById("togglePlayBtn");

  const lyricsPanel = document.getElementById("lyricsPanel");
  const panelLyricsList = document.getElementById("panelLyricsList");

  const audio = new Audio();
  let startIndex = 0;
  let activeTrackIndex = -1;
  const visibleCount = 4;

  function getFavorites() {
    try {
      const parsed = JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function saveFavorites(favList) {
    localStorage.setItem(FAV_KEY, JSON.stringify(favList));
    try {
      const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
      if (currentUser && typeof currentUser === "object") {
        currentUser.favorites = favList;
        localStorage.setItem("currentUser", JSON.stringify(currentUser));
      }
    } catch (err) {}
  }

  function toggleFavorite(item) {
    const favs = getFavorites();
    const exists = favs.some((f) => f.title === item.title);
    const updated = exists
      ? favs.filter((f) => f.title !== item.title)
      : [...favs, { title: item.title, artist: item.artist, tag: item.tag, image: item.image }];
    saveFavorites(updated);
    renderCards();
  }

  audio.addEventListener("error", function () {
    if (nowPlayingText && activeTrackIndex !== -1) {
      nowPlayingText.textContent = "Audio file not found: " + items[activeTrackIndex].audio;
    }
  });

  function renderPanelLyrics(item) {
    if (!panelLyricsList) return;
    panelLyricsList.innerHTML = "";

    item.lyrics.forEach(function (line, idx) {
      const p = document.createElement("p");
      p.textContent = line.text;
      p.dataset.index = idx;
      panelLyricsList.appendChild(p);
    });
  }

  function openLyricsPanel(index) {
    const item = items[index];
    if (!item || !lyricsPanel) return;

    lyricsPanel.hidden = false;

    const titleEl = document.getElementById("panelTrackTitle");
    const artistEl = document.getElementById("panelTrackArtist");

    if (titleEl) titleEl.textContent = item.title;
    if (artistEl) artistEl.textContent = "المؤدي: " + item.artist;

    renderPanelLyrics(item);
  }

  function renderCards() {
    if (!galleryCards) return;
    galleryCards.innerHTML = "";

    const favs = getFavorites();

    for (let i = 0; i < visibleCount; i++) {
      const realIndex = (startIndex + i) % items.length;
      const item = items[realIndex];
      const isFav = favs.some((f) => f.title === item.title);

      const card = document.createElement("article");
      card.className = "gallery-card" + (realIndex === activeTrackIndex ? " active-card" : "");
      card.innerHTML = `
        <img src="${item.image}" alt="${item.title}">
        <div class="gallery-card-footer">
          <span>${item.tag}</span>
          <span class="heart-icon" title="Favorite">${isFav ? "♥" : "♡"}</span>
        </div>
      `;

      const heartBtn = card.querySelector(".heart-icon");
      if (heartBtn) {
        heartBtn.onclick = function (e) {
          e.stopPropagation();
          toggleFavorite(item);
        };
      }

      card.onclick = function () {
        playItem(realIndex);
      };

      galleryCards.appendChild(card);
    }

    renderDots();
  }

  function renderDots() {
    if (!galleryDots) return;
    galleryDots.innerHTML = "";

    items.forEach(function (_, idx) {
      const dot = document.createElement("button");
      dot.className = "g-dot" + (idx === startIndex ? " active" : "");
      dot.onclick = function () {
        startIndex = idx;
        renderCards();
      };
      galleryDots.appendChild(dot);
    });
  }

  function playItem(index) {
    const item = items[index];
    if (!item) return;

    openLyricsPanel(index);

    if (activeTrackIndex === index && !audio.paused) {
      audio.pause();
      if (nowPlayingText) nowPlayingText.textContent = "Paused: " + item.title;
      return;
    }

    activeTrackIndex = index;
    audio.src = item.audio;
    audio.currentTime = 0;
    audio.play().then(function () {
      if (nowPlayingText) nowPlayingText.textContent = "Playing: " + item.title;
    }).catch(function () {
      if (nowPlayingText) nowPlayingText.textContent = "Check audio file: " + item.audio;
    });

    renderCards();
  }

  audio.addEventListener("timeupdate", function () {
    if (activeTrackIndex === -1 || !panelLyricsList) return;
    const lyrics = items[activeTrackIndex].lyrics;
    if (!lyrics || !lyrics.length) return;

    let activeLine = 0;
    for (let i = 0; i < lyrics.length; i++) {
      if (audio.currentTime >= lyrics[i].time) {
        activeLine = i;
      }
    }

    const lines = panelLyricsList.querySelectorAll("p");
    lines.forEach(function (p, idx) {
      p.classList.toggle("active-line", idx === activeLine);
    });
  });

  if (togglePlayBtn) {
    togglePlayBtn.onclick = function () {
      if (activeTrackIndex === -1) {
        playItem(0);
        return;
      }
      if (audio.paused) {
        audio.play().catch(function () {});
        if (nowPlayingText) nowPlayingText.textContent = "Playing: " + items[activeTrackIndex].title;
      } else {
        audio.pause();
        if (nowPlayingText) nowPlayingText.textContent = "Paused: " + items[activeTrackIndex].title;
      }
    };
  }

  if (gNextBtn) {
    gNextBtn.onclick = function () {
      startIndex = (startIndex + 1) % items.length;
      renderCards();
    };
  }

  if (gPrevBtn) {
    gPrevBtn.onclick = function () {
      startIndex = (startIndex - 1 + items.length) % items.length;
      renderCards();
    };
  }

  renderCards();
});
