/* Photography art direction and asset mapping */

const photography = {
  "01": {
    file: "01-hero-malaysian-township.jpg",
    description: "Contemporary Malaysian residential township, tropical trees, warm evening sunlight and families enjoying their neighbourhood"
  },
  "02": {
    file: "02-malay-family-home.jpg",
    description: "A young Malay family spending a relaxed morning together in a contemporary Malaysian home"
  },
  "03": {
    file: "03-family-breakfast.jpg",
    description: "Malaysian parents and children sharing breakfast in a warm, naturally lit dining room"
  },
  "04": {
    file: "04-tropical-home.jpg",
    description: "A practical Malaysian home with natural daylight, tropical greenery and warm architectural materials"
  },
  "05": {
    file: "05-malaysian-architects.jpg",
    description: "Malaysian architects discussing a residential masterplan in a contemporary design studio"
  },
  "06": {
    file: "06-master-planning.jpg",
    description: "Aerial perspective of a landscaped Malaysian residential township with connected streets and green spaces"
  },
  "07": {
    file: "07-family-living.jpg",
    description: "Malay mother and child enjoying everyday life in a thoughtfully planned home"
  },
  "08": {
    file: "08-engineering.jpg",
    description: "Malaysian civil engineers reviewing construction quality at a residential development"
  },
  "09": {
    file: "09-mature-neighbourhood.jpg",
    description: "An established Malaysian neighbourhood with mature rain trees, pedestrian paths and tropical landscaping"
  },
  "10": {
    file: "10-development.jpg",
    description: "Contemporary Malaysian double-storey landed homes set within a tropical residential township"
  },
  "11": {
    file: "11-development-streetscape.jpg",
    description: "A welcoming Malaysian residential streetscape with landscaped front gardens"
  },
  "12": {
    file: "12-community-park.jpg",
    description: "Malay, Chinese and Indian Malaysian families enjoying a neighbourhood park with children playing together"
  },
  "13": {
    file: "13-children-cycling.jpg",
    description: "Malaysian children cycling along a tree-lined residential park pathway"
  },
  "14": {
    file: "14-elderly-couple.jpg",
    description: "An elderly Malaysian couple enjoying a peaceful afternoon walk through a neighbourhood garden"
  },
  "15": {
    file: "15-perspective-landscape.jpg",
    description: "Mature tropical landscaping and shaded walking paths in a Malaysian neighbourhood"
  },
  "16": {
    file: "16-perspective-design.jpg",
    description: "Natural light falling across timber and architectural details in a Malaysian home"
  },
  "17": {
    file: "17-perspective-blueprint.jpg",
    description: "An architect's hands working on a residential development blueprint"
  },
  "18": {
    file: "18-family-sunset.jpg",
    description: "A Malay family walking home through a tropical landscaped neighbourhood as the sun sets"
  }
};

document.querySelectorAll("[data-photo]").forEach(frame => {
  const id = frame.dataset.photo;
  const asset = photography[id];
  if (!asset) return;

  const image = document.createElement("img");
  image.src = "assets/" + asset.file;
  image.alt = asset.description;
  image.loading = id === "01" ? "eager" : "lazy";

  frame.append(image);
});

/* Navigation */

const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function updateNavbar() {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
}

window.addEventListener("scroll", updateNavbar, {passive:true});
updateNavbar();

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.textContent = open ? "×" : "☰";
  menuToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded","false");
  });
});

/* Gentle scroll animation */

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:0.06});

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

/* Dialog interactions */

document.querySelectorAll("[data-dialog]").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.dialog).showModal();
  });
});

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => button.closest("dialog").close());
});

/* Editorial content */

const articles = [
  {
    title: "What makes a neighbourhood age well?",
    paragraphs: [
      "A neighbourhood is never quite the same place it was on the day it was completed, as trees mature, families settle in and the everyday relationships between residents gradually shape its character.",
      "Thoughtful planning means considering these changes from the beginning, recognising that the quality of a place depends not only on how it looks when it is new, but also on how comfortably it accommodates the passage of time.",
      "At GOLDIN, this perspective encourages us to consider how the decisions we make today might continue to benefit the people who live there tomorrow."
    ]
  },
  {
    title: "The details that quietly shape everyday life.",
    paragraphs: [
      "The way natural light enters a room, the relationship between spaces and the ease with which people move through a home are all considerations that quietly influence the experience of everyday living.",
      "Individually, these details may seem insignificant, yet together they can make the difference between a home that simply looks beautiful and one that feels genuinely comfortable to live in.",
      "We believe the most meaningful design decisions are often the ones that make life easier without drawing attention to themselves."
    ]
  },
  {
    title: "The thinking behind the blueprint.",
    paragraphs: [
      "Every development begins long before a blueprint takes shape, with questions about people, place and purpose, as well as the possibilities and limitations of the land itself.",
      "Understanding these considerations allows us to approach planning and design with greater intention, ensuring that decisions are guided by more than appearance alone.",
      "The value of a blueprint lies not only in what it shows, but also in the thinking that brought it into being and the lives it will eventually help shape."
    ]
  }
];

document.querySelectorAll("[data-article]").forEach(button => {
  button.addEventListener("click", () => {
    const article = articles[Number(button.dataset.article)];
    document.getElementById("articleTitle").textContent = article.title;
    const body = document.getElementById("articleBody");
    body.replaceChildren();

    article.paragraphs.forEach(copy => {
      const p = document.createElement("p");
      p.textContent = copy;
      body.appendChild(p);
    });

    document.getElementById("articleDialog").showModal();
  });
});

/* Footer enquiry links */

document.querySelectorAll("[data-interest]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    document.getElementById("interest").value = link.dataset.interest;
    document.getElementById("contactDialog").showModal();
  });
});

/* Demo form */

document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("formFeedback").textContent =
    "Thank you for exploring GOLDIN. This is a demonstration, so your enquiry has not been transmitted.";
});

document.getElementById("year").textContent = new Date().getFullYear();