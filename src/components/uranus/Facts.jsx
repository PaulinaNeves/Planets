import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, SplitText } from "gsap/all";
import uranusImage from "../../assets/uranus/uranusImage.png";

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

export default function Facts() {
  const facts = [
    {
      id: 1,
      fact: "Ice giant with a blue-green appearance. ",
    },
    {
      id: 2,
      fact: "Methane gives it its distinctive color. ",
    },
    {
      id: 3,
      fact: "Has thin, dark rings and many moons. ",
    },
    {
      id: 4,
      fact: "Extremely cold due to its distance from the Sun. ",
    },
  ];

  useGSAP(() => {
    const uranusText = SplitText.create(".uranusText", {
      type: "words, chars",
      mask: "chars",
    });

    gsap.from(uranusText.chars, {
      opacity: 0,
      y: 20,
      stagger: 0.02,

      scrollTrigger: {
        trigger: ".uranus-facts",
        start: "top bottom",
        toggleActions: "play reverse play reverse",
      },
    });
  });

  return (
    <section className="uranus-facts min-h-screen w-full overflow-hidden bg-black lg[url('./assets/space.png')] text-white">
      <div className="flex min-h-screen w-full items-center">
        {/* IMAGEM */}
        <div
          className="
            hidden
            h-screen
            w-1/2
            items-center
            justify-center
            lg:flex
          "
        >
          <img
            src={uranusImage}
            alt="Planet uranus"
            className="
              h-full
              w-full
              max-w-162.5
              object-contain
            "
          />
        </div>
        {/* TEXTO */}
        <div
          className="
            uranusText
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
      </div>
    </section>
  );
}
