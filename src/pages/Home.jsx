import { useGSAP } from "@gsap/react";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/all";
import PlanetsList from "../components/PlanetsList";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Home() {
  const styles = {
    link: "bg-violet-900 shadow-lg transition-colors duraction-900 hover:shadow-amber-200 hover:bg-amber-100 hover:text-violet-900 p-6 rounded-lg",
  };
useGSAP(()=>{
  
    gsap.to(".aircraft",{
    y: 200,
    opacity:0,
    duration: 2,

    scrollTrigger:{
      trigger:".container",
      stagger: "true",
      start: "top bottom",
      toggleActions:" play reverse play reverse"

    }
    
  });
});
  return (
    <>
      {/*  */}
      <div className="h-screen w-full bg-[url('/src/assets/space.png')] bg-center relative">
        <NavBar />
        <section className="container h-full mx-auto justify-items-center items-center flex">
          <div className="text-center lg:flex-4 ">
            <div className="font-mono text-5xl text-bold text-white">
              Explore the Solar System <br /> and <br /> discover every planet!
            </div>
            <div className="bg-amfber-600 justify-between text-2xl p-6 justify-items-center text-bold flex text-white">
              <div className="bg-ambfer-800 space-x-10 md:flex-1 md:space-y-4 sm:flex-2">
                <button className={styles.link} type="button">
                  Get Start
                </button>
                <button className={styles.link} type="button">
                  Explore
                </button>
              </div>
            </div>
          </div>

          <div className="flex-3 ">
            <img
              src="./src/assets/aircrapt.png"
              className="w-screen mask-y-from-75% hover:shadow-2xs aircraft hover:shadow-amber-50 h-screen"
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
