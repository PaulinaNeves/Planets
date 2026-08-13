import Footer from "../components/Footer";
import Curiosity from "../components/Mercury/Curiosity";
import Exploration from "../components/Mercury/Exploration";
import Facts from "../components/Mercury/Facts";
import NavBar from "../components/NavBar";

export default function Mercury() {
  return (
    <>
    
      <NavBar />
      <div className="h-screen bg-cover bg-no-repeat w-screen bg-[url('./assets/mercury.png')]">
      <section className="items-center justify-center h-full mx-auto lg:flex text-wrap justify-items-center">
        <div className="flex-1/6 md:justify-items-center md:items-center md:justify-center  justify-items-center items-center justify-center text-white ">
          <h1 className="text-5xl text-white">Mercury</h1> 
          <p className="text-2xl text-center">Mercury is the closest planet to the Sun, and the smallest
          planet in our solar system. It's only slightly larger than Earth's
          Moon.</p>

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
      <Footer /> 
      

    </>
  );
}
