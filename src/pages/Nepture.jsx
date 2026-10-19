import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Facts from "../components/neptune/Facts";
import Curiosity from "../components/neptune/Curiosity";
import PlanetsList from "../components/PlanetsList";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, SplitText } from "gsap/all";
import neptuneFundo from "../assets/neptune/neptuneFundo.png";


gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Neptune() {
  useGSAP(() => {
    const split = SplitText.create(".split", {
      type: "words, chars",
      mask: "chars",
    });

    gsap.from(split.chars, {
      stagger: 0.02,
      opacity: 0,

      scrollTrigger: {
        start: "top 70%",
        trigger: ".neptune-page",
        toggleActions: "play reverse play reverse",
      },

    });
  });

  return (
    <>
      <div className="h-200  w-screen bg-no-reapet bg-center " style={{backgroundImage: `url(${neptuneFundo})`}}>
        <NavBar />
        <section className="flex neptune-page justify-items-center h-full w-full justify-center items-center ">
          <div className="lg:flex-1  w-full md:justify-items-center md:items-center md:justify-center  justify-items-center items-center justify-center m-8 text-white ">
            <h1 className="text-5xl split">Exploration</h1>
            <p className="split text-center ">
             Voyager 2 visited Neptune in 1989, studying its atmosphere, rings, storms, and moons. Since then, telescopes have continued observing the planet and its system. 
            </p>
          </div>
          <div className="h-full flex flex-1 justify-center items-center"></div>
        </section>
      </div>
      <Facts />
      <Curiosity />
      <PlanetsList />
      <Footer />
    </>
  );
}
