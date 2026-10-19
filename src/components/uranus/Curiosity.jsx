//import { BiCheck } from "react-icons/bi";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { FiSun } from "react-icons/fi";
import { IoEarth } from "react-icons/io5";
import { WiThermometer } from "react-icons/wi";
import { IoPlanetOutline } from "react-icons/io5";
import { ScrollTrigger, SplitText } from "gsap/all";
import uranusView from "../../assets/uranus/uranusView.png";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Curiosity() {
  useGSAP(() => {
    const split = SplitText.create(".uranus-curiosity-text", {
      type: "chars",
      mask: "chars",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".uranus-curiosity",
        toggleActions: "play reverse play reverse",
        start: "top 70%",
      },
    });

    tl.from(
      ".uranus-curiosity-img",
      {
        y: 50,

        stagger: "0.01",
      },
      0,
    ).from(
      split.chars,
      {
        opacity: 0,
        stagger: "0.01",
      },
      0,
    );
  });

  return (
    <>
      <div className="h-screen w-screen font-light">
        <section className="uranus-curiosity border-top-4 md:flex h-full w-full bg-center text-white flex" style={{backgroundImage:`url(${uranusView})`}}>
          <div className="flex flex-col flex-1 h-full justify-center items-center from-amber-950/90 via-amber-950/40 to-transparent">
            <div className="absolute">
              <div className="font-light ">
                <h2 className="uranus-curiosity-text text-5xl text-center">
                  Curiosities
                </h2>
                <ul className=" m-16">
                  <li className="lg:flex flex space-x-4 p-4">
                    {" "}
                    <FiSun className="text-2xl md:text-sm" />
                    <span className="uranus-curiosity-text">
                      One orbit takes about 84 Earth years.
                    </span>
                  </li>
                  <li className="lg:flex flex space-x-4 p-4">
                    <IoEarth className="text-2xl" />{" "}
                    <span className="uranus-curiosity-text">
                      Has a ring system.
                    </span>
                  </li>
                  <li className="lg:flex flex space-x-4 p-4">
                    <IoPlanetOutline className="text-2xl" />
                    <span className="uranus-curiosity-text">
                      Has a ring system.{" "}
                    </span>
                  </li>
                  <li className="lg:flex flex space-x-4 p-4">
                    <WiThermometer className="text-2xl" />
                    <span className="uranus-curiosity-text">
                      {" "}
                      Each season lasts about 21 years.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:flex-1 border-opacity-10 to-transparent flex items-center justify-center bg-[url('src/assets/uranus/uranusCuriosity.png')] "></div>
        </section>
      </div>
    </>
  );
}
