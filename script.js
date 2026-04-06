const menuHum = document.getElementById("menu-hum");
const headerNav = document.querySelector(".navbar");
const header = document.querySelector("header");
const slider = document.getElementById("slider");
const next = document.getElementById("next");
const prev = document.getElementById("prev");

let isFixed = false;

// TOGGLE MENU
menuHum.addEventListener("click", () => {
  headerNav.classList.toggle("active");
  menuHum.classList.toggle("active");
});

// CLOSE MENU SAAT KLIK LINK
document.querySelectorAll(".navbar a").forEach((link) => {
  link.addEventListener("click", () => {
    headerNav.classList.remove("active");
    menuHum.classList.remove("active");
  });
});

// SCROLL
window.addEventListener("scroll", () => {
  if (!header) return;

  if (window.scrollY > 50 && !isFixed) {
    header.classList.add("fixed");
    document.body.style.paddingTop = header.offsetHeight + "px";
    isFixed = true;
  } else if (window.scrollY <= 50 && isFixed) {
    header.classList.remove("fixed");
    document.body.style.paddingTop = "0px";
    isFixed = false;
  }
});

next.addEventListener("click", () => {
  slider.scrollBy({
    left: 320,
    behavior: "smooth",
  });
});

prev.addEventListener("click", () => {
  slider.scrollBy({
    left: -320,
    behavior: "smooth",
  });
});

// let isDown = false;
// let startX;
// let scrollLeft;

// // MOUSE EVENTS
// slider.addEventListener("mousedown", (e) => {
//   isDown = true;
//   slider.classList.add("active");
//   startX = e.pageX - slider.offsetLeft;
//   scrollLeft = slider.scrollLeft;
// });

// slider.addEventListener("mouseleave", () => {
//   isDown = false;
// });

// slider.addEventListener("mouseup", () => {
//   isDown = false;
// });

// slider.addEventListener("mousemove", (e) => {
//   if (!isDown) return;
//   e.preventDefault();

//   const x = e.pageX - slider.offsetLeft;
//   const walk = (x - startX) * 1.5; // speed
//   slider.scrollLeft = scrollLeft - walk;
// });

// // TOUCH EVENTS (HP)
// slider.addEventListener("touchstart", (e) => {
//   startX = e.touches[0].pageX;
//   scrollLeft = slider.scrollLeft;
// });

// slider.addEventListener("touchmove", (e) => {
//   const x = e.touches[0].pageX;
//   const walk = (x - startX) * 1.5;
//   slider.scrollLeft = scrollLeft - walk;
// });
