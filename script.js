/* ==========================================================
   Sajid Khan · portfolio
   Content lives in the DATA section; the page renders from it.
   ========================================================== */
"use strict";

const GH_USER = "sajidkhan-DevOps";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const icon = (name, file = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-${file}.svg`;

/* ---------------- DATA ---------------- */
const projects = [
  {
    emoji: "🏗️",
    title: "Azure Landing Zone",
    repo: "azure-landing-zone",
    workflow: "terraform.yml",
    desc: "A hub-and-spoke Azure foundation written as reusable Terraform modules, with a pipeline that blocks insecure changes.",
    points: [
      "Hub + dev/prod spoke VNets with two-way peering and deny-by-default NSGs",
      "Azure Policy: allowed regions, required and inherited tags",
      "RBAC role map, Log Analytics and activity-log diagnostics",
      "CI: fmt, validate, tflint, Checkov (SARIF) → OIDC plan → approval-gated apply",
    ],
    tags: ["Terraform", "Azure Policy", "RBAC", "GitHub Actions", "Checkov", "OIDC"],
  },
  {
    emoji: "☸️",
    title: "AKS Multi-Environment Platform",
    repo: "azure-aks-multi-env",
    workflow: "ci.yml",
    desc: "Dev and prod AKS clusters from one Terraform module, and a FastAPI service shipped through a gated pipeline.",
    points: [
      "Entra ID RBAC, local accounts off, workload identity, autoscaling",
      "ACR pull through managed identity, so no registry password exists",
      "Kustomize overlays, HPA, NetworkPolicy, non-root read-only containers",
      "Trivy image scan gate → push to ACR → auto deploy dev → approved prod",
    ],
    tags: ["AKS", "ACR", "Terraform", "Kustomize", "Docker", "Trivy", "FastAPI"],
  },
  {
    emoji: "🤖",
    title: "LinkedIn Auto-Post Agent",
    repo: "linkedin-autopost",
    workflow: "ci.yml",
    desc: "An agent that writes, designs and publishes a LinkedIn post every day, running at zero cost on GitHub Actions.",
    points: [
      "Gemini API writes the post from a topic queue, with model fallback",
      "Playwright renders an HTML infographic to PNG for each post",
      "Publishes through the LinkedIn REST API on a cron schedule",
      "State committed back to the repo; secrets only in Actions secrets",
    ],
    tags: ["Python", "Gemini API", "Playwright", "GitHub Actions", "Cron"],
  },
  {
    emoji: "🗣️",
    title: "Talk2Fluent",
    live: "https://talk2fluent.com",
    desc: "A free spoken-English platform where learners practise with each other on real-time voice calls.",
    points: [
      "Fully serverless on Cloudflare's free tier",
      "Workers for the API, D1 for data, Durable Objects for live call rooms",
      "Built with Astro and TypeScript",
    ],
    tags: ["Cloudflare Workers", "D1", "Durable Objects", "Astro", "TypeScript"],
  },
];

const skills = [
  { group: "cloud", items: [["Microsoft Azure", icon("azure")], ["AKS"], ["ACR"], ["VNet / NSG"], ["Azure Policy"], ["Azure CLI"], ["Cloudflare", icon("cloudflare")]] },
  { group: "iac", items: [["Terraform", icon("terraform")], ["Modules"], ["Remote state"], ["tflint"]] },
  { group: "ci_cd", items: [["GitHub Actions", icon("githubactions")], ["Azure DevOps", icon("azuredevops")], ["YAML pipelines"], ["OIDC"]] },
  { group: "containers", items: [["Docker", icon("docker")], ["Docker Compose"], ["Kubernetes", icon("kubernetes", "plain")], ["Kustomize"]] },
  { group: "devsecops", items: [["Checkov"], ["Trivy"], ["RBAC"], ["UFW"], ["SSL/TLS"], ["Nginx", icon("nginx")]] },
  { group: "code_and_ops", items: [["Linux", icon("linux")], ["Bash", icon("bash")], ["Python", icon("python")], ["PowerShell", icon("powershell")], ["PostgreSQL", icon("postgresql")], ["Redis", icon("redis")], ["Git", icon("git")]] },
];

const timeline = [
  {
    hash: "a1f9c2e", when: "Feb 2026 to present",
    title: "DevOps Engineer Intern", org: "DevOps Insiders",
    points: [
      "Provision Azure resources (resource groups, VNets, NSGs, VMs, storage, AKS, ACR) with Terraform and Azure CLI, using reusable modules and remote state",
      "Set up an Azure DevOps organization with Repos, Boards and multi-stage YAML pipelines, with secrets kept in service connections and variable groups",
      "Containerize apps with Docker, push to ACR and deploy to AKS, with every change going through pull requests",
    ],
  },
  {
    hash: "7c04b1d", when: "ongoing",
    title: "Production & DevOps", org: "HungryKart",
    points: [
      "Run the production server: Docker Compose, Nginx, UFW, rate limits and security headers",
      "Handle backend and admin releases and git-based rollbacks as a separate deploy user",
      "Build admin features end to end, like the pricing engine and delivery pricing",
      "Ship signed Android release builds of the Flutter apps to the Play Store",
    ],
  },
  {
    hash: "3e8d5a0", when: "final year · 2027",
    title: "Bachelor of Computer Applications", org: "Integral University, Lucknow",
    points: ["Programming, databases and systems, applied every day to cloud and automation work"],
  },
];

const marquee = [
  ["Azure", icon("azure")], ["Terraform", icon("terraform")], ["Kubernetes", icon("kubernetes", "plain")],
  ["Docker", icon("docker")], ["GitHub Actions", icon("githubactions")], ["Azure DevOps", icon("azuredevops")],
  ["Linux", icon("linux")], ["Nginx", icon("nginx")], ["Python", icon("python")], ["PostgreSQL", icon("postgresql")],
  ["Redis", icon("redis")], ["Cloudflare", icon("cloudflare")], ["Bash", icon("bash")], ["Git", icon("git")],
];

const stages = [
  { name: "commit", note: "push or PR to main", svg: '<circle cx="12" cy="12" r="4"/><path d="M2 12h6M16 12h6"/>' },
  { name: "lint & test", note: "fmt · tflint · pytest", svg: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>' },
  { name: "security", note: "Checkov · Trivy · SARIF", svg: '<path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/><path d="M9 12l2 2 4-4"/>' },
  { name: "build", note: "image tagged with git SHA", svg: '<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>' },
  { name: "approve", note: "OIDC plan · reviewer gate", svg: '<rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>' },
  { name: "deploy", note: "AKS rollout · dev → prod", svg: '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2c.8-.8.8-2.2 0-3s-2.2-.8-3 0z"/><path d="M12 15l-3-3a22 22 0 0 1 2-4A13 13 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z"/>' },
];

const pipeLogs = [
  ["▸ on: push  branch: main  repo: azure-aks-multi-env", "t-c"],
  ["  terraform fmt -check -recursive        ok", ""],
  ["  tflint --recursive                     0 issues", ""],
  ["  pytest -q                              2 passed", "t-ok"],
  ["  checkov -d infra -d k8s                passed, 0 failed", "t-ok"],
  ["  trivy image demo-api:${sha}         no fixable CRITICAL", "t-ok"],
  ["  docker push acr/demo-api:${sha}     pushed", ""],
  ["  azure/login (OIDC)                     no stored secret", "t-c"],
  ["  environment: production                waiting for approval…", "t-w"],
  ["  kubectl rollout status deploy/demo-api successfully rolled out", "t-ok"],
];

const termScript = [
  { p: "deploy@prod:~$ ", c: "cd hungrykart && git pull" },
  { o: '<span class="t-d">Updating 4f1c2ab..9e07d31  Fast-forward</span>' },
  { p: "deploy@prod:~/hungrykart$ ", c: "docker compose up -d --build" },
  { o: '<span class="t-d">[+] Building backend, admin …</span>\n <span class="t-ok">✔</span> Container redis    <span class="t-ok">Running</span>\n <span class="t-ok">✔</span> Container backend  <span class="t-ok">Started</span>\n <span class="t-ok">✔</span> Container admin    <span class="t-ok">Started</span>' },
  { p: "deploy@prod:~/hungrykart$ ", c: "sudo ufw status | grep ALLOW" },
  { o: '80/tcp     <span class="t-ok">ALLOW</span>   Anywhere\n443/tcp    <span class="t-ok">ALLOW</span>   Anywhere' },
  { p: "deploy@prod:~/hungrykart$ ", c: "echo release ok" },
  { o: '<span class="t-ok">release ok ✓</span>' },
];

/* ---------------- RENDER ---------------- */
function renderProjects() {
  $("#projectGrid").innerHTML = projects.map(p => {
    const repo = p.repo ? `https://github.com/${GH_USER}/${p.repo}` : null;
    const badge = p.workflow
      ? `<a href="${repo}/actions" target="_blank" rel="noopener" aria-label="${p.title} CI status"><img class="proj-badge" loading="lazy" alt="CI status" src="${repo}/actions/workflows/${p.workflow}/badge.svg"></a>`
      : `<span class="tag-live"><span class="pulse"></span>live</span>`;
    const links = [
      repo && `<a href="${repo}" target="_blank" rel="noopener">source <span>↗</span></a>`,
      repo && p.workflow && `<a href="${repo}/actions" target="_blank" rel="noopener">pipeline runs <span>↗</span></a>`,
      p.live && `<a href="${p.live}" target="_blank" rel="noopener">live site <span>↗</span></a>`,
    ].filter(Boolean).join("");
    return `
      <article class="proj card glow reveal-up tilt-soft">
        <div class="proj-top"><span class="proj-icon" aria-hidden="true">${p.emoji}</span>${badge}</div>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <ul>${p.points.map(x => `<li>${x}</li>`).join("")}</ul>
        <div class="chips">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
        <div class="proj-links">${links}</div>
      </article>`;
  }).join("");
}

function chip([name, src]) {
  const img = src ? `<img src="${src}" alt="" loading="lazy" onerror="this.remove()">` : "";
  return `<span>${img}${name}</span>`;
}

function renderSkills() {
  $("#skillGrid").innerHTML = skills.map(s => `
    <div class="skill card glow reveal-up">
      <h3><b>resource</b> "${s.group}" {</h3>
      <div class="skill-list">${s.items.map(chip).join("")}</div>
    </div>`).join("");
}

function renderTimeline() {
  $("#timeline").innerHTML = timeline.map(t => `
    <li class="tl reveal-up">
      <div class="tl-hash">${t.hash} <span>· ${t.when}</span></div>
      <h3>${t.title}</h3>
      <div class="org">${t.org}</div>
      <ul>${t.points.map(x => `<li>${x}</li>`).join("")}</ul>
    </li>`).join("");
}

function renderMarquee() {
  const row = marquee.map(([n, src]) => `<span><img src="${src}" alt="" loading="lazy" onerror="this.remove()">${n}</span>`).join("");
  $("#marquee").innerHTML = row + row;
}

function renderStages() {
  $("#pipeStages").innerHTML = stages.map(s => `
    <li class="stage">
      <div class="stage-node"><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">${s.svg}</svg></div>
      <h4>${s.name}</h4><p>${s.note}</p>
    </li>`).join("");
}

/* ---------------- HERO TERMINAL ---------------- */
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function runTerminal() {
  const el = $("#term");
  if (reduceMotion) {
    el.innerHTML = termScript.map(l => l.p ? `<span class="t-p">${l.p}</span>${l.c}` : l.o).join("\n");
    return;
  }
  while (true) {
    el.innerHTML = "";
    for (const line of termScript) {
      if (line.p) {
        el.insertAdjacentHTML("beforeend", `<span class="t-p">${line.p}</span>`);
        const span = document.createElement("span");
        el.appendChild(span);
        const cur = document.createElement("span");
        cur.className = "cursor";
        el.appendChild(cur);
        for (const ch of line.c) { span.textContent += ch; await sleep(28 + Math.random() * 40); }
        await sleep(260);
        cur.remove();
        el.insertAdjacentHTML("beforeend", "\n");
      } else {
        await sleep(380);
        el.insertAdjacentHTML("beforeend", line.o + "\n");
      }
    }
    el.insertAdjacentHTML("beforeend", '<span class="t-p">deploy@prod:~/hungrykart$ </span><span class="cursor"></span>');
    await sleep(5200);
  }
}

/* ---------------- ROTATOR ---------------- */
function runRotator() {
  const words = ["runs production.", "scales on AKS.", "ships itself.", "stays secure."];
  const el = $("#rotator");
  let i = 0;
  if (reduceMotion) return;
  setInterval(() => {
    el.classList.add("out");
    setTimeout(() => { i = (i + 1) % words.length; el.textContent = words[i]; el.classList.remove("out"); }, 350);
  }, 2600);
}

/* ---------------- PIPELINE ANIMATION ---------------- */
function runPipeline() {
  const nodes = $$(".stage");
  const fill = $("#pipeFill"), packet = $("#packet"), log = $("#pipeLog");
  const sha = () => Math.random().toString(16).slice(2, 9);
  let started = false;

  const render = (count, s) => {
    log.innerHTML = pipeLogs.slice(0, count).map(([t, c]) => `<span class="${c}">${t.replace("${sha}", s)}</span>`).join("\n");
  };

  async function cycle() {
    while (true) {
      const s = sha();
      nodes.forEach(n => n.classList.remove("run", "done"));
      fill.style.width = "0%"; packet.style.left = "0%";
      render(1, s);
      const per = [1, 3, 5, 7, 9, 10];
      for (let i = 0; i < nodes.length; i++) {
        nodes[i].classList.add("run");
        const pct = (i / (nodes.length - 1)) * 100;
        fill.style.width = pct + "%"; packet.style.left = pct + "%";
        await sleep(i === 4 ? 1500 : 900);
        render(per[i], s);
        nodes[i].classList.replace("run", "done");
      }
      await sleep(3200);
    }
  }

  if (reduceMotion) {
    nodes.forEach(n => n.classList.add("done"));
    fill.style.width = "100%"; packet.style.left = "100%";
    render(pipeLogs.length, "9e07d31");
    return;
  }
  new IntersectionObserver((e, o) => {
    if (e[0].isIntersecting && !started) { started = true; cycle(); o.disconnect(); }
  }, { threshold: .3 }).observe($("#pipe"));
}

/* ---------------- COUNTERS ---------------- */
function runCounters() {
  const els = $$("[data-count]");
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.count;
      io.unobserve(el);
      if (reduceMotion || end === 0) { el.textContent = end; return; }
      const t0 = performance.now(), dur = 1400;
      const step = t => {
        const k = Math.min(1, (t - t0) / dur), ease = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(end * ease);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: .6 });
  els.forEach(el => io.observe(el));
}

/* ---------------- SCROLL REVEAL + NAV ---------------- */
function runReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: .12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal-up").forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 70}ms`; io.observe(el); });
}

function runNav() {
  const nav = $("#nav"), bar = $("#progress"), menu = $("#menu");
  const links = $$(".nav-links a");
  const sections = links.map(a => $(a.getAttribute("href")));
  const onScroll = () => {
    const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("scrolled", y > 20);
    bar.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    let current = -1;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * .35) current = i; });
    links.forEach((a, i) => a.classList.toggle("active", i === current));
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", open);
  });
  links.forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); menu.setAttribute("aria-expanded", false); }));
}

/* ---------------- SCRAMBLE HEADINGS ---------------- */
function runScramble() {
  if (reduceMotion) return;
  const chars = "!<>-_\\/[]{}=+*^?#01";
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target, final = el.textContent;
      let frame = 0;
      const total = final.length * 2 + 10;
      const tick = () => {
        el.textContent = final.split("").map((c, i) =>
          c === " " ? " " : frame > i * 2 + 8 ? c : chars[(Math.random() * chars.length) | 0]).join("");
        if (++frame <= total) requestAnimationFrame(tick); else el.textContent = final;
      };
      tick();
    });
  }, { threshold: .6 });
  $$(".scramble").forEach(el => io.observe(el));
}

/* ---------------- POINTER EFFECTS ---------------- */
function runPointer() {
  if (reduceMotion || !matchMedia("(hover:hover)").matches) return;
  document.addEventListener("pointermove", e => {
    const card = e.target.closest(".glow");
    if (card) {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - r.left}px`);
      card.style.setProperty("--y", `${e.clientY - r.top}px`);
    }
  }, { passive: true });

  $$(".magnetic").forEach(b => {
    b.addEventListener("pointermove", e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)`;
    });
    b.addEventListener("pointerleave", () => { b.style.transform = ""; });
  });

  const tilt = (el, max) => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(900px) rotateY(${x * max}deg) rotateX(${-y * max}deg)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  };
  $$(".tilt").forEach(el => tilt(el, 8));
}

/* ---------------- BACKGROUND CANVAS ---------------- */
function runBackground() {
  const c = $("#bg"), ctx = c.getContext("2d");
  let w, h, dpr, pts = [], mouse = { x: -999, y: -999 }, raf;
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr;
    const n = Math.round(Math.min(70, (innerWidth * innerHeight) / 22000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - .5) * .25 * dpr, vy: (Math.random() - .5) * .25 * dpr,
    }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    const g = ctx.createRadialGradient(w * .78, h * .12, 0, w * .78, h * .12, w * .55);
    g.addColorStop(0, "rgba(77,163,255,.10)"); g.addColorStop(1, "rgba(77,163,255,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    const g2 = ctx.createRadialGradient(w * .1, h * .9, 0, w * .1, h * .9, w * .5);
    g2.addColorStop(0, "rgba(92,242,176,.07)"); g2.addColorStop(1, "rgba(92,242,176,0)");
    ctx.fillStyle = g2; ctx.fillRect(0, 0, w, h);

    const max = 140 * dpr;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < max) {
          ctx.strokeStyle = `rgba(92,242,176,${(1 - d / max) * .16})`;
          ctx.lineWidth = dpr; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (md < max * 1.4) {
        ctx.strokeStyle = `rgba(77,163,255,${(1 - md / (max * 1.4)) * .35})`;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
      ctx.fillStyle = "rgba(160,200,230,.55)";
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.3 * dpr, 0, 7); ctx.fill();
    }
    raf = requestAnimationFrame(draw);
  };
  resize();
  addEventListener("resize", resize);
  addEventListener("pointermove", e => { mouse.x = e.clientX * dpr; mouse.y = e.clientY * dpr; }, { passive: true });
  if (reduceMotion) { draw(); cancelAnimationFrame(raf); return; }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(raf); else draw();
  });
  draw();
}

/* ---------------- GITHUB LIVE ---------------- */
const langColor = { Python: "#3572A5", HCL: "#844FBA", HTML: "#e34c26", JavaScript: "#f1e05a", TypeScript: "#3178c6", Shell: "#89e051", Dockerfile: "#384d54", CSS: "#563d7c" };
const ago = d => {
  const s = (Date.now() - new Date(d)) / 1000;
  for (const [u, n] of [["year", 31536000], ["month", 2592000], ["day", 86400], ["hour", 3600], ["minute", 60]])
    if (s >= n) { const v = Math.floor(s / n); return `${v} ${u}${v > 1 ? "s" : ""} ago`; }
  return "just now";
};
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// used when a repo has no description set on GitHub
const repoNotes = {
  "azure-landing-zone": "Hub-and-spoke Azure landing zone in Terraform with policy, RBAC, logging and a gated CI pipeline.",
  "azure-aks-multi-env": "Dev and prod AKS from one Terraform module, Kustomize overlays, Trivy scanning and approval-gated deploys.",
  "hungrykart-devops-case-study": "How the HungryKart food delivery platform is deployed, released and secured in production.",
  "linkedin-autopost": "Agent that writes, designs and posts on LinkedIn daily using Gemini and GitHub Actions.",
};

async function loadGitHub() {
  const grid = $("#ghGrid");
  const fallback = () => {
    grid.innerHTML = `<div class="gh-more"><a class="btn btn-ghost" href="https://github.com/${GH_USER}?tab=repositories" target="_blank" rel="noopener">Browse all repositories on GitHub ↗</a></div>`;
  };
  try {
    const res = await fetch(`https://api.github.com/users/${GH_USER}/repos?sort=pushed&per_page=30`);
    if (!res.ok) throw new Error(res.status);
    const repos = (await res.json())
      .filter(r => !r.fork && ![`${GH_USER}.github.io`, GH_USER].map(x => x.toLowerCase()).includes(r.name.toLowerCase()))
      .map(r => ({ ...r, description: r.description || repoNotes[r.name] }))
      .filter(r => r.description)
      .slice(0, 6);
    if (!repos.length) return fallback();
    grid.innerHTML = repos.map(r => `
      <a class="gh card glow" href="${esc(r.html_url)}" target="_blank" rel="noopener">
        <h3><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.71 1.71.75.75 0 0 1-1.07 1.05A2.5 2.5 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.71A2.5 2.5 0 0 1 4.5 9h8Z"/></svg>${esc(r.name)}</h3>
        <p>${esc(r.description)}</p>
        <div class="gh-meta">
          ${r.language ? `<span><i style="background:${langColor[r.language] || "#8b98ab"}"></i>${esc(r.language)}</span>` : ""}
          <span>updated ${ago(r.pushed_at)}</span>
        </div>
      </a>`).join("") +
      `<div class="gh-more"><a class="btn btn-ghost" href="https://github.com/${GH_USER}?tab=repositories" target="_blank" rel="noopener">All repositories ↗</a></div>`;
  } catch {
    fallback();
  }
}

/* ---------------- MISC ---------------- */
function runCopy() {
  const toast = $("#toast");
  $$(".copy").forEach(b => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); toast.textContent = "Email copied ✓"; }
    catch { toast.textContent = b.dataset.copy; }
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1800);
  }));
}

/* ---------------- INIT ---------------- */
renderProjects();
renderSkills();
renderTimeline();
renderMarquee();
renderStages();
$("#year").textContent = new Date().getFullYear();

runBackground();
runNav();
runReveal();
runScramble();
runCounters();
runRotator();
runTerminal();
runPipeline();
runPointer();
runCopy();
loadGitHub();
