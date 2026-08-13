export default function Facts() {
  return (
    <>
      <div className="h-screen w-screen bg-violet-900">
        
          <section className="lg:flex h-screen justify-center items-center text-center w-screen">
          <div className="flex-1/4 p-4 text-white">
            <h1 className="text-4xl">Mercury Facts</h1>
           <p className="text-wrap"> Mercury is the smallest planet in our solar system and the nearest
            to the Sun.</p> <p>Mercury is only slightly larger than Earth's Moon. It's
            the fastest planet, zipping around the Sun every 88 Earth days.
            Mercury is named for the swiftest of the ancient Roman gods.</p>
          </div>
          <div className="flex-2 md:w-1/4">
            <img src="./src/assets/mercury.png" width={700} alt="Mercury image" />
          </div>
        </section>
      </div>
    </>
  );
}
