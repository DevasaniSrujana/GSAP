function page1Anime() {
  let tl = gsap.timeline();

  tl.from("nav h1,nav .part2 h4 ,nav button ", {
    y: -30,
    opacity: 0,
    duration: 1,
    stagger: 0.3,
  });
  tl.from("main .part1 h1 ", {
    x: -200,
    opacity: 0,
    duration: 1,
  });
  tl.from("main .part1 p ", {
    x: -100,
    opacity: 0,
    duration: 1,
  });
  tl.from("main .part1 button", {
    opacity: 0,
    duration: 1,
  });
  tl.from(
    "main .part2 img",
    {
      opacity: 0,
      duration: 0.4,
    },
    "-=1"
  );
  tl.from(".section1 footer img", {
    y: 30,
    opacity: 0,
    duration: 1,
    stagger: 0.3,
  });
}

function page2Anime() {
  let tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".section2",
      scroller: "body",
      start: "top 60%",
      end: "top 0%",
      scrub: 1,
    },
  });

  tl2.from(".heading", {
    y: 30,
    opacity: 0,
    duration: 1,
  });
  tl2.from(
    ".first",
    {
      x: -500,
      opacity: 0,
      duration: 1,
    },
    "one"
  );
  tl2.from(
    ".two",
    {
      x: 500,
      opacity: 0,
      duration: 1,
    },
    "one"
  );
  tl2.from(
    ".three",
    {
      x: -500,
      opacity: 0,
      duration: 1,
    },
    "two"
  );
  tl2.from(
    ".four",
    {
      x: 500,
      opacity: 0,
      duration: 1,
    },
    "two"
  );
}

page1Anime();
page2Anime();
