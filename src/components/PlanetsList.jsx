import { useEffect, useState } from "react";
import venusBigImage from "../assets/venus/venusBigImage.png";
import mercuryImage from "../assets/mercury/mercuryImage.png";
import earthPlanet from "../assets/earth/earthPlanet.png";
import marsPlanet from "../assets/mars/marsPlanet.png";
import jupterPlanet from "../assets/jupter/jupterPlanet.png";
import saturnImage from "../assets/saturn/saturnImage.png";
import uranusImage from "../assets/uranus/uranusImage.png";
import neptuneImage from "../assets/neptune/neptuneImage.png";
import space from "../assets/space.png";

export default function PlanetsList() {
 const cards = [
  {
    id: 1,
    image: mercuryImage,
    title: "Mercury",
    info: "Mercury is the closest planet to the Sun and the smallest planet in the Solar System...",
    link: "/Mercury",
  },
  {
    id: 2,
    image: venusBigImage,
    title: "Venus",
    info: "Venus is the second planet from the Sun and is similar in size and composition to Earth...",
    link: "/Venus",
  },
  {
    id: 3,
    image: earthPlanet,
    title: "Earth",
    info: "Earth is the third planet from the Sun and the only known world where life exists...",
    link: "/Earth",
  },
  {
    id: 4,
    image: marsPlanet,
    title: "Mars",
    info: "Mars is the fourth planet from the Sun and is known as the “Red Planet” because...",
    link: "/Mars",
  },
  {
    id: 5,
    image: jupterPlanet,
    title: "Jupiter",
    info: "Jupiter is the fifth planet from the Sun and the largest planet in the Solar System...",
    link: "/Jupter",
  },
  {
    id: 6,
    image: saturnImage,
    title: "Saturn",
    info: "Saturn is the sixth planet from the Sun and the second-largest planet in the Solar System...",
    link: "/Saturn",
  },
  {
    id: 7,
    image: uranusImage,
    title: "Uranus",
    info: "Uranus is the seventh planet from the Sun and an ice giant with a blue-green appearance...",
    link: "/Uranus",
  },
  {
    id: 8,
    image: neptuneImage,
    title: "Neptune",
    info: "Neptune is the eighth and most distant planet in the Solar System. It is an ice giant known...",
    link: "/Neptune",
  },
];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(1);

  // Define quantos cards aparecem na tela
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth >= 1024) {
        setCardsPerView(4);
      } else if (window.innerWidth >= 768) {
        setCardsPerView(2);
      } else {
        setCardsPerView(1);
      }
    };

    updateCardsPerView();

    window.addEventListener("resize", updateCardsPerView);

    return () => {
      window.removeEventListener("resize", updateCardsPerView);
    };
  }, []);

  // Quando mudar o tamanho da tela,
  // garante que o índice continue válido
  useEffect(() => {
    const maxIndex = cards.length - cardsPerView;

    setCurrentIndex((current) =>
      Math.min(current, Math.max(maxIndex, 0))
    );
  }, [cardsPerView, cards.length]);

  const maxIndex = Math.max(cards.length - cardsPerView, 0);

  const handleNext = () => {
    setCurrentIndex((current) =>
      Math.min(current + 1, maxIndex)
    );
  };

  const handlePrevious = () => {
    setCurrentIndex((current) =>
      Math.max(current - 1, 0)
    );
  };

  return (
    <div className="min-h-screen w-screen bg-[url('./assets/space.png')] py-16" style={{backgroundImage : `url(${space})`}}>
      <section className="mx-auto w-full max-w-7xl px-6 text-white">

        <h1 className="mb-8 text-4xl md:text-5xl">
          Discover more topics!!
        </h1>

        <div className="flex items-center gap-3 md:gap-5">

          {/* PREVIOUS */}
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            type="button"
            aria-label="Previous cards"
            className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-800 text-xl text-white transition hover:bg-violet-600 disabled:cursor-not-allowed disabled:opacity-30"
          >
            ←
          </button>

          {/* VIEWPORT */}
          <div className="w-full overflow-hidden">

            {/* TRACK */}
            <div
              className="flex gap-6 transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(calc(-${currentIndex} * ((100% + 24px) / ${cardsPerView})))`,
              }}
            >
              {cards.map((item) => (
                <article
                  key={item.id}
                  className="w-full shrink-0 overflow-hidden rounded-2xl border-2 border-amber-100 bg-black/20 backdrop-blur-lg shadow-2xl transition hover:shadow-amber-300/30 sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
                >
                  {/* IMAGEM */}
                  <div
                    className="h-55 w-full rounded-t-2xl rounded-ee-[68px] bg-cover bg-center bg-no-repeat"
                    style={{
                      backgroundImage: `url(${item.image})`,
                    }}
                  />

                  {/* CONTEÚDO */}
                  <div className="flex min-h-70 flex-col items-center p-4">

                    <h2 className="text-center text-2xl">
                      {item.title}
                    </h2>

                    <p className="mt-3 text-center text-sm">
                      {item.info}
                    </p>

                    <a
                      href={item.link}
                      className="mt-auto"
                    >
                      <button
                        type="button"
                        className="rounded-sm bg-amber-100 px-8 py-2 text-black shadow-2xl transition hover:bg-amber-200"
                      >
                        Read More!
                      </button>
                    </a>

                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* NEXT */}
          <button
            onClick={handleNext}
            disabled={currentIndex === maxIndex}
            type="button"
            aria-label="Next cards"
            className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-800 text-xl text-white transition hover:bg-violet-600 disabled:cursor-not-allowed disabled:opacity-30"
          >
            →
          </button>

        </div>

        {/* INDICADORES */}
        <div className="mt-8 flex justify-center gap-2">
          {cards.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() =>
                setCurrentIndex(
                  Math.min(index, maxIndex)
                )
              }
              aria-label={`Go to card ${index + 1}`}
              className={`h-2 rounded-full transition-all ${
                currentIndex === index
                  ? "w-8 bg-amber-100"
                  : "w-2 bg-white/40"
              }`}
            />
          ))}
        </div>

      </section>
    </div>
  );
}