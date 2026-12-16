// CarVilla — Ahmad ki original site ka JavaScript (bugs fix, design/behaviour waisa hi)
// Slideshow, mobile menu, header scroll par logo change — sab original features.

(function () {
  "use strict";
  var inHtmlFolder = /\/html\//.test(window.location.pathname);
  var prefix = inHtmlFolder ? "../" : "";

  /* ---------- New Cars slideshow (auto + dots) ---------- */
  var slides = document.getElementsByClassName("car-slide");
  var dots = document.getElementsByClassName("dot");
  var slideIndex = 0;
  var timer = null;

  function renderSlides() {
    for (var i = 0; i < slides.length; i++) slides[i].classList.toggle("active", i === slideIndex);
    for (var j = 0; j < dots.length; j++) dots[j].classList.toggle("active", j === slideIndex);
  }
  function nextSlide() {
    if (!slides.length) return;
    slideIndex = (slideIndex + 1) % slides.length;
    renderSlides();
  }
  function startAuto() {
    stopAuto();
    timer = setInterval(nextSlide, 3000); // original: har 3 second
  }
  function stopAuto() { if (timer) { clearInterval(timer); timer = null; } }

  // Dots ke onclick="currentSlide(n)" ke liye global (original naam waisa hi)
  window.currentSlide = function (n) {
    if (!slides.length) return;
    slideIndex = Math.max(0, Math.min(slides.length - 1, n - 1));
    renderSlides();
    startAuto(); // purana timer band karke naya — pehle har click par extra timer ban jata tha (bug)
  };
  if (slides.length) { renderSlides(); startAuto(); }

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.getElementById("mobile-menu");
  var menu = document.getElementById("menu");
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
      var open = menu.classList.toggle("active");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        menu.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Header scroll: background + logo change (original) ---------- */
  var header = document.getElementById("header");
  var logo = document.getElementById("logo-img");
  var logoTop = prefix + "Assets/Logo/logoimage-removebg-preview.png";
  var logoScrolled = prefix + "Assets/Logo/0f1021e9-4dd3-4f4e-888e-498411239af4.png";
  function onScroll() {
    if (!header) return;
    var scrolled = window.scrollY > 20;
    header.classList.toggle("scrolled", scrolled);
    if (logo) {
      var wanted = scrolled ? logoScrolled : logoTop;
      if (!logo.src.endsWith(encodeURI(wanted.split("/").pop()))) logo.src = wanted;
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Search: featured cars filter + result message ---------- */
  var searchBtn = document.getElementById("search-btn");
  if (searchBtn) {
    searchBtn.addEventListener("click", function () {
      var make = (document.getElementById("search-make") || {}).value || "default";
      var model = (document.getElementById("search-model") || {}).value || "default";
      var price = (document.getElementById("search-price") || {}).value || "default";
      var cards = document.querySelectorAll(".f-cards-container");
      var shown = 0;
      cards.forEach(function (card) {
        var text = card.textContent.toLowerCase();
        var priceText = (card.querySelector(".card-description h4") || {}).textContent || "";
        var cardPrice = parseInt(priceText.replace(/[^0-9]/g, ""), 10) || 0;
        var maxPrice = price === "default" ? Infinity : parseInt(price.replace(/[^0-9]/g, ""), 10);
        var ok = (make === "default" || text.indexOf(make) !== -1) &&
                 (model === "default" || text.indexOf(model.toLowerCase()) !== -1) &&
                 cardPrice <= maxPrice;
        card.style.display = ok ? "" : "none";
        if (ok) shown++;
      });
      var result = document.getElementById("search-result");
      if (result) result.textContent = shown
        ? shown + " car(s) found — neeche Featured Cars mein dekhein."
        : "Is search par koi car nahi mili — filters change karke dobara try karein.";
      var target = document.getElementById("FeaturedCarsContainer");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ---------- View Details modal (pehle dead # link tha) ---------- */
  var modal = document.getElementById("car-modal");
  if (modal) {
    var title = document.getElementById("car-modal-title");
    var body = document.getElementById("car-modal-body");
    document.querySelectorAll(".view-details").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var info = btn.closest(".car-info");
        if (!info) return;
        title.textContent = (info.querySelector("h2") || {}).textContent || "Car Details";
        body.innerHTML = "";
        info.querySelectorAll("p").forEach(function (p) {
          var copy = document.createElement("p");
          copy.textContent = p.textContent;
          body.appendChild(copy);
        });
        modal.hidden = false;
      });
    });
    function closeModal() { modal.hidden = true; }
    document.getElementById("car-modal-close").addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
  }

  /* ---------- Newsletter subscribe (pehle button kuch nahi karta tha) ---------- */
  var form = document.getElementById("newsletter-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = document.getElementById("newsletter-email").value.trim();
      var msg = document.getElementById("newsletter-msg");
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        try { localStorage.setItem("carvilla-newsletter", email); } catch (err) {}
        msg.textContent = "Shukriya! Aap subscribe ho gaye hain.";
        form.reset();
      } else {
        msg.textContent = "Sahi email likhein.";
      }
    });
  }
})();
