import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";

const App = () => {
  const { contextSafe } = useGSAP();
  const boxRef = useRef();

  let boxAnimate = contextSafe(() => {
    console.log("hello");
    gsap.to(boxRef.current, {
      x: boxRef.current._toggled ? 0 : 100,
      scale: boxRef.current._toggled ? 1 : 0.5,
      duration: 1,
    });

    boxRef.current._toggled = !boxRef.current._toggled;
  });
  return (
    <>
      <button onClick={boxAnimate}>Animate</button>
      <div ref={boxRef} className="box"></div>
    </>
  );
};

export default App;
