import Handlebars from "handlebars/dist/handlebars.js";

// ✅ Import partials
import header from "../templates/partials/header.hbs?raw";
import footer from "../templates/partials/footer.hbs?raw";

// ✅ Import pages
import indexTemplate from "../templates/index.hbs?raw";
import aboutTemplate from "../templates/about.hbs?raw";
import contactTemplate from "../templates/contact.hbs?raw";

// ✅ Register partials globally
Handlebars.registerPartial("header", header);
Handlebars.registerPartial("footer", footer);

// ✅ Store all templates in one object
const pages = {
  index: indexTemplate,
  about: aboutTemplate,
  contact: contactTemplate,
};

// ✅ Function to highlight current page link
function highlightActiveLink() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll("#navLinks .nav-link");

  if (navLinks.length === 0) return; // header not yet rendered

  navLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPage || (href === "index.html" && currentPage === "")) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// ✅ Main render function
export function renderPage(page) {
  const template = pages[page];
  if (!template) {
    console.error("Template not found:", page);
    document.body.innerHTML = `<h2 style="color:red;text-align:center;">Page not found</h2>`;
    return;
  }

  const compiled = Handlebars.compile(template);
  const app = document.getElementById("app");
  app.innerHTML = compiled({});

  // ✅ Run after DOM updates
  setTimeout(() => {
    highlightActiveLink();
  }, 100);
}
