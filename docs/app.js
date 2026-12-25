const themes = [
  {
    name: "Delivery excellence",
    objective: "Make delivery predictable, measurable, and resilient.",
    keyResults: [
      "Increase quarterly commitment reliability to 90%",
      "Reduce median lead time by 25%",
      "Publish portfolio health and delivery risks monthly"
    ]
  },
  {
    name: "Engineering quality and security",
    objective: "Build safe, maintainable systems through explicit quality gates.",
    keyResults: [
      "Achieve CI and quality gates in 80% of active repositories",
      "Resolve 100% of critical vulnerabilities within 30 days",
      "Raise test coverage on critical paths to 80%"
    ]
  },
  {
    name: "Governed AI and automation",
    objective: "Scale repeatable agent workflows without losing trust or control.",
    keyResults: [
      "Document and sandbox 100% of new agent workflows",
      "Automate 50% of recurring operational checks",
      "Reduce manual handoff time by 30%"
    ]
  }
];

const roadmap = [
  {
    quarter: "Q1 2026",
    theme: "Delivery excellence",
    initiative: "Leadership operating system",
    description: "Establish the governance, decision, and reporting operating system.",
    epics: [
      "Standardize portfolio status and prioritization",
      "Define quarterly planning and review cadence",
      "Publish owner, decision, and dependency records"
    ],
    status: "completed"
  },
  {
    quarter: "Q2 2026",
    theme: "Delivery excellence",
    initiative: "Delivery visibility",
    description: "Create one trusted view of delivery health and execution risk.",
    epics: [
      "GitHub portfolio dashboard",
      "Delivery metrics and lead-time reporting",
      "Risk, dependency, and milestone register"
    ],
    status: "active"
  },
  {
    quarter: "Q3 2026",
    theme: "Engineering quality and security",
    initiative: "Organization quality gates",
    description: "Standardize engineering controls across active repositories.",
    epics: [
      "CI baseline and reusable quality workflows",
      "Security scanning and remediation SLAs",
      "Critical-path test and coverage baseline"
    ],
    status: "active"
  },
  {
    quarter: "Q4 2026",
    theme: "Governed AI and automation",
    initiative: "AI operating platform",
    description: "Make agent workflows auditable, repeatable, and sandboxed.",
    epics: [
      "Agent workflow registry",
      "Sandbox and role-based permission profiles",
      "Automated operational verification"
    ],
    status: "planned"
  },
  {
    quarter: "Q1 2027",
    theme: "Delivery excellence",
    initiative: "Strategy-to-execution loop",
    description: "Connect themes and OKRs to approved initiatives and epics.",
    epics: [
      "Theme and OKR issue hierarchy",
      "Initiative benefits and investment review",
      "Epic-to-outcome traceability"
    ],
    status: "planned"
  }
];

const themeList = document.querySelector("#theme-list");
const roadmapList = document.querySelector("#roadmap-list");
const filters = document.querySelectorAll(".filter");

function renderThemes() {
  themes.forEach((theme) => {
    const article = document.createElement("article");
    article.className = "theme-card";

    const heading = document.createElement("div");
    heading.className = "theme-heading";
    const label = document.createElement("span");
    label.className = "work-item-label";
    label.textContent = "Theme";
    const title = document.createElement("h3");
    title.textContent = theme.name;
    heading.append(label, title);

    const objective = document.createElement("p");
    objective.className = "objective";
    objective.textContent = theme.objective;

    const keyResults = document.createElement("ul");
    keyResults.className = "key-results";
    theme.keyResults.forEach((keyResult) => {
      const item = document.createElement("li");
      const labelText = document.createElement("span");
      labelText.textContent = "Key result";
      item.append(labelText, document.createTextNode(keyResult));
      keyResults.append(item);
    });

    article.append(heading, objective, keyResults);
    themeList.append(article);
  });
}

function renderRoadmap(filter) {
  const visibleItems = filter === "all"
    ? roadmap
    : roadmap.filter((item) => item.status === filter);

  roadmapList.replaceChildren();

  visibleItems.forEach((item) => {
    const article = document.createElement("article");
    article.className = "roadmap-item";

    const quarter = document.createElement("span");
    quarter.className = "quarter";
    quarter.textContent = item.quarter;

    const copy = document.createElement("div");
    copy.className = "roadmap-copy";
    const hierarchy = document.createElement("p");
    hierarchy.className = "hierarchy";
    hierarchy.textContent = `${item.theme} / Initiative`;
    const title = document.createElement("h3");
    title.textContent = item.initiative;
    const description = document.createElement("p");
    description.textContent = item.description;
    const epicList = document.createElement("ul");
    epicList.className = "epic-list";
    item.epics.forEach((epic) => {
      const epicItem = document.createElement("li");
      epicItem.textContent = epic;
      epicList.append(epicItem);
    });
    copy.append(hierarchy, title, description, epicList);

    const status = document.createElement("span");
    status.className = `status ${item.status}`;
    status.textContent = item.status;

    article.append(quarter, copy, status);
    roadmapList.append(article);
  });
}

function updateMetrics() {
  const active = roadmap.filter((item) => item.status === "active").length;

  document.querySelector("#okr-count").textContent = themes.length;
  document.querySelector("#active-count").textContent = active;
  document.querySelector("#updated-at").textContent =
    `Updated ${new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date())}`;
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderRoadmap(button.dataset.filter);
  });
});

renderThemes();
renderRoadmap("all");
updateMetrics();
