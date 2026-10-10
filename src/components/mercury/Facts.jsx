import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, SplitText } from "gsap/all";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export default function Facts() {
   
  const facts = [
    { id: 1, transform: "translate(13rem, -4ex)", fact: "Has a large metallic core. " },
    { id: 2, transform: "translate(11rem, -4ex)", fact: "Has an extremely thin exosphere. " },
    { id: 3, transform: "translate(9rem, -4ex)", fact: "Rocky planet with a solid surface. " },
    { id: 4, transform: "translate(9rem, -4ex)", fact: "Extreme day-night temperature changes. " },
  ];

  useGSAP(() => {
    const split = SplitText.create(".split", {
      type: "words, chars",
      mask: "chars",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".mercury-facts",
        start: "top 70%",
        toggleActions: "play reverse play reverse",
      },
    });

    tl.from(".mercury-facts-img", {
      y: 50,
      opacity: 0,
      stagger: 0.01,
    }).from(
      split.chars,
      {
        opacity: 0,
        stagger: 0.01,
      },
      "<",
    );
  });

  return (
    <>
      <div className="h-170 w-screen border-b-2 border-amber-100 border-t-2">
        <section className="mercury-facts bg-amber-950/90 relative overflow-hidden md:flex h-full justify-center items-center text-center w-screen">
          <div className="mercury-facts-text h-full flex-1 flex flex-col p-8 justify-center text-white">
            <h1 className="text-4xl font-normal mb-16 split">Facts</h1>
            <div className="split ">
            <ul>
             {facts.map((data)=>
             <li key={data.id} style={{ padding: `1.5rem`, /* borderBottom: `2px solid white`,  */transform: data.transform }} > {data.fact}</li>
            )}
            </ul>
            </div>
            
          </div>
          <div className="flex-1/6 h-300 relative w-200 bg-no-repeat bg-center bg-[url('src/assets/mercury/MercuryFacts.png')] border-amber-100 border-2 rounded-l-full flex ">
           
          </div>
        </section>
      </div>
    </>
  );
}
