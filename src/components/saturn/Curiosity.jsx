
//import { BiCheck } from "react-icons/bi";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { IoRainy, IoMoon, IoEarth, IoPlanetOutline} from "react-icons/io5";
import { ScrollTrigger, SplitText } from "gsap/all";
import saturnView from "../../assets/saturn/saturnView.png";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function Curiosity() {
  useGSAP(() => {
    const split = SplitText.create(".venus-curiosity-text", {
      type: "chars",
      mask: "chars",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".venus-curiosity",
        toggleActions: "play reverse play reverse",
        start: "top 70%",
      },
    });

    tl.from(
      ".venus-curiosity-img",
      {
        y: 50,

        stagger: "0.01",
      },
      0,
    ).from(
      split.chars,
      {
        opacity: 0,
        stagger: "0.01",
      },
      0,
    );
  });

  return (
    <>
      <div className="h-screen w-screen font-light">
        <section className="venus-curiosity border-top-4 md:flex h-full w-full bg-center text-white flex " style={{backgroundImage:`url(${saturnView})`}}>
          <div className="flex flex-col flex-1 h-full justify-center items-center from-amber-950/90 via-amber-950/40 to-transparent">
            <div className="absolute">
              <div className="font-light ">
                <h2 className="venus-curiosity-text text-5xl text-center">Curiosities</h2>
                <ul className=" m-16">
                  <li className="lg:flex flex space-x-4 p-4">
                    {" "}
                    <IoRainy className="text-4xl md:text-sm" />
                    <span className="venus-curiosity-text">Has a giant hexagonal storm at its north pole.  </span>
                  </li>
                  <li className="lg:flex flex space-x-4 p-4">
                    <IoEarth className="text-2xl" />{" "}
                    <span className="venus-curiosity-text">
                     Has very low average density. 
                    </span>
                  </li>
                  <li className="lg:flex flex space-x-4 p-4">
                    <IoPlanetOutline className="text-2xl" />
                    <span className="venus-curiosity-text">Famous for its ring system.</span>
                  </li>
                  <li className="lg:flex flex space-x-4 p-4">
                    <IoMoon className="text-2xl" />
                    <span className="venus-curiosity-text">
                      {" "}Titan is larger than Mercury. 
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:flex-1 border-opacity-10 to-transparent flex items-center justify-center bg-[url('src/assets/venus/venusCuriosity.png')] "></div>
        </section>
      </div>
    </>
  );
}
