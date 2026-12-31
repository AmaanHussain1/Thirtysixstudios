import "./index.css";
import Canvas from "./Canvas";
import data from "./data";
import LocomotiveScroll from "locomotive-scroll";
import { use, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Circ, Expo } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const FEATURES_DATA = [
  {
    title: "Agile",
    description:
      "We live and breathe efficiency and are not limited by geography. Local to Amsterdam with hubs in London, Paris, Johannesburg, New York, and beyond, we curate the right team for each project and get moving swiftly.",
  },
  {
    title: "Innovative",
    description:
      "We use carefully crafted operational processes and new technology to ensure our initiatives run smoothly. This allows our lean and specialized team to maximize momentum and focus on what matters.",
  },
  {
    title: "Connected",
    description:
      "We are community-focused, and deliberate about challenging the status quo. Our people reflect today's realities and remain deeply connected to culture.",
  },
];

const ROLES_DATA = [
  "Project Managers",
  "Digital Producers",
  "Designers",
  "Illustrators",
  "Animators",
  "3D Artists",
  "Motion Designers",
  "Developers and Coders",
  "Creative Technologists",
  "Sound Engineers",
];

function App() {
  const [showCanvas, setShowCanvas] = useState(false);
  const headingRef = useRef(null);
  const growingSpan = useRef(null);
  const cursorRef = useRef(null);

  // Locomotive smooth scroll
  useEffect(() => {
    const locomotiveScroll = new LocomotiveScroll({
      lenisOptions: {
        lerp: 0.05,
        duration: 2,
        smoothWheel: true,
      },
    });
  }, []);

  // GSAP ScrollTrigger animation
  useGSAP(() => {
    const rows = gsap.utils.toArray(".feature-row");

    rows.forEach((row) => {
      const chars = row.querySelectorAll(".feature-char");

      gsap.fromTo(
        chars,
        {
          opacity: 0,
          x: 120,
          rotationX: 90,
          transformOrigin: "left center",
        },
        {
          opacity: 1,
          x: 0,
          rotateX: 0,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: {
            trigger: row,
            start: "top 85%",
            end: "top 35%",
            scrub: 1,
          },
        },
      );
    });
  }, []);

  // GSAP Hover Handlers for Roles Open rows
  const handleRoleMouseEnter = (e) => {
    const bg = e.currentTarget.querySelector(".role-bg");
    const text = e.currentTarget.querySelector(".role-text");

    gsap.to(bg, {
      y: "0%",
      backgroundColor: showCanvas ? "#000000" : "#ffffff",
      duration: 0.4,
      ease: "power3.out",
    });
    gsap.to(text, {
      color: showCanvas ? "#fd2c2a" : "#000000",
      duration: 0.3,
      ease: "power2.out",
    });
  };
  const handleRoleMouseLeave = (e) => {
    const bg = e.currentTarget.querySelector(".role-bg");
    const text = e.currentTarget.querySelector(".role-text");

    gsap.to(bg, {
      y: "100%",
      duration: 0.4,
      ease: "power3.inOut",
    });
    gsap.to(text, {
      color: showCanvas ? "#000000" : "#ffffff",
      duration: 0.3,
      ease: "power2.out",
    });
  };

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

  // Theme toggle handler
  const handleThemeToggle = (e) => {
    // Smoothly scroll back to the top when toggling the theme
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    setShowCanvas((prevShowCanvas) => {
      if (!prevShowCanvas) {
        gsap.set(growingSpan.current, {
          top: e.clientY,
          left: e.clientX,
        });

        gsap.to("body", {
          color: "#000000",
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
          color: "#ffffff",
          backgroundColor: "#000000",
          duration: 1.2,
          ease: "power2.inOut",
        });

        gsap.to(cursorRef.current, {
          backgroundColor: "fd2c2a",
          duration: 1.2,
          ease: "power2.inOut",
        });
      }

      return !prevShowCanvas;
    });
  };

  // GSAP "BRING THE HEAT" button
  const handleHeatMouseEnter = (e) => {
    const circle = e.currentTarget.querySelector(".heat-circle");
    const text = e.currentTarget.querySelector(".heat-text");

    gsap.to(circle, {
      scale: 25,
      opacity: 1,
      duration: 0.6,
      ease: "power3.out",
    });

    gsap.to(text, {
      color: "#fd2c2a",
      duration: 0.4,
      ease: "power2.out",
    });
  };
  const handleHeatMouseLeave = (e) => {
    const circle = e.currentTarget.querySelector(".heat-circle");
    const text = e.currentTarget.querySelector(".heat-text");

    gsap.to(circle, {
      scale: 0,
      opacity: 0,
      duration: 0.5,
      ease: "power3.inOut",
    });

    gsap.to(text, {
      color: "#000000",
      duration: 0.3,
      ease: "power2.out",
    });
  };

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
        <div className="relative z-[1] w-full border-t border-zinc-500/50">
          {FEATURES_DATA.map((item, rowIndex) => (
            <div
              key={rowIndex}
              className="feature-row flex flex-row items-center justify-between w-full px-6 py-20 border-b border-zinc-500/50"
            >
              {/* Left Side: Animated Bold Heading */}
              <div className="w-full overflow-hidden [perspective:1000px]">
                <h2 className="text-[7rem] font-normal tracking-tight leading-none flex flex-wrap">
                  {item.title.split("").map((char, charIndex) => (
                    <span
                      key={charIndex}
                      className="feature-char inline-block will-change-transform h-[7.5rem]"
                    >
                      {char}
                    </span>
                  ))}
                </h2>
              </div>
              {/* Right Side: Description Text */}
              <div className="w-full mt-6">
                <p className="text-base leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Roles Open Section */}
      <div className="relative w-full min-h-screen mt-32">
        {showCanvas &&
          data[2].map((canvasdets, index) => <Canvas details={canvasdets} />)}
        <div className="relative z-[1] w-full">
          {/* Header Row */}
          <div className="w-full px-[25%] py-7 flex items-center justify-between border-b border-zinc-500/40">
            <h3 className="text-base font-bold uppercase tracking-wider">
              ROLES OPEN
            </h3>
            <div className="w-12 h-7 rounded-full border border-zinc-500/60 flex items-center justify-center text-sm">
              —
            </div>
          </div>

          {/* Role Rows with GSAP bottom-to-top hover animation */}
          <div className="w-full">
            {ROLES_DATA.map((role, index) => (
              <div
                key={index}
                onMouseEnter={handleRoleMouseEnter}
                onMouseLeave={handleRoleMouseLeave}
                className="relative w-full px-[25%] py-5 border-b border-zinc-500/40 overflow-hidden cursor-pointer"
              >
                {/* Animated White Hover Background */}
                <div className="role-bg absolute inset-0 bg-white translate-y-full pointer pointer-events-none z-0"></div>
                {/* Role Title */}
                <p className="role-text relative z-[1] text-base font-normal">
                  {role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Spicy Theme Toggle Section */}
      <div className="relative w-full min-h-[80vh] flex items-center px-[25%] py-32">
        {showCanvas &&
          data[4].map((canvasdets, index) => <Canvas details={canvasdets} />)}
        <div className="relative z-[1] flex flex-col items-start">
          <h2 className="text-5xl font-normal tracking-tight leading-tight">
            Pssst. Looking for <br /> something spicy?
          </h2>
          <p className="text-sm leading-relaxed w-[380px] mt-32">
            Find the floating adjuma pepper or click the big red button below to
            unlock our fiery alter ego. Be warned, it’s hot in there! Don’t
            forget to turn on your sound.
          </p>
          <button
            onClick={handleThemeToggle}
            onMouseEnter={handleHeatMouseEnter}
            onMouseLeave={handleHeatMouseLeave}
            className={`heat-btn relative overflow-hidden mt-8 px-12 py-4 rounded-full bg-[#fd2c2a] text-black text-base font-medium uppercase tracking-wide cursor-pointer ${showCanvas ? "border border-black/40" : ""}`}
          >
            {/* Blooming black circle */}
            <span className="heat-circle absolute right-0 top-1/2 -translate-y-1/2 w-5 h-4 rounded-full bg-black opacity-0 scale-0 pointer-events-none z-0"></span>
            {/* Button text */}
            <span className="heat-text relative z-10 underline underline-offset-4">
              BRING THE HEAT!
            </span>
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
