window.addEventListener("DOMContentLoaded", function () {
  const form =
    document.getElementById("suggestForm") ||
    document.querySelector("form");

  if (!form) return;

  const titleInput =
    document.getElementById("cartoonTitle") ||
    document.getElementById("title") ||
    form.querySelector('input[name="title"]');

  const channelInput =
    document.getElementById("channel") ||
    document.getElementById("cartoonChannel") ||
    form.querySelector('input[name="channel"], select[name="channel"]');

  const yearInput =
    document.getElementById("year") ||
    document.getElementById("releaseYear") ||
    form.querySelector('input[name="year"]');

  const notesInput =
    document.getElementById("notes") ||
    document.getElementById("reason") ||
    form.querySelector("textarea");

  const statusEl =
    document.getElementById("suggestStatus") ||
    document.getElementById("statusMsg");

  const listEl =
    document.getElementById("suggestionsList") ||
    document.getElementById("mySuggestions");

  function safeParse(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function getSuggestionsKey() {
    if (typeof scopedKey === "function") {
      return scopedKey("cartoonSuggestions");
    }
    const user = safeParse(localStorage.getItem("currentUser"), null);
    const id =
      (user && (user.email || user.id || user.username || user.name)) || "guest";
    const scope = String(id).trim().toLowerCase().replace(/[^a-z0-9._-]/g, "_");
    return `genz_${scope}_cartoonSuggestions`;
  }

  function getSuggestions() {
    const key = getSuggestionsKey();
    const list = safeParse(localStorage.getItem(key), []);
    return Array.isArray(list) ? list : [];
  }

  function saveSuggestions(list) {
    localStorage.setItem(getSuggestionsKey(), JSON.stringify(list));
  }

  function showStatus(msg, isError = false) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.style.color = isError ? "#d9534f" : "#198754";
  }

  function renderSuggestions() {
    if (!listEl) return;
    const items = getSuggestions();
    listEl.innerHTML = "";

    if (!items.length) {
      listEl.innerHTML = "<p>No suggestions submitted yet.</p>";
      return;
    }

    items.forEach((item, index) => {
      const card = document.createElement("div");
      card.className = "suggestion-card";

      const meta = [item.channel, item.year].filter(Boolean).join(" • ");

      card.innerHTML = `
        <h4>${escapeHtml(item.title)}</h4>
        ${meta ? `<small>${escapeHtml(meta)}</small>` : ""}
        ${item.notes ? `<p>${escapeHtml(item.notes)}</p>` : ""}
        <button type="button" class="delete-suggestion-btn" data-index="${index}">Remove</button>
      `;

      card
        .querySelector(".delete-suggestion-btn")
        .addEventListener("click", function () {
          const updated = getSuggestions();
          updated.splice(index, 1);
          saveSuggestions(updated);
          renderSuggestions();
        });

      listEl.appendChild(card);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = titleInput ? titleInput.value.trim() : "";
    const channel = channelInput ? channelInput.value.trim() : "";
    const year = yearInput ? yearInput.value.trim() : "";
    const notes = notesInput ? notesInput.value.trim() : "";

    if (!title) {
      showStatus("Please enter a cartoon title.", true);
      return;
    }

    const user = safeParse(localStorage.getItem("currentUser"), null);
    const suggestions = getSuggestions();

    suggestions.unshift({
      id: Date.now(),
      title,
      channel,
      year,
      notes,
      submittedBy: (user && (user.email || user.name)) || "Guest",
      createdAt: new Date().toISOString()
    });

    saveSuggestions(suggestions);
    form.reset();
    showStatus("Your suggestion has been saved to your account!");
    renderSuggestions();
  });

  renderSuggestions();
});