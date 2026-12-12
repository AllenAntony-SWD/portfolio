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
    label: "Year 2 · Team of 4 · 2025",
    description: "Fitness e-commerce platform. I built wishlists that persist across sessions, plus product management and reviews, and split tasks across the team with a shared Git workflow.",
    tech: ["Python", "Django", "JavaScript", "Git"],
    tags: ["Year 2", "Web"]
  },
  {
    title: "E-commerce Web Application",
    label: "Year 2 · Individual · 2024",
    description: "Django store with product search, user authentication and profiles, and separate admin and user dashboards.",
    tech: ["Python", "Django", "JavaScript"],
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
    filterButtons.forEach(function (b) {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");   // tell screen readers it's off
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    // redraw the grid with the new filter
    renderProjects();
  });
});

// Draw all projects once when the page first loads
renderProjects();

//  CONTACT FORM 
const form = document.getElementById("contactForm");
const message = document.getElementById("cfMessage");
const counter = document.getElementById("charCount");

// Live character counter: updates on every keystroke
message.addEventListener("input", function () {
  const length = message.value.length;
  counter.textContent = `${length} / 500`;

  // turn amber when close to the limit (warning before it's a problem)
  if (length > 450) {
    counter.classList.add("text-warning");
  } else {
    counter.classList.remove("text-warning");
  }
});

// Check each field when the user leaves it (blur), not only on submit
form.querySelectorAll("input, textarea").forEach(function (field) {
  field.addEventListener("blur", function () {
    if (field.value === "") return;   // don't nag about fields they haven't filled in yet

    if (field.checkValidity()) {
      field.classList.add("is-valid");
      field.classList.remove("is-invalid");
    } else {
      field.classList.add("is-invalid");
      field.classList.remove("is-valid");
    }
  });
});

// Check the whole form when "Send message" is clicked
form.addEventListener("submit", function (event) {
  // stop the browser's default action (reloading the page)
  event.preventDefault();

  // checkValidity() tests every field's rules: required, minlength, type="email"
  if (!form.checkValidity()) {
    form.classList.add("was-validated");          // Bootstrap: show red/green borders + error messages
    form.querySelector(":invalid").focus();       // jump to the first problem field
    return;                                       // stop here, don't send
  }

  // Valid: the site has no server, so open the visitor's email app with the message ready
  const name = document.getElementById("cfName").value.trim();
  const email = document.getElementById("cfEmail").value.trim();
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message.value.trim()}\n\n${name}\n${email}`);
  window.location.href = `mailto:allenantony200@gmail.com?subject=${subject}&body=${body}`;

  // reset the form for next time
  form.reset();
  form.classList.remove("was-validated");
  form.querySelectorAll(".is-valid, .is-invalid").forEach(function (f) {
    f.classList.remove("is-valid", "is-invalid");
  });
  counter.textContent = "0 / 500";
});


//  COPY EMAIL (contact modal) 
const copyBtn = document.getElementById("copyBtn");
const emailBox = document.getElementById("modalEmail");

// show "Copied!" for 2 seconds so the user knows it worked
function showCopied() {
  copyBtn.textContent = "Copied!";
  copyBtn.classList.add("btn-success");
  setTimeout(function () {
    copyBtn.textContent = "Copy";
    copyBtn.classList.remove("btn-success");
  }, 2000);
}

// backup method for browsers that block the modern clipboard API
function copyWithSelect() {
  emailBox.select();                 // highlight the email text
  document.execCommand("copy");      // older copy command
  showCopied();
}

copyBtn.addEventListener("click", function () {
  if (navigator.clipboard && window.isSecureContext) {
    // modern way: works on https sites like GitHub Pages
    navigator.clipboard.writeText(emailBox.value)
      .then(showCopied)
      .catch(copyWithSelect);        // if it's refused, use the backup
  } else {
    copyWithSelect();
  }
});


//  Close the mobile menu after a link is tapped 
const navLinks = document.getElementById("navLinks");
navLinks.querySelectorAll(".nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    if (navLinks.classList.contains("show")) {          // menu is open
      bootstrap.Collapse.getOrCreateInstance(navLinks).hide();
    }
  });
});



//  "Write a message" in the modal 
// Bootstrap's data-bs-dismiss blocks links, so: close the modal first,
// then scroll to the contact form once it has finished closing.
const contactModal = document.getElementById("contactModal");
document.getElementById("writeMsgBtn").addEventListener("click", function (event) {
  event.preventDefault();
  contactModal.addEventListener("hidden.bs.modal", function () {
    document.getElementById("contact").scrollIntoView();
    document.getElementById("cfName").focus({ preventScroll: true });  // ready to type, without jumping the scroll
  }, { once: true });                               // run this only once
  bootstrap.Modal.getOrCreateInstance(contactModal).hide();
});
