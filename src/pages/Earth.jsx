import Footer from "../components/Footer";
import NavBar from "../components/NavBar";

export default function Earth(){
    return(
        <><div className="h-screen w-screen bg-no-repeat bg-cover bg-[url('src/assets/space.png')]">
            <NavBar />
        </div>
        <Footer/>
        </>
    )
}