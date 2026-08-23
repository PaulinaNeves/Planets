import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Facts from "../components/venus/Facts";
import Exploration from "../components/venus/Exploration";
import Curiosity from "../components/venus/Curiosity";

export default function Venus() {
  return (
    <>
      <div className="h-screen bg-[url('src/assets/space.png')] w-screen bg-no-reapet bg-cover relative">
        <NavBar />
        <section className="h-screen w-screen flex"></section>
      </div>
      <Facts />
      <Exploration />
      <Curiosity />
      <Footer />
    </>
  );
}
