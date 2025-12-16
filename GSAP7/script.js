// window.addEventListener("wheel", (e) => {
//   console.log("Scroll => ", e.deltaY);
//   console.log(e.deltaY);
//   //   if (e.deltaY > 0) {
//   gsap.to(".marque", {
//     x: "-200%",
//     duration: 4,
//     ease: "none",
//     repeat: -1,
//   });
//   //   } else {
//   //     gsap.to(".marque", {
//   //       x: "0%",
//   //       duration: 4,
//   //       ease: "none",
//   //       repeat: -1,
//   //     });
//   // }
// });

let lastScroll = 0;

window.addEventListener("scroll", () => {
  let curr = window.scrollY;

  if (curr > lastScroll) {
    gsap.to(".marque", {
      x: "-200%",
      duration: 4,
      ease: "none",
      repeat: -1,
    });
    gsap.to(".marque i", {
      rotate: 180,
    });
  } else {
    gsap.to(".marque", {
      x: "0%",
      duration: 4,
      ease: "none",
      repeat: -1,
    });
    gsap.to(".marque i", {
      rotate: 0,
    });
  }

  lastScroll = curr;
});
