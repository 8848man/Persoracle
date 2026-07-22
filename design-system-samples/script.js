const tabs = document.querySelectorAll(".tab-button");
const panels = document.querySelectorAll(".concept-panel");
const dialog = document.querySelector("#sampleDialog");
const dialogTitle = document.querySelector("#dialogTitle");
const dialogCopy = document.querySelector("#dialogCopy");
const dialogKicker = document.querySelector(".dialog-kicker");

const dialogContent = {
  lab: {
    kicker: "Signal Lab",
    title: "Skeptical CTO profile",
    copy: "This dialog uses a clean research-review style: restrained motion, explicit evidence, and a compact decision model."
  },
  theatre: {
    kicker: "Persona Theatre",
    title: "Panel script preview",
    copy: "This dialog uses a staged editorial style: bold contrast, ticket-like persona blocks, and a more dramatic confirmation surface."
  },
  atlas: {
    kicker: "Decision Atlas",
    title: "Evidence source inspector",
    copy: "This dialog uses a product-ops style: wider surface, denser evidence framing, and dashboard-friendly action placement."
  }
};

const results = {
  lab: {
    title: "Validation signal ready",
    items: [
      ["Startup CTO", "Weak yes"],
      ["Working Mom", "Unsure"],
      ["College Student", "Weak no"]
    ]
  },
  theatre: {
    title: "Panel voices separated",
    items: [
      ["CTO objection", "Integration risk"],
      ["Parent trigger", "Time saved"],
      ["Student blocker", "Price proof"]
    ]
  },
  atlas: {
    title: "Insight map generated",
    items: [
      ["High impact", "Trust proof"],
      ["Medium impact", "Pricing page"],
      ["Open unknown", "Competitor delta"]
    ]
  }
};

const canvases = [...document.querySelectorAll(".scene-canvas")].map((canvas) => ({
  canvas,
  ctx: canvas.getContext("2d"),
  scene: canvas.dataset.scene,
  points: []
}));

let motionPaused = false;

function setTheme(name) {
  document.body.classList.remove("theme-lab", "theme-theatre", "theme-atlas");
  document.body.classList.add(`theme-${name}`);
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.target;
    tabs.forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });
    panels.forEach((panel) => {
      panel.classList.toggle("is-active", panel.dataset.concept === target);
    });
    setTheme(target);
    resizeCanvases();
  });
});

document.querySelectorAll(".open-dialog").forEach((button) => {
  button.addEventListener("click", () => {
    const content = dialogContent[button.dataset.dialog];
    dialogKicker.textContent = content.kicker;
    dialogTitle.textContent = content.title;
    dialogCopy.textContent = content.copy;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  });
});

document.querySelectorAll(".toggle-motion").forEach((button) => {
  button.addEventListener("click", () => {
    motionPaused = !motionPaused;
    document.body.classList.toggle("motion-paused", motionPaused);
    button.querySelector("span").textContent = motionPaused ? ">" : "||";
  });
});

document.querySelectorAll(".run-demo").forEach((button) => {
  button.addEventListener("click", () => runDemo(button.dataset.sample, button));
});

function runDemo(sample, button) {
  const panel = document.querySelector(`[data-concept="${sample}"]`);
  const progress = panel.querySelector(".progress-track");
  const fill = progress.querySelector("span");
  const copy = panel.querySelector(".progress-copy");
  const zone = panel.querySelector(`.async-zone[data-zone="${sample}"]`);
  const meter = button.querySelector(".button-meter");

  button.disabled = true;
  button.setAttribute("aria-busy", "true");
  zone.innerHTML = skeletonMarkup(sample);

  let value = 0;
  const stages = ["Queuing Personas", "Building context", "Running validation", "Extracting insight"];
  copy.textContent = stages[0];
  progress.setAttribute("aria-valuenow", "0");
  fill.style.width = "0%";
  meter.style.width = "0%";

  const timer = window.setInterval(() => {
    value = Math.min(100, value + 8 + Math.round(Math.random() * 9));
    const stage = Math.min(stages.length - 1, Math.floor(value / 28));
    fill.style.width = `${value}%`;
    meter.style.width = `${value}%`;
    progress.setAttribute("aria-valuenow", String(value));
    copy.textContent = value < 100 ? stages[stage] : "Evidence ready.";

    if (value >= 100) {
      window.clearInterval(timer);
      window.setTimeout(() => {
        zone.innerHTML = resultMarkup(sample);
        button.disabled = false;
        button.removeAttribute("aria-busy");
        meter.style.width = "0%";
      }, 260);
    }
  }, 190);
}

function skeletonMarkup(sample) {
  const row = sample === "theatre" ? "" : '<div class="skeleton-row"><span></span><span></span><span></span></div>';
  return `
    <div class="skeleton-block wide"></div>
    ${row}
    <div class="skeleton-block"></div>
    <div class="skeleton-list"><span></span><span></span><span></span></div>
  `;
}

function resultMarkup(sample) {
  const data = results[sample];
  const items = data.items
    .map(([label, value]) => `<li><span>${label}</span><strong>${value}</strong></li>`)
    .join("");
  return `
    <div class="async-result">
      <h3 class="result-title">${data.title}</h3>
      <ul class="result-list">${items}</ul>
    </div>
  `;
}

function resizeCanvases() {
  canvases.forEach((entry) => {
    const rect = entry.canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    entry.canvas.width = Math.max(1, Math.floor(rect.width * ratio));
    entry.canvas.height = Math.max(1, Math.floor(rect.height * ratio));
    entry.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    entry.points = createPoints(rect.width, rect.height, entry.scene);
  });
}

function createPoints(width, height, scene) {
  const count = scene === "atlas" ? 54 : scene === "theatre" ? 38 : 48;
  return Array.from({ length: count }, (_, index) => ({
    x: (index * 97) % width,
    y: 40 + ((index * 53) % Math.max(120, height - 80)),
    vx: ((index % 5) - 2) * 0.14,
    vy: ((index % 7) - 3) * 0.12,
    r: 2 + (index % 4)
  }));
}

function drawLab(ctx, width, height, points, time) {
  ctx.fillStyle = "#101613";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "rgba(244, 197, 66, 0.28)";
  ctx.lineWidth = 1;
  for (let x = 0; x < width; x += 58) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x - 140, height);
    ctx.stroke();
  }
  drawNetwork(ctx, points, "#74dccb", "#f4c542");
  const scanY = (time * 0.06) % height;
  ctx.fillStyle = "rgba(8, 127, 111, 0.22)";
  ctx.fillRect(0, scanY, width, 42);
}

function drawTheatre(ctx, width, height, points, time) {
  ctx.fillStyle = "#1b1210";
  ctx.fillRect(0, 0, width, height);
  for (let i = 0; i < 7; i += 1) {
    const x = ((time * 0.025 + i * 160) % (width + 160)) - 80;
    ctx.fillStyle = i % 2 === 0 ? "rgba(193, 59, 53, 0.42)" : "rgba(0, 123, 131, 0.36)";
    ctx.fillRect(x, 0, 54, height);
  }
  drawNetwork(ctx, points, "#f2d057", "#fffaf1");
}

function drawAtlas(ctx, width, height, points, time) {
  ctx.fillStyle = "#111417";
  ctx.fillRect(0, 0, width, height);
  const cell = 46;
  for (let y = 0; y < height; y += cell) {
    for (let x = 0; x < width; x += cell) {
      const level = ((x / cell + y / cell + Math.floor(time * 0.01)) % 5) / 5;
      ctx.fillStyle = `rgba(91, 112, 183, ${0.06 + level * 0.16})`;
      ctx.fillRect(x + 1, y + 1, cell - 3, cell - 3);
    }
  }
  drawNetwork(ctx, points, "#78c4a5", "#d9b648");
}

function drawNetwork(ctx, points, color, accent) {
  points.forEach((point, index) => {
    point.x += point.vx;
    point.y += point.vy;
    const width = ctx.canvas.clientWidth;
    const height = ctx.canvas.clientHeight;
    if (point.x < 0 || point.x > width) point.vx *= -1;
    if (point.y < 0 || point.y > height) point.vy *= -1;

    for (let j = index + 1; j < points.length; j += 1) {
      const other = points[j];
      const dx = point.x - other.x;
      const dy = point.y - other.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 145) {
        ctx.strokeStyle = `rgba(255,255,255,${0.16 - dist / 1100})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(point.x, point.y);
        ctx.lineTo(other.x, other.y);
        ctx.stroke();
      }
    }

    ctx.fillStyle = index % 6 === 0 ? accent : color;
    ctx.beginPath();
    ctx.arc(point.x, point.y, point.r, 0, Math.PI * 2);
    ctx.fill();
  });
}

function animate(time) {
  if (!motionPaused) {
    canvases.forEach((entry) => {
      const rect = entry.canvas.getBoundingClientRect();
      if (entry.scene === "lab") drawLab(entry.ctx, rect.width, rect.height, entry.points, time);
      if (entry.scene === "theatre") drawTheatre(entry.ctx, rect.width, rect.height, entry.points, time);
      if (entry.scene === "atlas") drawAtlas(entry.ctx, rect.width, rect.height, entry.points, time);
    });
  }
  window.requestAnimationFrame(animate);
}

window.addEventListener("resize", resizeCanvases);
resizeCanvases();
animate(0);
