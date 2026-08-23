export default function Exploration() {
  return (
    <>
      <div className="h-screen w-screen">
        <section className="md:flex h-full">
          <div className="flex flex-1 bg-violet-900 items-center justify-center">
            <img
              src="src/assets/mercury_facts.png"
              width={600}
              alt="mercury facts"
            />
          </div>

          <div className="flex flex-1 flex-col items-center justify-center">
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
