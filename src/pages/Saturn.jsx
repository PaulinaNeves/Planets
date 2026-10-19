import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Facts from "../components/saturn/Facts";
import Curiosity from "../components/saturn/Curiosity";
import PlanetsList from "../components/PlanetsList";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, SplitText } from "gsap/all";
import saturnFundo from "../assets/saturn/saturnFundo.png";


gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Saturn() {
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
        trigger: ".saturn-page",
        toggleActions: "play reverse play reverse",
      },

    });
  });

  return (
    <>
      <div className="h-200 w-screen bg-no-reapet bg-center " style={{backgroundImage: `url(${saturnFundo})`}}>
        <NavBar />
        <section className="flex saturn-page justify-items-center h-full w-full justify-center items-center ">
          <div className="lg:flex-1  w-full md:justify-items-center md:items-center md:justify-center  justify-items-center items-center justify-center m-8 text-white ">
            <h1 className="text-5xl split">Exploration</h1>
            <p className="split text-center ">
              The Cassini-Huygens mission studied Saturn, its rings, and moons for years. The Huygens probe landed on Titan in 2005, becoming the first spacecraft to land in the outer Solar System. 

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
