import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, SplitText } from "gsap/all";
import saturnImage from "../../assets/saturn/saturnImage.png";

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

export default function Facts() {
  const facts = [
    {
      id: 1,
      fact: "Second-largest planet in the Solar System.",
    },
    {
      id: 2,
      fact: "Gas giant made mainly of hydrogen and helium.",
    },
    {
      id: 3,
      fact: "Has rings made of ice, dust, and rock.",
    },
    {
      id: 4,
      fact: "Titan has lakes and rivers of liquid methane. ",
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
    <section className="venus-facts min-h-screen w-full overflow-hidden bg-black lg[url('./assets/space.png')] text-white">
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
            src={saturnImage}
            alt="Planet Venus"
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
      </div>
    </section>
  );
}
