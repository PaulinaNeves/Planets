import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Facts from "../components/jupter/Facts";
import Curiosity from "../components/jupter/Curiosity";
import PlanetsList from "../components/PlanetsList";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, SplitText } from "gsap/all";
import JupiterFundo from "../assets/jupter/JupiterFundo.png";


gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Jupter() {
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
        trigger: ".jupter-page",
        toggleActions: "play reverse play reverse",
      },

    });
  });

  return (
    <>
      <div className="h-200 w-screen bg-no-reapet bg-cover ">
        <NavBar />
        <section className="flex jupter-page justify-items-center h-full w-full justify-center items-center " style={{backgroundImage: `url(${JupiterFundo})`}}>
          <div className="lg:flex-1  w-full md:justify-items-center md:items-center md:justify-center  justify-items-center items-center justify-center m-8 text-white ">
            <h1 className="text-5xl split">Exploration</h1>
            <p className="split text-center ">
             Voyager, Galileo, and Juno have studied Jupiter. Juno focuses on its atmosphere, magnetic field, and internal structure, while moons such as Europa are of particular scientific interest. 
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
