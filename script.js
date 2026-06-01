document.addEventListener("DOMContentLoaded", () => {

  const enterBtn = document.getElementById("enter-btn");
  const landing = document.getElementById("landing");
  const homepage = document.getElementById("homepage");
  const footer = document.querySelector(".site-footer");

  // =========================
  // FOOTER INITIAL STATE
  // =========================

  if (footer && landing) {
    footer.style.display = "none";
  }

  // =========================
  // ENTER TRANSITION
  // =========================

  if (enterBtn) {

    enterBtn.addEventListener("click", () => {

      landing.classList.add("fade-out");

      setTimeout(() => {

        if (landing) {
          landing.style.display = "none";
        }

        if (homepage) {
          homepage.style.display = "block";
          homepage.classList.add("active");
        }

        // show footer after landing
        if (footer) {
          footer.style.display = "flex";
        }

      }, 800);

    });

  }

  // =========================
  // SCROLL REVEAL
  // =========================

  const revealElements = document.querySelectorAll(".reveal");

  if (revealElements.length > 0) {

    const observer = new IntersectionObserver((entries) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }

      });

    }, {
      threshold: 0.1,
      rootMargin: "0px 0px -10% 0px"
    });

    revealElements.forEach(el => observer.observe(el));

  }

});