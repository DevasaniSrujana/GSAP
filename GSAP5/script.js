let menu = document.querySelector(".navbar i");
let close = document.querySelector(".menu i");
let t1 = gsap.timeline();

t1.to(".menu", {
  right: 0,
  duration: 0.6,
});
t1.from(".menu h4", {
  x: 150,
  duration: 0.5,
  opacity: 0,
  stagger: 0.3,
});
t1.from(".menu i", {
  opacity: 0,
  duration: 0.3,
});
t1.pause();

menu.addEventListener("click", () => {
  t1.play();
});
close.addEventListener("click", () => {
  t1.reverse();
});
