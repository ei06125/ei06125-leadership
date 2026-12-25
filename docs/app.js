const okrs = [
  {
    name: "Token Usage",
    theme: "Governed AI and automation",
    maturity: "Level 0",
    nameLabel: "Ad hoc",
    description: "No consistent baseline or operating standard.",
    keyResult: "Establish organization-wide token usage baselines."
  },
  {
    name: "Quality",
    theme: "Engineering quality",
    maturity: "Level 3",
    nameLabel: "Defined",
    description: "Quality standards are standardized across repositories.",
    keyResult: "Achieve CI, test, and coverage gates in 80% of repositories."
  },
  {
    name: "Security",
    theme: "Engineering quality",
    maturity: "Level 2",
    nameLabel: "Managed",
    description: "Security practices are tracked at project level.",
    keyResult: "Resolve critical vulnerabilities within 30 days."
  },
  {
    name: "Market Share",
    theme: "Market and growth",
    maturity: "Level 1",
    nameLabel: "Initial",
    description: "Measurement is emerging and not consistently repeatable.",
    keyResult: "Publish a trusted market-share baseline and quarterly trend."
  },
  {
    name: "Delivery Excellence",
    theme: "Delivery",
    maturity: "Level 2",
    nameLabel: "Managed",
    description: "Delivery plans and risks are managed consistently.",
    keyResult: "Reach 90% quarterly commitment reliability."
  }
];

const themes = [
  {
    name: "Delivery",
    objective: "Make delivery predictable, measurable, and resilient.",
    keyResults: okrs
      .filter((okr) => okr.theme === "Delivery")
      .map((okr) => okr.keyResult)
  },
  {
    name: "Engineering quality",
    objective: "Build safe, maintainable systems through explicit quality gates.",
    keyResults: okrs
      .filter((okr) => okr.theme === "Engineering quality")
      .map((okr) => `${okr.name}: ${okr.keyResult}`)
  },
  {
    name: "Governed AI and automation",
    objective: "Scale repeatable agent workflows without losing trust or control.",
    keyResults: okrs
      .filter((okr) => okr.theme === "Governed AI and automation")
      .map((okr) => okr.keyResult)
  },
  {
    name: "Market and growth",
    objective: "Connect engineering capability to measurable market outcomes.",
    keyResults: okrs
      .filter((okr) => okr.theme === "Market and growth")
      .map((okr) => okr.keyResult)
  }
];

const roadmap = [
  {
    quarter: "Q1 2026",
    theme: "Delivery",
    initiative: "Leadership operating system",
    description: "Establish governance, decision, and reporting cadence.",
    epics: ["Portfolio status", "Planning cadence", "Owner and decision records"],
    status: "completed"
  },
  {
    quarter: "Q2 2026",
    theme: "Delivery",
    initiative: "Delivery visibility",
    description: "Create one trusted view of delivery health and execution risk.",
    epics: ["GitHub portfolio dashboard", "Lead-time reporting", "Risk register"],
    status: "active"
  },
  {
    quarter: "Q3 2026",
    theme: "Engineering quality",
    initiative: "Organization quality and security gates",
    description: "Standardize engineering controls across active repositories.",
    epics: ["CI baseline", "Security remediation SLAs", "Critical-path test coverage"],
    status: "active"
  },
  {
    quarter: "Q4 2026",
    theme: "Governed AI and automation",
    initiative: "AI operating platform",
    description: "Make agent workflows auditable, repeatable, and sandboxed.",
    epics: ["Agent workflow registry", "Sandbox permissions", "Operational verification"],
    status: "planned"
  },
  {
    quarter: "Q1 2027",
    theme: "Market and growth",
    initiative: "Market-share measurement",
    description: "Establish trustworthy market baselines and quarterly reporting.",
    epics: ["Metric definition", "Data sources", "Quarterly trend dashboard"],
    status: "planned"
  }
];

function renderOverview() {
  const list = document.querySelector("#okr-list");
  if (!list) return;

  okrs.forEach((okr) => {
    const row = document.createElement("article");
    row.className = "okr-row";

    const name = document.createElement("div");
    name.className = "okr-name";
    const title = document.createElement("h3");
    title.textContent = okr.name;
    const theme = document.createElement("p");
    theme.textContent = okr.theme;
    name.append(title, theme);

    const level = document.createElement("div");
    level.className = "okr-level";
    const levelValue = document.createElement("strong");
    levelValue.textContent = okr.maturity;
    levelValue.dataset.level = okr.maturity;
    const levelName = document.createElement("span");
    levelName.textContent = okr.nameLabel;
    level.append(levelValue, levelName);

    const details = document.createElement("div");
    details.className = "okr-details";
    const description = document.createElement("p");
    description.textContent = okr.description;
    const keyResult = document.createElement("span");
    keyResult.textContent = `Key result: ${okr.keyResult}`;
    details.append(description, keyResult);

    row.append(name, level, details);
    list.append(row);
  });

  document.querySelector("#okr-count").textContent = okrs.length;
  document.querySelector("#defined-count").textContent =
    okrs.filter((okr) => ["Level 3", "Level 4", "Level 5"].includes(okr.maturity)).length;
  document.querySelector("#updated-at").textContent =
    `Updated ${new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date())}`;
}

function renderThemes() {
  const list = document.querySelector("#theme-list");
  if (!list) return;

  themes.forEach((theme) => {
    const article = document.createElement("article");
    article.className = "theme-card";

    const label = document.createElement("span");
    label.className = "work-item-label";
    label.textContent = "Theme";
    const title = document.createElement("h3");
    title.textContent = theme.name;
    const objective = document.createElement("p");
    objective.className = "objective";
    objective.textContent = theme.objective;
    const keyResults = document.createElement("ul");
    keyResults.className = "key-results";
    theme.keyResults.forEach((keyResult) => {
      const item = document.createElement("li");
      item.textContent = keyResult;
      keyResults.append(item);
    });

    article.append(label, title, objective, keyResults);
    list.append(article);
  });
}

function renderRoadmap(filter) {
  const list = document.querySelector("#roadmap-list");
  if (!list) return;

  const visibleItems = filter === "all"
    ? roadmap
    : roadmap.filter((item) => item.status === filter);

  list.replaceChildren();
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
    list.append(article);
  });
}

renderOverview();
renderThemes();
renderRoadmap("all");

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderRoadmap(button.dataset.filter);
  });
});
