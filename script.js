// Mobile Menu

const menuBtn = document.getElementById("menu-btn");

menuBtn.addEventListener("click", () => {
  alert("Mobile menu coming soon!");
});


// Scroll Animation

const cards = document.querySelectorAll(".card, .project-card");

window.addEventListener("scroll", () => {

  cards.forEach((card) => {

    const cardTop = card.getBoundingClientRect().top;

    if (cardTop < window.innerHeight - 100) {
      card.classList.add("show");
    }

  });

});