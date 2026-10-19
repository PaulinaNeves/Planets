import Footer from "../components/Footer";
import Curiosity from "../components/mercury/Curiosity";
import Facts from "../components/mercury/Facts";
import NavBar from "../components/NavBar";
import PlanetsList from "../components/PlanetsList";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, SplitText } from "gsap/all";
import mercuryFundo from "../assets/mercury/mercuryFundo.png";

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
        <section className="mercury-page bg-center items-center flex flex-row justify-center h-full w-screen lg:flex justify-items-center" style={{backgroundImage: `url(${mercuryFundo})`}}>
         

          <div
            className="lg:flex-1 w-full md:justify-items-center md:items-center md:justify-center  justify-items-center items-center justify-center m-8 text-white "

          >
            <h1 className="mercuryText text-4xl split text-center lg:text-5xl text-white">Exploration</h1>
            <p className=" mercuryText mx-w-xl m-16 text-center">
            Mercury has been explored by Mariner 10, MESSENGER, and BepiColombo to study its composition, magnetic field, and role in the Solar System. 
            </p>
          </div>

           <div
            className="flex-1  flex h-full bg-center bg-no-repeat w-screen"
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
