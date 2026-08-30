(function () {
  "use strict";

  const STORAGE_KEY = "cca-foundations-flashcards-v1";

  const domainSelect = document.getElementById("domain-select");
  const unknownOnlyToggle = document.getElementById("unknown-only");
  const shuffleBtn = document.getElementById("shuffle-btn");
  const resetBtn = document.getElementById("reset-btn");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const cardEl = document.getElementById("card");
  const frontTermEl = document.getElementById("front-term");
  const backDetailEl = document.getElementById("back-detail");
  const frontTagEl = document.getElementById("front-domain-tag");
  const backTagEl = document.getElementById("back-domain-tag");
  const positionLabel = document.getElementById("position-label");
  const knownLabel = document.getElementById("known-label");
  const progressFill = document.getElementById("progress-fill");
  const deckEmpty = document.getElementById("deck-empty");
  const showAllBtn = document.getElementById("show-all-btn");
  const markKnownBtn = document.getElementById("mark-known");
  const markReviewBtn = document.getElementById("mark-review");

  const domainById = Object.fromEntries(DOMAINS.map((d) => [d.id, d]));

  CARDS.forEach((c, i) => {
    c.id = c.domain + "-" + i;
  });

  let state = loadState();

  let order = CARDS.map((_, i) => i);
  if (state.order && state.order.length === CARDS.length) {
    order = state.order;
  }

  let currentIndex = state.currentIndex || 0;
  let filterDomain = state.filterDomain || "all";
  let hideKnown = !!state.hideKnown;
  let known = new Set(state.known || []);
  let isFlipped = false;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          order,
          currentIndex,
          filterDomain,
          hideKnown,
          known: Array.from(known),
        })
      );
    } catch (e) {
      /* ignore quota errors */
    }
  }

  function populateDomainSelect() {
    domainSelect.innerHTML = "";
    const allOpt = document.createElement("option");
    allOpt.value = "all";
    allOpt.textContent = "All domains";
    domainSelect.appendChild(allOpt);
    DOMAINS.forEach((d) => {
      const opt = document.createElement("option");
      opt.value = d.id;
      opt.textContent = `${d.name} (${d.weight}%)`;
      domainSelect.appendChild(opt);
    });
    domainSelect.value = filterDomain;
  }

  function getVisibleIndices() {
    return order.filter((i) => {
      const c = CARDS[i];
      if (filterDomain !== "all" && c.domain !== filterDomain) return false;
      if (hideKnown && known.has(c.id)) return false;
      return true;
    });
  }

  function clampIndex() {
    const visible = getVisibleIndices();
    if (currentIndex >= visible.length) currentIndex = Math.max(0, visible.length - 1);
    if (currentIndex < 0) currentIndex = 0;
  }

  function render() {
    const visible = getVisibleIndices();
    clampIndex();

    if (visible.length === 0) {
      deckEmpty.hidden = false;
      cardEl.style.display = "none";
      prevBtn.disabled = true;
      nextBtn.disabled = true;
      positionLabel.textContent = "0 of 0";
      updateKnownLabel();
      progressFill.style.width = "0%";
      return;
    }

    deckEmpty.hidden = true;
    cardEl.style.display = "";

    const cardIdx = visible[currentIndex];
    const card = CARDS[cardIdx];
    const domain = domainById[card.domain];

    frontTermEl.textContent = card.term;
    backDetailEl.textContent = card.detail;
    [frontTagEl, backTagEl].forEach((tag) => {
      tag.textContent = domain.name;
      tag.style.background = domain.color;
    });

    setFlipped(false);

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === visible.length - 1;

    positionLabel.textContent = `Card ${currentIndex + 1} of ${visible.length}`;
    updateKnownLabel();

    const pct = ((currentIndex + 1) / visible.length) * 100;
    progressFill.style.width = pct + "%";

    markKnownBtn.classList.toggle("active", known.has(card.id));

    saveState();
  }

  function updateKnownLabel() {
    const scoped =
      filterDomain === "all" ? CARDS : CARDS.filter((c) => c.domain === filterDomain);
    const knownCount = scoped.filter((c) => known.has(c.id)).length;
    knownLabel.textContent = `Known ${knownCount}/${scoped.length}`;
  }

  function setFlipped(flipped) {
    isFlipped = flipped;
    cardEl.classList.toggle("flipped", flipped);
  }

  function goNext() {
    const visible = getVisibleIndices();
    if (currentIndex < visible.length - 1) {
      currentIndex++;
      render();
    }
  }

  function goPrev() {
    if (currentIndex > 0) {
      currentIndex--;
      render();
    }
  }

  function shuffleDeck() {
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    currentIndex = 0;
    render();
  }

  function resetProgress() {
    known = new Set();
    currentIndex = 0;
    order = CARDS.map((_, i) => i);
    render();
  }

  function currentCard() {
    const visible = getVisibleIndices();
    if (!visible.length) return null;
    return CARDS[visible[currentIndex]];
  }

  function markCurrent(isKnown) {
    const card = currentCard();
    if (!card) return;
    if (isKnown) {
      known.add(card.id);
    } else {
      known.delete(card.id);
    }
    if (isKnown && hideKnown) {
      render();
    } else {
      updateKnownLabel();
      markKnownBtn.classList.toggle("active", known.has(card.id));
      saveState();
    }
  }

  cardEl.addEventListener("click", () => setFlipped(!isFlipped));
  cardEl.addEventListener("keydown", (e) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      setFlipped(!isFlipped);
    }
  });

  prevBtn.addEventListener("click", goPrev);
  nextBtn.addEventListener("click", goNext);
  shuffleBtn.addEventListener("click", shuffleDeck);
  resetBtn.addEventListener("click", () => {
    if (confirm("Reset all progress (known cards, order, position)?")) {
      resetProgress();
    }
  });
  showAllBtn.addEventListener("click", () => {
    unknownOnlyToggle.checked = false;
    hideKnown = false;
    currentIndex = 0;
    render();
  });

  domainSelect.addEventListener("change", () => {
    filterDomain = domainSelect.value;
    currentIndex = 0;
    render();
  });

  unknownOnlyToggle.addEventListener("change", () => {
    hideKnown = unknownOnlyToggle.checked;
    currentIndex = 0;
    render();
  });

  markKnownBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    markCurrent(true);
  });
  markReviewBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    markCurrent(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "SELECT") return;
    switch (e.key) {
      case "ArrowRight":
        goNext();
        break;
      case "ArrowLeft":
        goPrev();
        break;
      case "s":
      case "S":
        shuffleDeck();
        break;
      case "k":
      case "K":
        markCurrent(true);
        break;
      case "u":
      case "U":
        markCurrent(false);
        break;
    }
  });

  unknownOnlyToggle.checked = hideKnown;
  populateDomainSelect();
  render();
})();
