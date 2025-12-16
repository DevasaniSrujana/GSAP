initialPath = `M 10 150 Q 625 150 1340 150`;
finalPath = `M 10 150 Q 625 150 1340 150`;

let line = document.querySelector("#line");

line.addEventListener("mousemove", (dets) => {
  initialPath = `M 10 150 Q ${dets.x} ${dets.y} 1340 150`;
  gsap.to("svg path", {
    attr: { d: initialPath },
    duration: 0.3,
    ease: "power4.out",
  });
});

line.addEventListener("mouseleave", () => {
  gsap.to("svg path", {
    attr: { d: finalPath },
    duration: 0.7,
    ease: "elastic.out(1,0.2)",
  });
});
