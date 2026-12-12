//  Turn on Bootstrap tooltips 
document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(function (el) {
  new bootstrap.Tooltip(el);
});

//  PROJECT DATA 
// Each project is an object
// "tags" decides which filter buttons show the project.
const projects = [
  {
    title: "Wave-Height Forecasting",
    label: "Year 4 · In progress",
    description: "Final-year project: forecasting significant wave height from Irish Marine Weather Buoy data, measured against a simple persistence baseline.",
    tech: ["Python", "Time series"],
    tags: ["Year 4", "AI/ML"]
  },
  {
    title: "Multi-Class Neural Network",
    label: "Year 4 · Coursework",
    description: "Deep Learning CA: an artificial neural network for a five-class classification problem, delivered as a Jupyter notebook.",
    tech: ["Python", "Neural networks", "Jupyter"],
    tags: ["Year 4", "AI/ML"]
  },
  {
    title: "Ship-Type Image Classifier",
    label: "Year 4 · Coursework",
    description: "A convolutional neural network that classifies ship types from images I collected myself.",
    tech: ["Python", "CNN"],
    tags: ["Year 4", "AI/ML"]
  },
  {
    title: "MQ SaaS AI Operations",
    label: "Year 3 · Team project (IBM)",
    description: "Multi-agent AI system that automates incident response for IBM MQ SaaS.",
    tech: ["Python", "Milvus", "Kubernetes", "Prometheus"],
    tags: ["Year 3", "AI/ML"]
  },
  {
    title: "FitGuide",
    label: "Year 2 · Team coursework",
    description: "Fitness-themed e-commerce website built as a team.",
    tech: ["Python", "Django", "HTML", "CSS", "JS"],
    tags: ["Year 2", "Web"]
  },
  {
    title: "E-commerce Website",
    label: "Year 2 · Team coursework",
    description: "Amazon-style online shop built as a team.",
    tech: ["Python", "Django", "HTML", "CSS"],
    tags: ["Year 2", "Web"]
  }
];

//  DRAW THE PROJECT CARDS 
// Which filter is selected. "let" because it changes when a button is clicked.
let activeFilter = "all";

function renderProjects() {
  const grid = document.getElementById("projectGrid");

  // 1. Filter
  const visible = projects.filter(function (project) {
    return activeFilter === "all" || project.tags.includes(activeFilter);
  });

  // 2. turn each project object into the HTML for one card
  const cardsHTML = visible.map(function (project) {
    // make one badge per technology
    const badges = project.tech.map(function (t) {
      return `<span class="badge tech-badge">${t}</span>`;
    }).join(" ");

    return `
      <div class="col">
        <div class="card h-100 project-card">
          <div class="card-body d-flex flex-column">
            <small class="text-body-secondary">${project.label}</small>
            <h3 class="h5 card-title mt-1">${project.title}</h3>
            <p class="card-text">${project.description}</p>
            <div class="mt-auto">${badges}</div>
          </div>
        </div>
      </div>`;
  }).join("");

  // 3. put the cards on the page, and update the count
  grid.innerHTML = cardsHTML;
  document.getElementById("projectCount").textContent =
    `Showing ${visible.length} of ${projects.length} projects`;
}
//  FILTER BUTTONS 
const filterButtons = document.querySelectorAll("#projectFilters .btn-filter");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // remember which filter was chosen
    activeFilter = button.dataset.filter;

    // highlight only the clicked button
    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");

    // redraw the grid with the new filter
    renderProjects();
  });
});

// Draw all projects once when the page first loads
renderProjects();

//  Close the mobile menu after a link is tapped 
const navLinks = document.getElementById("navLinks");
navLinks.querySelectorAll(".nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    if (navLinks.classList.contains("show")) {          // menu is open
      bootstrap.Collapse.getOrCreateInstance(navLinks).hide();
    }
  });
});