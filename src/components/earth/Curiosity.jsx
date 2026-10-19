//import { BiCheck } from "react-icons/bi";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { FiSun } from "react-icons/fi";
import { IoEarth } from "react-icons/io5";
import { WiThermometer } from "react-icons/wi";
import { IoPlanetOutline } from "react-icons/io5";
import { ScrollTrigger, SplitText } from "gsap/all";
import earthView from "../../assets/earth/earthView.png";
gsap.registerPlugin(SplitText, ScrollTrigger);

export default function Curiosity() {
     useGSAP(() => {
    const split = SplitText.create(".venus-curiosity-text", {
      type: "chars",
      mask: "chars",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".venus-curiosity",
        toggleActions: "play reverse play reverse",
        start: "top 70%",
      },
    });

    tl.from(
      ".venus-curiosity-img",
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
      <div className="h-screen w-screen">
     <section
  className="flex text-white h-full w-full justify-center items-center bg-center bg-cover"
  style={{ backgroundImage: `url(${earthView})` }}
>
         <div className="lg:flex flex-col flex-1 h-full justify-center items-center from-amber-950/90 via-amber-950/40 to-transparent">
                    <div className="absolute">
                      <div className="font-light ">
                        <h2 className="venus-curiosity-text text-5xl text-center">Curiosities</h2>
                        <ul className=" m-16">
                          <li className="lg:flex flex space-x-4 p-4">
                            {" "}
                            <FiSun className="text-2xl md:text-sm" />
                            <span className="venus-curiosity-text">A day lasts longer than a year.  </span>
                          </li>
                          <li className="lg:flex flex space-x-4 p-4">
                            <IoEarth className="text-2xl" />{" "}
                            <span className="venus-curiosity-text">
                              {" "}
                             
                              Similar in size to Earth. 
                            </span>
                          </li>
                          <li className="lg:flex flex space-x-4 p-4">
                            <IoPlanetOutline className="text-2xl" />
                            <span className="venus-curiosity-text">It is the smallest planet in the Solar System.</span>
                          </li>
                          <li className="lg:flex flex space-x-4 p-4">
                            <WiThermometer className="text-2xl" />
                            <span className="venus-curiosity-text">
                              {" "}
                              Hottest planet in the Solar System.
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
          <div className="flex flex-1 flex-col h-full">

          </div>
        </section>
      </div>
    </>
  );
}
