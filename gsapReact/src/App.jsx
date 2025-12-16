import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const App = () => {
  const randomX = gsap.utils.random(-500, 500, 100);
  const randomY = gsap.utils.random(-500, 500, 100);
  const randomRotate = gsap.utils.random(-360, 360, 30);
  const [xValue, setXValue] = useState(0);
  const [yValue, setYValue] = useState(0);
  const [rotateValue, setRotateValue] = useState(0);

  const imageRef = useRef();

  useGSAP(() => {
    gsap.to(imageRef.current, {
      x: xValue,
      y: yValue,
      rotate: rotateValue,
      duration: 0.5,
    });
  }, [xValue, yValue, rotateValue]);

  return (
    <main>
      <img
        ref={imageRef}
        onClick={() => {
          setXValue(randomX);
          setYValue(randomY);
          setRotateValue(randomRotate);
        }}
        src="https://png.pngtree.com/recommend-works/png-clipart/20250209/ourmid/pngtree-pink-butterflies-flying-png-image_15339486.png"
        alt=""
      />
    </main>
  );
};

export default App;
