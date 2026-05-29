console.log("main.js carregou");

gsap.registerPlugin(ScrollTrigger);

/* INTRO - só roda se existir */
if (document.querySelector(".intro")) {
  const tl = gsap.timeline();

  tl.to(".intro-title", {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 1.2,
    ease: "power3.out"
  })
  .to(".intro-subtitle", {
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: "power2.out"
  }, "-=0.6")
  .to(".intro-content", {
    scale: 1.03,
    duration: 0.8,
    ease: "power2.inOut"
  })
  .to(".intro", {
    opacity: 0,
    duration: 0.9,
    ease: "power2.inOut"
  }, "+=0.3")
  .set(".intro", {
    display: "none"
  })
  .from("header", {
    opacity: 0,
    y: -40,
    duration: 1,
    ease: "power2.out"
  }, "-=0.2")
  .from(".hero h1", {
    opacity: 0,
    y: 70,
    duration: 1.2,
    ease: "power3.out"
  }, "-=0.6")
  .from(".hero p", {
    opacity: 0,
    y: 30,
    duration: 1,
    ease: "power2.out"
  }, "-=0.8");
} else {
  gsap.from("header", {
    opacity: 0,
    y: -40,
    duration: 1,
    ease: "power2.out"
  });

  gsap.from(".page-hero > *", {
    opacity: 0,
    y: 30,
    duration: 1,
    stagger: 0.12,
    ease: "power3.out"
  });
}

/* ANIMAÇÃO DOS CARDS */
gsap.utils.toArray(".card").forEach((card) => {
  gsap.to(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 85%",
      toggleActions: "play none none none"
    },
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: "power3.out"
  });
});

/* FILTRO DE PROJETOS */
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

if (filterButtons.length && projectCards.length) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      projectCards.forEach((card) => {
        const category = card.dataset.category;

        if (filter === "all" || category === filter) {
          card.classList.remove("hide-project");
          gsap.fromTo(card,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
          );
        } else {
          card.classList.add("hide-project");
        }
      });
    });
  });
}