// ============================================
// DATA
// ============================================
const skills = [
  { name: "cloud_platform", kw: "resource", items: ["Microsoft Azure", "Azure Application Gateway", "Azure Load Balancer"] },
  { name: "iac", kw: "module", items: ["Terraform", "Terraform Modules", ".tfvars / Remote State"] },
  { name: "containers", kw: "resource", items: ["Docker", "Kubernetes (AKS)"] },
  { name: "ci_cd", kw: "pipeline", items: ["Azure DevOps Pipelines", "GitHub Actions"] },
  { name: "version_control", kw: "resource", items: ["Git", "GitHub"] },
  { name: "os_scripting", kw: "provisioner", items: ["Linux (Ubuntu)", "Windows Server", "Bash · PowerShell · Azure CLI"] },
];

const projects = [
  {
    title: "HungryKart — Food Delivery App on AKS",
    status: "deployed",
    desc: [
      "Containerized a full-stack food delivery application using Docker for consistent, portable deployments.",
      "Provisioned an AKS cluster and supporting Azure infrastructure using Terraform for repeatable, version-controlled IaC.",
      "Built a GitHub Actions CI/CD pipeline to automate image build, push to Azure Container Registry, and rolling deployment to AKS on every commit.",
      "Wrote Kubernetes manifests (Deployments, Services) for scalable, self-healing container orchestration.",
    ],
    tags: ["Azure", "Kubernetes", "Terraform", "Docker", "GitHub Actions", "ACR"],
    link: "https://github.com/sajidkhan-DevOps?tab=repositories",
  },
  {
    title: "Multi-Environment Azure Infrastructure",
    status: "deployed",
    desc: [
      "Designed reusable Terraform modules to provision Azure infrastructure across Dev, QA, and Production environments.",
      "Configured an Azure Storage Account as a remote backend for centralized Terraform state management.",
      "Managed environment-specific configs using input variables, for_each, and .tfvars files.",
      "Provisioned VMs, VNets, Subnets, NSGs, and Storage Accounts entirely through Infrastructure as Code.",
    ],
    tags: ["Azure", "Terraform", "Azure CLI", "Git", "Linux"],
    link: "https://github.com/sajidkhan-DevOps?tab=repositories",
  },
  {
    title: "Azure DevOps CI/CD Pipeline",
    status: "deployed",
    desc: [
      "Built end-to-end CI/CD pipelines in Azure DevOps for automated application build, test, and deployment.",
      "Integrated GitHub repositories with Azure DevOps for seamless continuous integration.",
      "Deployed applications on Linux VMs using NGINX for serving and reverse proxying.",
      "Automated deployment workflows end-to-end, significantly cutting manual deployment time.",
    ],
    tags: ["Azure DevOps", "Terraform", "GitHub Actions", "NGINX", "Linux"],
    link: "https://github.com/sajidkhan-DevOps?tab=repositories",
  },
];

const commits = [
  {
    meta: "Feb 2026 — Present",
    title: "DevOps Engineer Intern · DevOps Insiders",
    body: [
      "Built and maintained CI/CD pipelines using Azure DevOps for automated, multi-stage deployments.",
      "Configured a Terraform remote backend on Azure Storage for secure, shared state management.",
      "Deployed applications on Linux VMs using NGINX as a reverse proxy / web server.",
      "Monitored infrastructure health and enforced IaC and DevOps best practices across projects.",
    ],
  },
  {
    meta: "2026",
    title: "Bachelor of Computer Applications (BCA) · Integral University, Lucknow",
    body: ["Graduated with a foundation in programming, systems, and software engineering — now applied daily to cloud infrastructure and automation."],
  },
];

// ============================================
// RENDER
// ============================================
function renderSkills(){
  const grid = document.getElementById("skillsGrid");
  grid.innerHTML = skills.map(s => `
    <div class="skill-block">
      <div class="sb-head"><span class="kw">${s.kw}</span> "${s.name}" {</div>
      ${s.items.map(i => `<div class="sb-line"><span class="k">tool</span> = "${i}"</div>`).join("")}
      <div class="sb-close">}</div>
    </div>
  `).join("");
}

function renderProjects(){
  const list = document.getElementById("projectsList");
  list.innerHTML = projects.map(p => `
    <article class="project-card">
      <div class="pc-head">
        <h3 class="pc-title">${p.title}</h3>
        <span class="pc-status">${p.status}</span>
      </div>
      <div class="pc-desc"><ul>${p.desc.map(d => `<li>${d}</li>`).join("")}</ul></div>
      <div class="pc-tags">${p.tags.map(t => `<span class="pc-tag">${t}</span>`).join("")}</div>
      <a class="pc-link" href="${p.link}" target="_blank" rel="noopener">View source →</a>
    </article>
  `).join("");
}

function renderCommits(){
  const log = document.getElementById("commitLog");
  log.innerHTML = commits.map(c => `
    <div class="commit">
      <div class="commit-meta">${c.meta}</div>
      <div class="commit-title">${c.title}</div>
      <div class="commit-body"><ul>${c.body.map(b => `<li>${b}</li>`).join("")}</ul></div>
    </div>
  `).join("");
}

renderSkills();
renderProjects();
renderCommits();
document.getElementById("year").textContent = new Date().getFullYear();

// ============================================
// TERMINAL TYPING ANIMATION
// ============================================
const terminalLines = [
  { type: "prompt", text: "$ whoami" },
  { type: "out", text: "sajid-khan — devops & cloud engineer" },
  { type: "gap" },
  { type: "prompt", text: "$ kubectl get status" },
  { type: "out", text: "READY   1/1   Running   uptime: always-learning" },
  { type: "gap" },
  { type: "prompt", text: "$ cat mission.txt" },
  { type: "comment", text: "automating cloud infrastructure on Azure —" },
  { type: "comment", text: "terraform, kubernetes, and CI/CD pipelines." },
];

function typeTerminal(){
  const body = document.getElementById("terminalBody");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion){
    body.innerHTML = terminalLines.map(l => {
      if (l.type === "gap") return "";
      const cls = l.type;
      return `<div class="${cls}">${l.text}</div>`;
    }).join("");
    return;
  }

  let li = 0, ci = 0;
  let currentLine = document.createElement("div");
  body.appendChild(currentLine);

  function step(){
    if (li >= terminalLines.length){
      const cursor = document.createElement("span");
      cursor.className = "cursor";
      body.appendChild(cursor);
      return;
    }
    const line = terminalLines[li];
    if (line.type === "gap"){
      li++; currentLine = document.createElement("div"); body.appendChild(currentLine);
      setTimeout(step, 160);
      return;
    }
    currentLine.className = line.type;
    if (ci < line.text.length){
      currentLine.textContent += line.text[ci];
      ci++;
      setTimeout(step, line.type === "prompt" ? 32 : 12);
    } else {
      li++; ci = 0;
      currentLine = document.createElement("div");
      body.appendChild(currentLine);
      setTimeout(step, 220);
    }
  }
  step();
}

typeTerminal();

// ============================================
// PIPELINE RAIL SCROLLSPY + PROGRESS
// ============================================
const stages = ["init", "build", "deploy", "release", "connect"];
const railFill = document.getElementById("railFill");
const mobileFill = document.getElementById("mobileFill");
const railItems = document.querySelectorAll(".rail-stages li");

railItems.forEach(li => {
  li.querySelector(".stage-btn").addEventListener("click", () => {
    document.getElementById(li.dataset.target).scrollIntoView({ behavior: "smooth" });
  });
});

function onScroll(){
  const doc = document.documentElement;
  const scrollTop = doc.scrollTop || document.body.scrollTop;
  const scrollHeight = doc.scrollHeight - doc.clientHeight;
  const pct = scrollHeight > 0 ? Math.min(100, (scrollTop / scrollHeight) * 100) : 0;

  railFill.style.height = pct + "%";
  mobileFill.style.width = pct + "%";

  let current = stages[0];
  for (const id of stages){
    const el = document.getElementById(id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.4){ current = id; }
  }
  railItems.forEach(li => li.classList.toggle("active", li.dataset.target === current));
}

document.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
onScroll();
