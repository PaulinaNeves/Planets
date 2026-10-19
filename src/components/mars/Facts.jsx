import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, SplitText } from "gsap/all";

import marsPlanet from "../../assets/mars/marsPlanet.png";

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

export default function Facts() {
  const facts = [
    {
      id: 1,
      fact: "Rocky planet with a dense CO₂ atmosphere.",
    },
    {
      id: 2,
      fact: "Has volcanoes, mountains, and vast plains.",
    },
    {
      id: 3,
      fact: "Extremely high surface temperatures.",
    },
    {
      id: 4,
      fact: "Rotates slowly in the opposite direction.",
    },
  ];

  useGSAP(() => {
    const venusText = SplitText.create(".venusText", {
      type: "words, chars",
      mask: "chars",
    });

    gsap.from(venusText.chars, {
      opacity: 0,
      y: 20,
      stagger: 0.02,

      scrollTrigger: {
        trigger: ".venus-facts",
        start: "top bottom",
        toggleActions: "play reverse play reverse",
      },
    });
  });

  return (
    <>
      <div className="h-screen w-screen">
        <section className="flex text-white h-full w-full">
          <div className="flex flex-1 items-center justify-center flex-col h-full">
            <img src={marsPlanet} alt="Earth Image" srcset="" />
            
          </div>
           <div
          className="
            venusText
            flex
            w-full
            flex-col
            justify-center
            px-8
            py-16
            sm:px-12
            md:px-16
            lg:w-1/2
          "
        >
          <h1 className="mb-10 text-center text-4xl font-normal sm:text-5xl lg:text-left">
            Facts
          </h1>

          <ul className="mx-auto w-full max-w-xl space-y-6 text-left">
            {facts.map((data) => (
              <li
                key={data.id}
                className="relative pl-6 text-base leading-7 sm:text-lg"
              >
                <span className="absolute left-0 top-3 h-2 w-2 rounded-full bg-amber-300" />

                {data.fact}
              </li>
            ))}
          </ul>
        </div>
        </section>
      </div>
    </>
  );
}
