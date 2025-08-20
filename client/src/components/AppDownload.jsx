import { assets } from "../assets/assets";

const AppDownload = () => {
  return (
    <div className="container px-4 2xl:px-20 mx-auto my-20">
      <div className="relative bg-gradient-to-r from-violet-100 to-purple-200 p-8 sm:p-20 lg:p-28 rounded-2xl shadow-xl overflow-hidden">
        {/* Content */}
        <div className="max-w-xl z-10 relative">
          <h1 className="text-2xl sm:text-4xl font-bold mb-6 text-gray-800">
            Download Mobile App For Better Experience
          </h1>

          <p className="text-gray-600 mb-8 text-sm sm:text-base">
            Stay updated with real-time notifications and access exclusive job
            opportunities on the go.
          </p>

          <div className="flex gap-4">
            <a
              href="#"
              className="inline-block transform transition duration-200 hover:scale-105"
            >
              <img
                className="h-12 drop-shadow-md"
                src={assets.play_store}
                alt="Play Store"
              />
            </a>
            <a
              href="#"
              className="inline-block transform transition duration-200 hover:scale-105"
            >
              <img
                className="h-12 drop-shadow-md"
                src={assets.app_store}
                alt="App Store"
              />
            </a>
          </div>
        </div>

        <style>
{`
@keyframes floatZoom {
  0%, 100% {
    transform: rotate(-6deg) scale(1);
  }
  50% {
    transform: rotate(-6deg) scale(1.12);
  }
}
`}
</style>

<img
  src={assets.app_main_img}
  alt="App Preview"
  className="absolute w-64 sm:w-72 lg:w-80 right-8 bottom-0 max-lg:hidden drop-shadow-[0_35px_35px_rgba(0,0,0,0.3)]"
  style={{
    animation: "floatZoom 2.5s ease-in-out infinite",
    transformOrigin: "center",
    willChange: "transform",
  }}
/>


      </div>
    </div>
  );
};

export default AppDownload;
