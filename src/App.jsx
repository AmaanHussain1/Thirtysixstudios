import "./index.css";
import Canvas from "./Canvas";
import data from "./data";
import LocomotiveScroll from "locomotive-scroll";
import { use, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Circ, Expo } from "gsap/all";

function App() {
  const [showCanvas, setShowCanvas] = useState(false);
  const headingRef = useRef(null);
  const growingSpan = useRef(null);
  const cursorRef = useRef(null);

  useEffect(() => {
    const locomotiveScroll = new LocomotiveScroll();
  }, []);

  // Custom cursor
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    // Set initial center alignment
    gsap.set(cursor, { xPercent: -50, yPercent: -50 });

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.4, ease: "power3" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.4, ease: "power3" });

    const handleMouseMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Cursor color transition
  useEffect(() => {
    if (!cursorRef.current) return;

    gsap.to(cursorRef.current, {
      backgroundColor: showCanvas ? "#fffff" : "#fd2c2a",
      duration: 0.8,
      ease: "power2.inOut",
    });
  }, [showCanvas]);

  useEffect(() => {
    const handleClick = (e) => {
      setShowCanvas((prevShowCanvas) => {
        if (!prevShowCanvas) {
          gsap.set(growingSpan.current, {
            top: e.clientY,
            left: e.clientX,
          });

          gsap.to("body", {
            color: "#000",
            backgroundColor: "#fd2c2a",
            duration: 1.2,
            ease: "power2.inOut",
          });

          gsap.to(cursorRef.current, {
            backgroundColor: "#ffffff",
            duration: 1.2,
            ease: "Power2.inOut",
          });

          gsap.to(growingSpan.current, {
            scale: 1000,
            duration: 2,
            ease: "power2.inOut",
            onComplete: () => {
              gsap.set(growingSpan.current, {
                scale: 0,
                clearProps: "all",
              });
            },
          });
        } else {
          gsap.to("body", {
            color: "#fff",
            backgroundColor: "#000",
            duration: 1.2,
            ease: "power2.inOut",
          });

          gsap.to(cursorRef.current, {
            backgroundColor: "fd2c2a",
            duration: 1.2,
            ease: "power2.inOut",
          })
        }

        return !prevShowCanvas;
      });
    };

    const headingElement = headingRef.current;
    headingElement.addEventListener("click", handleClick);

    // Clean up event listener on unmount
    return () => headingElement.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      {/* Custom Cursor */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-5 h-5 rounded-full pointer-events-none z-[999] bg-[#fd2c2a]"
      ></div>

      <span
        ref={growingSpan}
        className="growing rounded-full block fixed top-[-20px] left-[20px] w-5 h-5"
      ></span>
      <div className="relative w-full min-h-screen font-['Inter_Tight',sans-serif]">
        {showCanvas &&
          data[0].map((canvasdets, index) => <Canvas details={canvasdets} />)}
        <div className="w-full relative z-[1] h-screen">
          <nav className="flex w-full p-5 justify-between z-50">
            <div className="brand text-2xl font-semibold">Thirtysixstudio</div>
            <div className="links flex gap-10">
              {["Home", "About", "Projects", "Contact"].map((link, index) => (
                <a
                  key={index}
                  href={`#${link.toLowerCase()}`}
                  className="text-md hover:text-gray-300"
                >
                  {link}
                </a>
              ))}
            </div>
          </nav>
          <div className="textContainer px-[20%]">
            <div className="text w-[60%]">
              <h3 className="text-4xl leading-[1.3]">
                At Thirtysixstudio, we build digital assets and immersive
                experiences for purposeful brands.
              </h3>
              <p className="text-md w-[80%] mt-7 font-normal">
                We're a boutique production studio focused on design, animation,
                and technology, constantly rethinking what digital craft can do
                for present-day ads and campaigns.
              </p>
              <p className="text-md mt-7">Scroll</p>
            </div>
          </div>
          <div className="overflow-x-hidden w-full ">
            <div className="w-full absolute bottom-0 left-0">
              <h1
                ref={headingRef}
                className="text-[15rem] font-normal tracking-tight leading-none pl-5"
              >
                Thirtysixstudio
              </h1>
            </div>
          </div>
        </div>
      </div>
      <div className=" relative w-full h-screen mt-32 px-10">
        {showCanvas &&
          data[1].map((canvasdets, index) => <Canvas details={canvasdets} />)}
        <div className="relative z-[1]">
          <h1 className="text-8xl tracking-tighter">About The Brand</h1>
          <p className="text-4xl leading-[1.5] w-[80%] mt-10 font-light">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Provident
            odio magnam explicabo fugit! Incidunt, vitae? Provident rem ratione
            alias, architecto exercitationem in quae voluptates sed reiciendis
            dolores, repellendus et facere.
          </p>

          <img
            className="w-[40%] mt-10"
            src="https://directus.funkhaus.io/assets/b3b5697d-95a0-4af5-ba59-b1d423411b1c?withoutEnlargement=true&fit=outside&width=1400&height=1400"
            alt=""
          />
        </div>
      </div>
    </>
  );
}

export default App;
