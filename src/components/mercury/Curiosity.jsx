//import { BiCheck } from "react-icons/bi";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { FiSun } from "react-icons/fi";
import { WiThermometer } from "react-icons/wi";
import { SlCalender } from "react-icons/sl";
import { IoPlanetOutline } from "react-icons/io5";
import { ScrollTrigger, SplitText } from "gsap/all";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Curiosity() {
  useGSAP(() => {
    const split = SplitText.create(".mercury-curiosity-text", {
      type: "chars",
      mask: "chars",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".mercury-curiosity",
        toggleActions: "play reverse play reverse",
        start: "top 70%",
      },
    });

    tl.from(
      ".mercury-curiosity-img",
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
      <div className="h-screen w-screen border-amber-100 border-b-2 font-light">
        <section className="mercury-curiosity border-top-4 border-amber-300 md:flex h-full w-full bg-amber-950/90">
          <div className="flex flex-col flex-1 h-full justify-center items-center from-amber-950/90 via-amber-950/40 to-transparent">
            <div className="absolute">
              <div className="font-light text-white">
                <h2 className="mercury-curiosity-text text-5xl text-center">Curiosities</h2>
                <ul className=" m-16">
                  <li className="flex space-x-4 p-4">
                    {" "}
                    <SlCalender className="text-2xl" />
                    <span className="mercury-curiosity-text"> A year on Mercury lasts only 88 Earth days.</span>
                  </li>
                  <li className="flex space-x-4 p-4">
                    <FiSun className="text-2xl" />{" "}
                    <span className="mercury-curiosity-text">
                      {" "}
                      A solar day on Mercury lasts about 176 Earth days.
                    </span>
                  </li>
                  <li className="flex space-x-4 p-4">
                    <IoPlanetOutline className="text-2xl" />
                    <span className="mercury-curiosity-text">It is the smallest planet in the Solar System.</span>
                  </li>
                  <li className="flex space-x-4 p-4">
                    <WiThermometer className="text-2xl" />
                    <span className="mercury-curiosity-text">
                      {" "}
                      It experiences extreme temperature variations between day
                      and night.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex-1  border-opacity-10 to-transparent flex items-center justify-center bg-[url('src/assets/Mercury/mercuryCuriosity.png')] "></div>
        </section>
      </div>
    </>
  );
}
