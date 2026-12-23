const nights = {
  Thursday: {
    detail: "Thursday · Velvet Thursdays. Doors at 10. Dress dark. Imani Cole opens with a slower set.",
    meta: ["Doors 10:00", "Host Imani Cole", "Room Street bar + lounge"]
  },
  Friday: {
    detail: "Friday · Gold Room. Mara on the floor after 11. The booth opens at midnight.",
    meta: ["Doors 10:00", "Host Mara Voss", "Room Gold Room"]
  },
  Saturday: {
    detail: "Saturday · Twist. Open until the lights come up. Lena Hart keeps the loft moving.",
    meta: ["Doors 10:00", "Host Lena Hart", "Room Loft + roof"]
  }
};

const photos = [
  { title: "Velvet Thursdays, first pours", night: "thursday", src: "images/bar.jpg" },
  { title: "Gold Room after 11", night: "friday", src: "images/hero.jpg" },
  { title: "Booth lights", night: "friday", src: "images/booth.jpg?v=2" },
  { title: "Laser floor", night: "friday", src: "images/gallery-1.jpg" },
  { title: "Twist loft", night: "saturday", src: "images/gallery-3.jpg" },
  { title: "Crowd under the lights", night: "saturday", src: "images/roof.jpg" },
  { title: "Street bar queue", night: "thursday", src: "images/lounge.jpg" },
  { title: "VIP booth", night: "thursday", src: "images/vip.jpg" },
  { title: "Dance floor", night: "saturday", src: "images/floor.jpg" }
];

const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");
const spotlight = document.getElementById("spotlight");
const nightDetail = document.getElementById("nightDetail");
const nightMeta = document.getElementById("nightMeta");
const galleryGrid = document.getElementById("galleryGrid");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const newsForm = document.getElementById("newsForm");
const newsStatus = document.getElementById("newsStatus");
const lightbox = document.getElementById("lightbox");
const lightboxArt = document.getElementById("lightboxArt");
const lightboxCaption = document.getElementById("lightboxCaption");

function renderGallery() {
  galleryGrid.innerHTML = photos.map(function (photo, index) {
    return (
      '<button class="gallery-tile" type="button" data-night="' + photo.night + '" data-photo="' + index + '">' +
        '<img src="' + photo.src + '" alt="' + photo.title + '">' +
        "<span>" + photo.title + "</span>" +
      "</button>"
    );
  }).join("");
}

function openLightbox(index) {
  const photo = photos[index];
  lightboxArt.innerHTML = '<img src="' + photo.src + '" alt="' + photo.title + '">';
  lightboxCaption.textContent = photo.title;
  lightbox.hidden = false;
}

navToggle.addEventListener("click", function () {
  const open = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", open ? "true" : "false");
});

siteNav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".night-card").forEach(function (card) {
  card.addEventListener("click", function () {
    const night = nights[card.dataset.night];
    document.querySelectorAll(".night-card").forEach(function (item) {
      item.classList.remove("is-active");
    });
    card.classList.add("is-active");
    nightDetail.textContent = night.detail;
    nightMeta.innerHTML = night.meta.map(function (item) {
      return "<li>" + item + "</li>";
    }).join("");
  });
});

document.querySelectorAll(".filter-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    document.querySelectorAll(".filter-btn").forEach(function (item) {
      item.classList.remove("is-active");
    });
    button.classList.add("is-active");
    galleryGrid.querySelectorAll(".gallery-tile").forEach(function (tile) {
      const show = button.dataset.filter === "all" || tile.dataset.night === button.dataset.filter;
      tile.classList.toggle("is-hidden", !show);
    });
  });
});

galleryGrid.addEventListener("click", function (event) {
  const tile = event.target.closest(".gallery-tile");
  if (!tile) return;
  openLightbox(Number(tile.dataset.photo));
});

document.getElementById("lightboxClose").addEventListener("click", function () {
  lightbox.hidden = true;
});

lightbox.addEventListener("click", function (event) {
  if (event.target === lightbox) lightbox.hidden = true;
});

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const data = new FormData(contactForm);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const date = String(data.get("date") || "").trim();
  const time = String(data.get("time") || "").trim();
  const message = String(data.get("message") || "").trim();

  formStatus.hidden = false;
  if (!name || !email || !date || !time || !message) {
    formStatus.textContent = "Add a name, email, date, time, and message to request a table.";
    return;
  }

  formStatus.textContent = "Thanks, " + name + ". Your table request is in.";
  contactForm.reset();
});

newsForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const email = String(new FormData(newsForm).get("email") || "").trim();
  newsStatus.hidden = false;
  if (!email) {
    newsStatus.textContent = "Add an email to join the list.";
    return;
  }

  newsStatus.textContent = "You're on the list.";
  newsForm.reset();
});

window.addEventListener("pointermove", function (event) {
  spotlight.style.setProperty("--x", event.clientX + "px");
  spotlight.style.setProperty("--y", event.clientY + "px");
});

renderGallery();

const loader = document.getElementById("loader");
const loaderStarted = Date.now();
const loaderMinMs = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 400 : 1500;

function hideLoader() {
  const wait = Math.max(0, loaderMinMs - (Date.now() - loaderStarted));
  window.setTimeout(function () {
    loader.classList.add("is-done");
    document.body.classList.remove("is-loading");
    window.setTimeout(function () {
      loader.hidden = true;
    }, 560);
  }, wait);
}

if (document.readyState === "complete") {
  hideLoader();
} else {
  window.addEventListener("load", hideLoader);
}
