 window.addEventListener("DOMContentLoaded", function () {
  const channels = [
    {
      id: "spacetoon",
      name: "Spacetoon",
      badge: "2000",
      tag: "كواكب",
      image: "../images/spacetoon.jpg",
      brief: "قناة شباب المستقبل العربية وتقسيم الأعمال حسب الكواكب.",
      history: "انطلقت سبيستون عام 2000 وقدمت تجربة فريدة بتقسيم محتواها إلى كواكب مثل أكشن، مغامرات، زمردة، رياضة، وبون بون مع شارات بداية عربية راسخة.",
      segments: ["كوكب أكشن ومغامرات", "كوكب زمردة للفتيات", "شارات البداية والفقرات الغنائية"]
    },
    {
      id: "mbc3",
      name: "MBC3",
      badge: "2004",
      tag: "أطفال",
      image: "../images/MBC3.png",
      brief: "برامج كرتونية ومقدمون عرب تفاعليون للأطفال والناشئة.",
      history: "بدأت MBC3 بثها عام 2004 وجمعت بين المسلسلات الكرتونية العالمية والبرامج التفاعلية المحلية التي قدمها مذيعون محبوبون.",
      segments: ["الجاسوسات", "توالا وتراي", "نيجاكو", "pj masks"]
    },
    {
      id: "cartoonnetwork",
      name: "Cartoon Network",
      badge: "2010",
      tag: "أكشن و كوميديا",
      image: "../images/cartoonnetwork.png",
      brief: "أعمال رسوم متحركة كوميدية ومغامرات شيقة مدبلجة للعربية.",
      history: "انطلقت كرتون نتورك بالعربية عام 2010 وقدمت مزيجاً متنوعاً من مسلسلات الكوميديا والأكشن والمغامرات التي أحبها جيل كامل من المشاهدين.",
      segments: ["بن تن (Ben 10)", "عالم غامبول المدهش", "فتيات القوة", "وقت المغامرة"]
    },
    {
      id: "majid",
      name: "قناة ماجد",
      badge: "2015",
      tag: "أسرة وأطفال",
      image: "../images/majid.png",
      brief: "قناة عائلية عربية مستوحاة من مجلة ماجد الشهيرة للأطفال والناشئة.",
      history: "انطلقت قناة ماجد عام 2015 امتداداً لمجلة ماجد العريقة لتقدم محتوى عربياً يجمع بين المغامرات والكوميديا والقيم العائلية الأصيلة.",
      segments: ["منصور", "كسلان جداً", "أمونة", "فطين"]
    }
  ];

  const cardsGrid = document.getElementById("cardsGrid");
  const dotsContainer = document.getElementById("dotsContainer");
  const prevBtn = document.getElementById("preBtn") || document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const detailsPanel = document.getElementById("detailsPanel");
  const detailTitle = document.getElementById("detailTitle");
  const detailHistory = document.getElementById("detailHistory");
  const segmentsList = document.getElementById("segmentsList") || document.getElementById("detailSegments");
  const closeDetailsBtn = document.getElementById("closeDetailsBtn");

  let currentPage = 0;
  const perPage = 3;

  function openChannel(index) {
    const channel = channels[index];
    if (!channel) return;

    if (detailTitle) detailTitle.textContent = channel.name;
    if (detailHistory) detailHistory.textContent = channel.history;

    if (segmentsList) {
      segmentsList.innerHTML = "";
      channel.segments.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = item;
        segmentsList.appendChild(li);
      });
    }

    if (detailsPanel) {
      detailsPanel.classList.add("open");
      detailsPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function showDots() {
    if (!dotsContainer) return;

    dotsContainer.style.display = "flex";
    dotsContainer.innerHTML = "";
    const pagesCount = Math.ceil(channels.length / perPage);

    for (let i = 0; i < pagesCount; i++) {
      const dot = document.createElement("button");
      dot.className = i === currentPage ? "dot active" : "dot";
      dot.onclick = function () {
        currentPage = i;
        showChannels();
      };
      dotsContainer.appendChild(dot);
    }
  }

  function showChannels() {
    if (!cardsGrid) return;

    const list = channels.slice(currentPage * perPage, currentPage * perPage + perPage);
    cardsGrid.innerHTML = "";

    list.forEach(function (channel) {
      const realIndex = channels.indexOf(channel);
      const card = document.createElement("article");
      card.className = "channel-card";
      card.onclick = function () {
        openChannel(realIndex);
      };

      card.innerHTML = `
        <div class="card-frame">
          <img src="${channel.image}" alt="${channel.name}">
        </div>
        <div class="card-body">
          <div class="badges">
            <span class="badge">${channel.badge}</span>
            <span class="badge channel-tag">${channel.tag}</span>
          </div>
          <h2 class="channel-name">${channel.name}</h2>
          <p class="channel-brief">${channel.brief}</p>
          <span class="read-more-link">التاريخ والفقرات ❯</span>
        </div>
      `;

      cardsGrid.appendChild(card);
    });

    showDots();
  }

  if (nextBtn) {
    nextBtn.onclick = function () {
      const pagesCount = Math.ceil(channels.length / perPage);
      currentPage = (currentPage + 1) % pagesCount;
      showChannels();
    };
  }

  if (prevBtn) {
    prevBtn.onclick = function () {
      const pagesCount = Math.ceil(channels.length / perPage);
      currentPage = (currentPage - 1 + pagesCount) % pagesCount;
      showChannels();
    };
  }

  if (closeDetailsBtn) {
    closeDetailsBtn.onclick = function () {
      if (detailsPanel) detailsPanel.classList.remove("open");
    };
  }

  showChannels();
});