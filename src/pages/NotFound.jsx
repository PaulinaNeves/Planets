import error from "../assets/error.png"
export default function NotFound() {
  return (
    <>
      <div className="h-screen bg-center items-center bg-no-repeat w-screen justify-center"  style={{backgroundImage: `url(${error})`}}>
        <div className="text-white text-bold text-center">Page not found!</div>
      </div>
    </>
  );
}
