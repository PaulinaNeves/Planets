import { FaCheck } from "react-icons/fa";
export default function Curiosity() {
  return (
    <>
      <div className="h-screen w-screen">
        <section className="md:flex h-full w-full">
          <div className="flex flex-col flex-1 h-full justify-center items-center">
            <h2 className="text-5xl text-center">Curiosities</h2>
            <ul className="list-image-[url('src/assets/check.png')] m-16">
              <li className="flex p-4">
                <FaCheck /> A year on Mercury lasts only 88 Earth days.
              </li>
              <li className="flex p-4">
                <FaCheck /> A solar day on Mercury lasts about 176 Earth
                days.{" "}
              </li>
              <li className="flex p-4">
                <FaCheck /> It is the smallest planet in the Solar System.
              </li>
              <li className="flex p-4">
                {" "}
                <FaCheck /> It experiences extreme temperature variations
                between day and night.{" "}
              </li>
            </ul>
          </div>
          <div className="flex-1 bg-violet-900 bg-[url('src/assets/mercury_facts.png')] mx-h-3xl max-w-3xl"></div>
        </section>
      </div>
    </>
  );
}
