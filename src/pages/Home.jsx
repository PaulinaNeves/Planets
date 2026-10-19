import { useGSAP } from "@gsap/react";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import PlanetsList from "../components/PlanetsList";
import space from "../assets/space.png";
import aircraft from "../assets/aircrapt.png";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Home() {
  const styles = {
    link: "bg-violet-900 shadow-lg transition-colors duration-900 hover:shadow-amber-200 hover:bg-amber-100 hover:text-violet-900 p-6 rounded-lg",
  };

  useGSAP(() => {
    gsap.to(".aircraft", {
      y: 200,
      opacity: 0,
      duration: 2,

      scrollTrigger: {
        trigger: ".container",
        stagger: "true",
        start: "top bottom",
        toggleActions: " play reverse play reverse",
      },
    });
  });

  return (
    <>
      <div
        className="min-h-screen w-full bg-cover bg-center relative"
        style={{ backgroundImage: `url(${space})` }}
      >
        <NavBar />

       <section className="container mx-auto min-h-screen max-w-7xl px-4 flex flex-col md:flex-row items-center justify-center gap-8">
          <div className="text-center w-full flex-1 min-w-0 flex flex-col items-center justify-center">
            <div className="font-mono text-3xl md:text-5xl text-white">
              Explore the Solar System <br /> and <br /> discover every planet!
            </div>

            <div className="justify-center text-xl md:text-2xl p-6 flex text-white">
              <div className="flex flex-wrap justify-center gap-4">
                <button className={styles.link} type="button">
                  Get Start
                </button>

                <button className={styles.link} type="button">
                  Explore
                </button>
              </div>
            </div>
          </div>

          <div className="hidden flex-1 min-w-0 w-full lg:flex justify-center">
            <img
              src={aircraft}
              className="aircraft w-full max-w-xl object-contain mask-y-from-75% hover:shadow-2xs hover:shadow-amber-50"
              alt="Rocket"
            />
          </div>
        </section>
      </div>

      <PlanetsList />
      <Footer />
    </>
  );
}