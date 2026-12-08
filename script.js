(() => {
  const slides = [...document.querySelectorAll(".slide")];
  const dots = document.getElementById("slide-dots");
  const previous = document.getElementById("prev-slide");
  const next = document.getElementById("next-slide");
  const currentNumber = document.getElementById("current-number");
  const progress = document.getElementById("progress-fill");
  const humanTemplate = document.getElementById("human-avatar-template");
  const monsterTypes = ["🐲", "🐺", "🦖", "🦇", "🐉", "🦈", "🦂", "🐙", "🦍", "🐊"];
  let current = 0;

  slides.forEach((slide, index) => {
    const human = humanTemplate.content.firstElementChild.cloneNode(true);
    slide.append(human);

    const beast = document.createElement("span");
    beast.className = "slide-beast";
    beast.setAttribute("aria-hidden", "true");
    beast.textContent = monsterTypes[index % monsterTypes.length];
    slide.append(beast);

    for (let spiderIndex = 0; spiderIndex < 8; spiderIndex++) {
      const spider = document.createElement("span");
      spider.className = "slide-spider";
      spider.setAttribute("aria-hidden", "true");
      spider.textContent = "🕷️";
      spider.style.setProperty("--spider-delay", `${-spiderIndex * 4}s`);
      spider.style.setProperty("--spider-lane", `${42 + (spiderIndex % 3) * 12}px`);
      slide.append(spider);
    }

    const dot = document.createElement("button");
    dot.className = "slide-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Buka halaman ${index + 1}`);
    dot.addEventListener("click", () => showSlide(index));
    dots.append(dot);
  });
  const dotButtons = [...dots.children];
  document.getElementById("total-number").textContent = String(slides.length).padStart(2, "0");

  function showSlide(index) {
    current = Math.max(0, Math.min(index, slides.length - 1));
    slides.forEach((slide, i) => {
      slide.hidden = i !== current;
      slide.classList.toggle("active", i === current);
    });
    dotButtons.forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
      if (i === current) dot.setAttribute("aria-current", "step");
      else dot.removeAttribute("aria-current");
    });
    currentNumber.textContent = String(current + 1).padStart(2, "0");
    progress.style.width = `${((current + 1) / slides.length) * 100}%`;
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    history.replaceState(null, "", `#slide-${current + 1}`);
  }

  previous.addEventListener("click", () => showSlide(current - 1));
  next.addEventListener("click", () => showSlide(current + 1));
  document.querySelectorAll("[data-go]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      showSlide(Number(link.dataset.go));
    });
  });
  document.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
      event.preventDefault();
      showSlide(current + 1);
    } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
      event.preventDefault();
      showSlide(current - 1);
    } else if (event.key.toLowerCase() === "f") {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    } else if (event.key === "Home") showSlide(0);
    else if (event.key === "End") showSlide(slides.length - 1);
  });

  const startAt = Number(location.hash.match(/^#slide-(\d+)$/)?.[1] || 1) - 1;
  showSlide(startAt);
})();
