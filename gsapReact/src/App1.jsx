import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const App = () => {
  const boxRef = useRef();
  useGSAP(() => {
    gsap.to(".box", {
      x: 1000,
      duration: 2,
      delay: 1,
      repeat: -1,
      rotate: 360,
      backgroundColor: "blue",
      borderRadius: "50%",
      scale: 0.5,
    });
    gsap.to(boxRef.current, {
      x: 1000,
      duration: 2,
      delay: 1,
      scale: 0.5,
    });
  });
  return (
    <>
      <main>
        <div className="box"></div>
        <div ref={boxRef} className="box1"></div>
      </main>
    </>
  );
};

export default App;
