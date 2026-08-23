export default function Facts() {
  return (
    <>
      <div className="h-screen w-screen bg-gray-900">
        <section className="md:flex h-screen justify-center items-center text-center w-screen">
          <div className="flex-2 p-4 text-white">
            <h1 className="text-4xl">Mercury Facts</h1>
            <p className="text-wrap">
              {" "}
              Mercury is a terrestrial planet with a solid, rocky surface. Despite being the closest planet to the Sun, it is not the hottest planet in the Solar System. Its atmosphere is extremely thin and is known as an exosphere. 
            </p>{" "}
            <p>
              Mercury also has a very large metallic core compared to the size of the planet and experiences extreme temperature differences between day and night.
            </p>
          </div>
          <div className="flex-2 ">
            <img
              src="./src/assets/mercury.png"
              width={600}
              alt="Mercury image"
            />
          </div>
        </section>
      </div>
    </>
  );
}
