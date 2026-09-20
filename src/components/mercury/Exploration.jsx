import { gsap } from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Exploration() {
  useGSAP(() => {
    const split = SplitText.create(".mercury-exploration-text",
      { type: "words, chars",
        mask: "chars",
      });

    const tl = gsap.timeline({
        scrollTrigger:{
          trigger: ".mercury-exploracton",
        toggleActions: "play reverse play reverse",      
        start: "top 70%",
        }
    })

     tl.from(".mercury-curiosity-img", {
      y: 50,
      opacity: 0,
      stagger: "0.01",
    },0).from(split.chars, {
      opacity: 0,
      stagger: "0.01",
    },0);
  });
  return (
    <>
      <div className="h-screen w-screen">
        <section className="mercury-exploration md:flex h-full">
           <div className=" flex flex-1 bg-violet-900 items-center justify-center">
            <img
              className="mercury-exploration-img"
              src="src/assets/mercury.png"
              width={600}
              alt="mercury facts"
            />
          </div>

          <div className="mercury-exploration-text flex flex-1 flex-col items-center justify-center">
            <h1 className="text-5xl">Exploration of Mercury</h1>

            <p className="mx-w-xl m-8 text-center">
              Mercury has been explored by only a few spacecraft because
              reaching the planet is technically challenging. Mariner 10 was the
              first spacecraft to visit Mercury, while MESSENGER became the
              first to orbit the planet and mapped almost its entire surface.
            </p>
            <p className="mx-w-xl m-8 text-center">
              Today, BepiColombo is continuing the exploration of Mercury,
              studying its surface, magnetic field, interior and unusual
              environment near the Sun.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
