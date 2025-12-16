import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const App = () => {
  useGSAP(
    () => {
      gsap.to(".box", {
        rotate: 360,
        background: "linear-gradient(rgb(158, 84, 84), rgb(82, 82, 174))",
        borderRadius: "50%",
        scale: 0.5,
        duration: 1,
        delay: 0.5,
      });
    },
    { scope: ".cont1" }
  );
  return (
    <>
      <main>
        <div className="cont1">
          <div className="box"></div>
          <div className="circle"></div>
        </div>
        <div className="cont2">
          <div className="box"></div>
          <div className="circle"></div>
        </div>
      </main>
    </>
  );
};

export default App;
