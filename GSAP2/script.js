gsap.from("#page1 .box", {
  scale: 0,
  duration: 1,
  delay: 1,
  rotate: 360,
});

gsap.from("#page3 .box", {
  scale: 0,
  duration: 1,
  rotate: 360,
  //scrollTrigger: "#page2 .box",
  scrollTrigger: {
    scroller: "body",
    trigger: "#page3 .box",
    //markers: true,
    start: "top 90%",
  },
});
gsap.from("#page2 .box", {
  scale: 0,
  duration: 1,
  rotate: 360,
  //scrollTrigger: "#page2 .box",
  scrollTrigger: {
    scroller: "body",
    trigger: "#page2 .box",
    //markers: true,
    start: "top 60%",
    end: "top 30%",
    scrub: true,
  },
});
gsap.from("#page4 h1", {
  x: 500,
  duration: 2,
  opacity: 0,
  //scrollTrigger: "#page2 .box",
  scrollTrigger: {
    scroller: "body",
    trigger: "#page4 h1",
    markers: true,
    start: "top 60%",
  },
});
gsap.from("#page4 h2", {
  x: -500,
  duration: 2,
  opacity: 0,
  //scrollTrigger: "#page2 .box",
  scrollTrigger: {
    scroller: "body",
    trigger: "#page4 h2",
    markers: true,
    start: "top 70%",
  },
});
