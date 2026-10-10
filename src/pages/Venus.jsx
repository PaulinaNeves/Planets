import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Facts from "../components/venus/Facts";
import Curiosity from "../components/venus/Curiosity";
import PlanetsList from "../components/PlanetsList";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, SplitText } from "gsap/all";


gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Venus() {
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
        trigger: ".venus-page",
        toggleActions: "play reverse play reverse",
      },

    });
  });

  return (
    <>
      <div className="h-200 bg-[url('src/assets/venus.png')]  w-screen bg-no-reapet bg-center ">
        <NavBar />
        <section className="flex venus-page justify-items-center h-full w-full justify-center items-center ">
          <div className="lg:flex-1  w-full md:justify-items-center md:items-center md:justify-center  justify-items-center items-center justify-center m-8 text-white ">
            <h1 className="text-5xl split">Exploration</h1>
            <p className="split text-center ">
              Venus has been visited by several spacecraft, mainly from the
              former Soviet Union, the United States, Europe, and Japan.
            </p>{" "}
            <p className="split text-center">
              {" "}
              The Venera missions successfully landed on the surface and
              transmitted information back to Earth, although they survived only
              briefly because of the extreme conditions. New missions aim to
              understand why Venus evolved so differently from Earth.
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
