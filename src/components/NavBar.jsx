import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { RiCloseLargeFill } from "react-icons/ri";
import { useState, useEffect } from "react";

export default function NavBar() {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => {
    setMenuOpen(!isMenuOpen);
  };

  const [scrolled, setScrolled]= useState(false);

  useEffect(()=>{

    const handleScroll = ()=>{
       setScrolled(window.scrollY>10);
    };

    window.addEventListener("scroll", handleScroll);

    return ()=>{
      window.removeEventListener("scroll", handleScroll);
    };
  },[]);

  const styles = {
    link:"bg-transparent hover:shadow-amber-200 hover:shadow-lg hover:text-black px-2 py-2 transition-colors duration-900 rounded-md hover:bg-amber-100",
  };
  return (
    <div className="justify-between outline-4 ">
      <nav className={`fixed z-50 w-full transition-all duration-200 text-white ${scrolled? ' bg-black/40 backdrop-blur-sm' : ' bg-black/40 backdrop-blur-0 ' }`}>
        <div className="flex p-3 justify-between items-center mx-auto container">
          <img
            src="./src/assets/ChatGPT_Image_Jul_12__2026__05_12_17_PM-removebg-preview.png"
            alt="earth logo"
            className="w-20"
          />
          {/* NavBar for large screens*/}
          <ul className="md:flex hidden space-x-6">
            <li>
              <a className={styles.link} href="./">
                Home
              </a>
            </li>

            <li>
              <a className={styles.link} href="./Mercury">
                Mercury
              </a>
            </li>
            <li>
              <a className={styles.link} href="./Venus">
                Venus
              </a>
            </li>

            <li>
              <a className={styles.link} href="./Earth">
                Earth
              </a>
            </li>
            <li>
              <a className={styles.link} href="./Mars">
                Mars
              </a>
            </li>
            <li>
              <a className={styles.link} href="./Jupter">
                Jupter
              </a>
            </li>
            <li>
              <a className={styles.link} href="./Saturn">
                Saturn
              </a>
            </li>

            <li>
              <a className={styles.link} href="./Uranus">
                Uranus
              </a>
            </li>
            <li>
              <a className={styles.link} href="./Neptune">
                Neptune
              </a>
            </li>
            <li>
              <a className={styles.link} href="./Quiz">
                Quiz
              </a>
            </li>
          </ul>
          <div className="md:hidden cursor-pointer">
            {isMenuOpen ? (
              <RiCloseLargeFill size={22} onClick={toggleMenu} />
            ) : (
              <HiOutlineMenuAlt3 size={20} onClick={toggleMenu} />
            )}
          </div>
        </div>
        {isMenuOpen && (
          <ul className="flex md:hover:w-full flex-col items-center md:hidden space-y-6">
            <li>
              <a className={`${styles.link} block`} href="/">
                Home
              </a>
            </li>

            <li>
              <a className={`${styles.link} block`} href="./Mercury">
                Mercury
              </a>
            </li>
            <li>
              <a className={`${styles.link} block`} href="./Venus">
                Venus
              </a>
            </li>

            <li>
              <a className={`${styles.link} block`} href="./Earth">
                Earth
              </a>
            </li>
            <li>
              <a className={`${styles.link} block`} href="./Mars">
                Mars
              </a>
            </li>

            <li>
              <a className={`${styles.link} block`} href="./Jupter">
                Jupter
              </a>
            </li>
            <li>
              <a className={`${styles.link} block`} href="./Saturn">
                Sapturn
              </a>
            </li>

            <li>
              <a className={`${styles.link} block`} href="./Uranus">
                Uran
              </a>
            </li>
            <li>
              <a className={`${styles.link} block`} href="./Neptune">
                Neptun
              </a>
            </li>
            <li>
              <a className={`${styles.link} block`} href="./Quiz">
                Quiz
              </a>
            </li>
          </ul>
        )}
      </nav>
    </div>
  );
}
