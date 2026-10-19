import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import Curiosity from "../components/earth/Curiosity";
import Facts from "../components/earth/Facts"
import PlanetsList from "../components/PlanetsList";
import earth from "../../src/assets/earth/earth.png";


export default function Earth() {
  return (
    <>
      <div className="h-screen w-screen bg-no-repeat bg-center " style={{backgroundImage : `url(${earth}`}}>
        <NavBar />
        <section className="flex text-white h-full w-full justify-center items-center">
          <div className="lg:flex items-center justify-center m-8 flex-1 flex-col">
            <h1 className="text-5xl text-center"> Exploration</h1>
            <p className="text-center m-2">
              Earth is studied using satellites, spacecraft, aircraft, and other
              technologies. These help scientists monitor its climate, oceans,
              and environmental changes.
            </p>
          </div>

          <div className="flex flex-1"></div>
        </section>
      </div>
      <Facts />
        <Curiosity />
      <PlanetsList />
      <Footer />
    </>
  );
}
