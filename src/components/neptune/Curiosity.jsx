//import { BiCheck } from "react-icons/bi";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { FiSun } from "react-icons/fi";
import { IoEarth, IoMoon } from "react-icons/io5";
import { IoPlanetOutline } from "react-icons/io5";
import { ScrollTrigger, SplitText } from "gsap/all";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Curiosity() {
  useGSAP(() => {
    const split = SplitText.create(".neptune-curiosity-text", {
      type: "chars",
      mask: "chars",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".neptune-curiosity",
        toggleActions: "play reverse play reverse",
        start: "top 70%",
      },
    });

    tl.from(
      ".neptune-curiosity-img",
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
        <section className="neptune-curiosity border-top-4 md:flex h-full w-full bg-center text-white flex bg-[url('src/assets/neptune/neptuneView.png')]">
          <div className="flex flex-col flex-1 h-full justify-center items-center from-amber-950/90 via-amber-950/40 to-transparent">
            <div className="absolute">
              <div className="font-light ">
                <h2 className="neptune-curiosity-text text-5xl text-center">Curiosities</h2>
                <ul className=" m-16">
                  <li className="lg:flex flex space-x-4 p-4">
                    {" "}
                    <FiSun className="text-2xl md:text-sm" />
                    <span className="neptune-curiosity-text">A year lasts about 165 Earth years.  </span>
                  </li>
                  <li className="lg:flex flex space-x-4 p-4">
                    <IoEarth className="text-2xl" />{" "}
                    <span className="neptune-curiosity-text">
                      {" "}
                     
                      Similar in size to Earth. 
                    </span>
                  </li>
                  <li className="lg:flex flex space-x-4 p-4">
                    <IoPlanetOutline className="text-2xl" />
                    <span className="neptune-curiosity-text">First planet discovered through mathematical predictions. </span>
                  </li>
                  <li className="lg:flex flex space-x-4 p-4">
                    <IoMoon className="text-2xl" />
                    <span className="neptune-curiosity-text">Triton has a retrograde orbit. 
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:flex-1 border-opacity-10 to-transparent flex items-center justify-center bg-[url('src/assets/neptune/neptuneCuriosity.png')] "></div>
        </section>
      </div>
    </>
  );
}
