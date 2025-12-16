let breakText = () => {
  let h1 = document.querySelector("h1");
  let h1Text = h1.textContent;
  spiltedText = h1Text.split("");
  let clutter = "";
  spiltedText.forEach((e, i) => {
    let halfVal = spiltedText.length / 2;
    if (i < halfVal) {
      clutter += `<span class="a">${e}</span>`;
    } else {
      clutter += `<span class="b">${e}</span>`;
    }
  });
  h1.innerHTML = clutter;
};
breakText();
gsap.from("h1 .a", {
  y: 80,
  duration: 0.6,
  delay: 0.5,
  opacity: 0,
  stagger: 0.15,
});
gsap.from("h1 .b", {
  y: 80,
  duration: 0.6,
  opacity: 0,
  delay: 0.5,
  stagger: -0.15,
});
