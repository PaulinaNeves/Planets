import Footer from "../components/Footer";
import Curiosity from "../components/mercury/Curiosity";
import Exploration from "../components/mercury/Exploration";
import Facts from "../components/mercury/Facts";
import NavBar from "../components/NavBar";
import PlanetsList from "../components/PlanetsList";

export default function Mercury() {
  return (
    <>
      <NavBar />
      <div className="h-screen bg-cover bg-no-repeat w-screen bg-[url('./assets/mercury.png')]">
        <section className="items-center flex justify-center h-full lg:flex text-wrap justify-items-center">
          <div className="flex-2 md:justify-items-center md:items-center md:justify-center  justify-items-center items-center justify-center text-white ">
            <h1 className="text-5xl text-white">Mercury</h1>
            <p className="text-2xl text-center">
             Mercury is the closest planet to the Sun and the smallest planet in the Solar System. Because it is so close to the Sun, it completes one orbit in just 88 Earth days. Its rocky surface is covered with craters, making it look similar to the Moon.
            </p>
          </div>

          <div className="flex-2 ">
            {/* <h1 className="text-4xl bg-green-300">Mercury</h1> 
          Mercury is the closest planet to the Sun, and the smallest
          planet in our solar system. It's only slightly larger than Earth's
          Moon.

          Mercury is the closest planet to the Sun, and the smallest
          planet in our solar system. It's only slightly larger than Earth's
          Moon.
          
          Mercury is the closest planet to the Sun, and the smallest
          planet in our solar system. It's only slightly larger than Earth's
          Moon. */}
          </div>
        </section>
      </div>
      <Facts />
      <Exploration />
      <Curiosity />
      <PlanetsList />
      <Footer />
    </>
  );
}
