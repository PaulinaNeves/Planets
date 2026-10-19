
//import { BiCheck } from "react-icons/bi";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { FiSun } from "react-icons/fi";
import { IoEarth } from "react-icons/io5";
import { IoMoon } from "react-icons/io5";
import { IoPlanetOutline } from "react-icons/io5";
import { ScrollTrigger, SplitText } from "gsap/all";
import jupterView from "../../assets/jupter/jupterView.png";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Curiosity() {
  useGSAP(() => {
    const split = SplitText.create(".jupter-curiosity-text", {
      type: "chars",
      mask: "chars",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".jupter-curiosity",
        toggleActions: "play reverse play reverse",
        start: "top 70%",
      },
    });

    tl.from(
      ".jupter-curiosity-img",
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
        <section
  className="jupter-curiosity border-top-4 md:flex h-full w-full bg-center text-white flex"
  style={{ backgroundImage: `url(${jupterView})` }}
>
          <div className="flex flex-col flex-1 h-full justify-center items-center from-amber-950/90 via-amber-950/40 to-transparent">
            <div className="absolute">
              <div className="font-light ">
                <h2 className="jupter-curiosity-text text-5xl text-center">Curiosities</h2>
                <ul className=" m-16">
                  <li className="lg:flex flex space-x-4 p-4">
                    {" "}
                    <FiSun className="text-2xl md:text-sm" />
                    <span className="jupter-curiosity-text">A day lasts about 10 hours. </span>
                  </li>
                  <li className="lg:flex flex space-x-4 p-4">
                    <IoEarth className="text-2xl" />{" "}
                    <span className="jupter-curiosity-text">
                      Has the Great Red Spot. 
                    </span>
                  </li>
                  <li className="lg:flex flex space-x-4 p-4">
                    <IoPlanetOutline className="text-2xl" />
                    <span className="jupter-curiosity-text">Ganymede is larger than Mercury. </span>
                  </li>
                  <li className="lg:flex flex space-x-4 p-4">
                    <IoMoon className="text-2xl" />
                    <span className="jupter-curiosity-text">
                      {" "}Has dozens of known moons. 
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

           <div className="lg:flex-1 border-opacity-10 to-transparent flex items-center justify-center"></div>
        </section>
      </div>
    </>
  );
}
