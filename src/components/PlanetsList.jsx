export default function PlanetsList() {
  const cards = [
    {
      id: 1,
      image: "imagem",
      title: "titulo",
      info: "pequeno texto",
      link: "este e um link",
    },
    { id: 2, image: "", title: "", info: "", link: "" },
    { id: 3, image: "", title: "", info: "", link: "" },
    { id: 4, image: "", title: "", info: "", link: "" },
    { id: 5, image: "", title: "", info: "", link: "" },
    { id: 6, image: "", title: "", info: "", link: "" },
    { id: 7, image: "", title: "", info: "", link: "" },
    { id: 8, image: "", title: "", info: "", link: "" },
  ];

  return (
    <>
      <div className="h-170 bg-gray-200 w-screen">
        <section className="flex">
          <h1 className="text-5xl m-8 text-black">Discover more topics!!</h1>
          <div className="flex flex-col-4 h-full w-full text-center justify-items-center">
            <ul>
              {cards.map(item => (<li key={item.id} className="">
                  
                  {item.image}
                  {item.title}
                  {item.info}
                  {item.title}
                </li>)
                
              )}
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
