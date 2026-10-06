/* eslint-disable react-hooks/rules-of-hooks */
import { useState, useRef } from "react";
import venusBigImage from "../assets/venus/venusBigImage.png";
import MercuryFactas from "../assets/Mercury/MercuryFacts.png";


export default function PlanetsList() {
  const cards = [
    {
      id: 1,
      image: {MercuryFactas},
      title: "Mercury",
      info: "Mercury is the closest planet to the Sun and the smallest planet in the Solar System...",
      link: "/Mercury",
      /*  style: "size-60 rounded-br-full", */
    },
    {
      id: 2,
      image: {venusBigImage},
      title: "Venus",
      info: "Venus is the second planet from the Sun and is similar in size and composition to Earth...",
      link: "/Venus",
    },
    {
      id: 3,
      image: "src/assets/space.png",
      title: "Earth",
      info: "Earth is the third planet from the Sun and the only known world where life exists...",
      link: "/Earth",
    },
    {
      id: 4,
      image: "",
      title: "Mars",
      info: "Mars is the fourth planet from the Sun and is known as the “Red Planet” because...",
      link: "/Mars",
    },
    {
      id: 5,
      image: "",
      title: "Jupter",
      info: "Jupiter is the fifth planet from the Sun and the largest planet in the Solar System...",
      link: "",
    },
    {
      id: 6,
      image: "",
      title: "Saturn",
      info: "Saturn is the sixth planet from the Sun and the second-largest planet in the Solar System...",
      link: "",
    },
    {
      id: 7,
      image: "",
      title: "Uranus",
      info: "Uranus is the seventh planet from the Sun and an ice giant with a blue-green appearance...",
      link: "",
    },
    {
      id: 8,
      image: "",
      title: "Neptune",
      info: "Neptune is the eighth and most distant planet in the Solar System. It is an ice giant known...",
      link: "",
    },
  ];
  const [carousel, setCarousel] = useState(0);
  /*   const card = carouselRef.current.children(0); */

  const handleNext = () => {
    const viewportRef = useRef(null);
    const trackRef = useRef(null);
    const cardRef = useRef(null);

    const cardWidth = cardRef.current.offsetWidth;
    const gap = parseFloat(getComputedStyle(trackRef.current).columnGap);
    const movement = gap + cardWidth;
    const maxPosition =
      trackRef.current.scrollWidth - viewportRef.current.clientWidth;

    setCarousel((current) => {
      const nextPosition = current - movement;

      return Math.max(nextPosition, -maxPosition);
    });
  };

  const handlePrevious = () => {
    setCarousel((carousel) => carousel + 250);
  };

  return (
    <>
      <div className="min-h-screen w-screen bg-gray-200 py-16">
        <section className="mx-auto w-full max-w-7xl px-6">
          <h1 className="mb-4 text-4xl md:text-5xl text-black">
            Discover more topics!!
          </h1>
          <div className="flex items-center gap-4">
            {/* BOTÃO ANTERIOR */}
            <button
              onClick={handlePrevious}
              type="button"
              className="shrink-0 rounded-full bg-violet-800 px-4 py-2 text-white"
            >
              ←
            </button>
            <div className="w-full h-full overflow-hidden">
              <div
                className="flex gap-12 p-13 transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(${carousel}px)`,
                }}
              >
                {cards.map((item) => (
                  <div
                    key={item.id}
                    className="flex-none sm:w-60 w-[80vw] snap-center max-h-120 max-w-60 border-2 border-amber-300 flex-col hover:shadow-amber-300 overflow-hidden rounded-2xl bg-amber-200 shadow-2xl"
                  >
                    {/* IMAGEM */}
                    <div
                      className="h-50 w-full max-w-60 shrink-0 rounded-tr-2xl rounded-tl-2xl rounded-ee-[68px] bg-cover bg-center bg-no-repeat"
                      style={{
                        backgroundImage: `url(${item.image})`,
                      }}
                    />

                    {/* CONTEÚDO */}
                    <div className="flex flex-1 flex-col items-center p-4">
                      <h2 className="text-center text-2xl">{item.title}</h2>

                      <p className="mt-3 text-center text-sm">{item.info}</p>

                      {/* BOTÃO */}
                      <a href={item.link} className="mt-auto">
                        <button
                          type="button"
                          className="rounded-sm text-white shadow-2xl bg-violet-800 px-8 py-2"
                        >
                          Read More!
                        </button>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={handleNext}
              type="button"
              className="shrink-0 rounded-full bg-violet-800 px-4 py-2 text-white"
            >
              →
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
