const roadmap = [
  {
    quarter: "Q1 2026",
    title: "Leadership operating system",
    description: "Align goals, decision cadence, reporting, and ownership across initiatives.",
    status: "completed",
    progress: 100
  },
  {
    quarter: "Q2 2026",
    title: "Delivery visibility",
    description: "Create a shared view of portfolio health, milestones, dependencies, and risks.",
    status: "active",
    progress: 70
  },
  {
    quarter: "Q3 2026",
    title: "AI-assisted operations",
    description: "Standardize repeatable workflows and decision support across teams.",
    status: "active",
    progress: 35
  },
  {
    quarter: "Q4 2026",
    title: "Team capability model",
    description: "Map skills, growth paths, succession readiness, and hiring priorities.",
    status: "planned",
    progress: 10
  },
  {
    quarter: "Q1 2027",
    title: "Strategy-to-execution loop",
    description: "Connect annual priorities to quarterly initiatives and measurable outcomes.",
    status: "planned",
    progress: 0
  }
];

const roadmapList = document.querySelector("#roadmap-list");
const filters = document.querySelectorAll(".filter");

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
    const title = document.createElement("h3");
    title.textContent = item.title;
    const description = document.createElement("p");
    description.textContent = item.description;
    copy.append(title, description);

    const status = document.createElement("span");
    status.className = `status ${item.status}`;
    status.textContent = item.status;

    article.append(quarter, copy, status);
    roadmapList.append(article);
  });
}

function updateMetrics() {
  const active = roadmap.filter((item) => item.status === "active").length;
  const planned = roadmap.filter((item) => item.status === "planned").length;
  const completed = roadmap.filter((item) => item.status === "completed").length;
  const progress = Math.round(
    roadmap.reduce((total, item) => total + item.progress, 0) / roadmap.length
  );

  document.querySelector("#active-count").textContent = active;
  document.querySelector("#planned-count").textContent = planned;
  document.querySelector("#completed-count").textContent = completed;
  document.querySelector("#progress-total").textContent = `${progress}%`;
  document.querySelector("#progress-bar").style.width = `${progress}%`;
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

renderRoadmap("all");
updateMetrics();
