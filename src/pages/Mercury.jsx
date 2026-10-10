import Footer from "../components/Footer";
import Curiosity from "../components/mercury/Curiosity";
import Facts from "../components/mercury/Facts";
import NavBar from "../components/NavBar";
import PlanetsList from "../components/PlanetsList";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, SplitText } from "gsap/all";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Mercury() {
  useGSAP(() => {
    const mercuryText = SplitText.create(".mercuryText", {
      type: "words, chars",
      mask: "chars",
    });

    gsap.from(mercuryText.chars, {
      
    opacity:0,
    stagger: 0.01,

      ScrollTrigger: {
        trigger: ".mercury-page",
        toggleActions: "play reverse play reverse",  
      },
    });
  });
  return (
    <>
      <NavBar />
      <div className="h-screen ">
        <section className="mercury-page outline-4 bg-center outline-amber-50 items-center bg-[url('src/assets/mercuryPanet.png')] flex flex-row bg-amber-950/90 justify-center h-full w-screen lg:flex text-wrap justify-items-center">
         

          <div
            className="flex-2 w-full md:justify-items-center md:items-center md:justify-center  justify-items-center items-center justify-center m-8 text-white "

          >
            <h1 className="mercuryText text-5xl split text-white">Exploration</h1>
            <p className=" mercuryText mx-w-xl m-16 text-center">
              Mercury has been explored by only a few spacecraft because
              reaching the planet is technically challenging. Mariner 10 was the
              first spacecraft to visit Mercury, while MESSENGER became the
              first to orbit the planet and mapped almost its entire surface.
            </p>
            <p className="mercuryText mx-w-xl m-16 text-center">
              Today, BepiColombo is continuing the exploration of Mercury,
              studying its surface, magnetic field, interior and unusual
              environment near the Sun.
            </p>
          </div>

           <div
            className="flex-1/4  flex h-full bg-center bg-no-repeat w-screen"
          ></div>
        </section>
        
      </div>
      <Facts />
      <Curiosity />
      <PlanetsList />
      <Footer />
    </>
  );
}
