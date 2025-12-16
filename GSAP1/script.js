gsap.to(".box1", {
  x: 1000,
  duration: 2,
  delay: 1,
  repeat: -1,
  rotate: 360,
  backgroundColor: "blue",
  borderRadius: "50%",
  scale: 0.5,
});
gsap.to("h2", {
  backgroundColor: "red",
  duration: 2,
  delay: 1,
  color: "white",
});
gsap.from("h1", {
  opacity: 0,
  duration: 2,
  delay: 1,
  y: 30,
  stagger: 0.5,
});
gsap.to(".box2", {
  x: 1000,
  duration: 2,
  delay: 1,
  repeat: -1,
  rotate: 360,
  backgroundColor: "blue",
  borderRadius: "50%",
  scale: 0.5,
  yoyo: true,
});
// without timeline
// gsap.to(".box3",{
//     x:1000,
//     duration:2,
//     delay:1,
//   })

// gsap.to(".box4",{
//     x:1000,
//     duration:2,
//     delay:3,
//     rotate:360
// })
// gsap.to(".box5",{
//     x:1000,
//     duration:2,
//     delay:5,
//     rotate:360,
//     backgroundColor:"blue"
// })

//with timeline

var t1 = gsap.timeline();
t1.to(".box3", {
  x: 1000,
  duration: 2,
  delay: 1,
});

t1.to(".box4", {
  x: 1000,
  duration: 2,
  rotate: 360,
});
t1.to(".box5", {
  x: 1000,
  duration: 2,
  rotate: 360,
  backgroundColor: "blue",
});

var t2 = gsap.timeline();
t2.from("h3", {
  opacity: 0,
  y: -30,
  duration: 1.5,
  delay: 1,
});
t2.from("h4", {
  opacity: 0,
  y: -30,
  duration: 1.5,
  stagger: 0.5,
});
t2.from("h5", {
  opacity: 0,
  y: 30,
  duration: 0.5,
  scale: 0.2,
});
