import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08),0_8px_40px_rgba(0,0,0,0.06)] mt-20">
      <div className="container px-4 2xl:px-20 mx-auto py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo and Description */}
          <div className="text-center sm:text-left">
            <img
              width={140}
              src={assets.logo}
              alt="JobFinder Logo"
              className="mx-auto sm:mx-0 mb-2 sm:mb-1"
            />
            <p className="text-gray-500 text-xs max-w-sm">
              JobFinder is your trusted platform to discover, apply, and land
              your dream job. From internships to executive roles — we've got
              you covered.
            </p>
          </div>

          {/* Social Icons */}
          <div className="text-center">
            <h4 className="font-semibold text-gray-800 text-sm mb-1">
              Connect with us
            </h4>
            <div className="flex gap-2 justify-center sm:justify-center">
              <img
                src={assets.facebook_icon}
                alt="Facebook"
                className="w-8 h-8 p-1.5 rounded-full bg-gray-100 hover:bg-blue-600 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer"
              />
              <img
                src={assets.twitter_icon}
                alt="Twitter"
                className="w-8 h-8 p-1.5 rounded-full bg-gray-100 hover:bg-sky-500 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer"
              />
              <img
                src={assets.instagram_icon}
                alt="Instagram"
                className="w-8 h-8 p-1.5 rounded-full bg-gray-100 hover:bg-pink-500 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
