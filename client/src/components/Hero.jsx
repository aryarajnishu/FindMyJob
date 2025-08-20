import React from "react";
import { useContext, useRef } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const Hero = () => {
  const { setSearchFilter, setIsSearched } = useContext(AppContext);
  const titleRef = useRef(null);
  const locationRef = useRef(null);

  const onSearch = () => {
    setSearchFilter({
      title: titleRef.current.value,
      location: locationRef.current.value,
    });
    setIsSearched(true);
    // titleRef.current.value = "";
    // locationRef.current.value = "";
  };

  return (
    <div className="container 2xl:px-20 mx-auto my-12">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-purple-700 to-indigo-900 text-white py-20 text-center mx-2 rounded-3xl shadow-2xl transition-all duration-300 hover:shadow-2xl">
        <h2 className="text-3xl md:text-4xl font-semibold mb-3 drop-shadow-lg">
          Over 10,000+ Jobs to Apply
        </h2>
        <p className="mb-6 max-w-2xl mx-auto text-sm sm:text-base font-light px-6">
          Your Next Big Career Move Starts Right Here — Explore the Best Job
          Opportunities and Take the First Step Toward Your Future!
        </p>

        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white rounded-2xl shadow-lg border border-gray-300 max-w-3xl mx-auto px-3 py-2">
          {/* Job title input */}
          <div className="flex items-center gap-2 w-full">
            <img className="h-4 opacity-60" src={assets.search_icon} alt="" />
            <input
              type="text"
              placeholder="Search jobs..."
              ref={titleRef}
              className="w-full bg-transparent placeholder-gray-500 text-gray-800 text-xs sm:text-sm py-1.5 focus:outline-none"
            />
          </div>

          {/* Divider for larger screens */}
          <div className="hidden sm:block h-8 w-px bg-gray-300"></div>

          {/* Location input */}
          <div className="flex items-center gap-2 w-full">
            <img className="h-4 opacity-60" src={assets.location_icon} alt="" />
            <input
              type="text"
              placeholder="Location"
              ref={locationRef}
              className="w-full bg-transparent placeholder-gray-500 text-gray-800 text-xs sm:text-sm py-1.5 focus:outline-none"
            />
          </div>

          {/* Search button */}
          <button
            onClick={onSearch}
            className="w-full sm:w-auto bg-gradient-to-tr from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium text-xs sm:text-sm rounded-lg px-5 py-2 transition-all duration-300 shadow-md"
          >
            Search
          </button>
        </div>
      </div>

      {/* Trusted Companies Section */}
      <div className="border border-gray-200 shadow-xl mx-2 mt-8 p-6 rounded-xl bg-white">
        <div className="flex justify-center items-center flex-wrap gap-6">
          <p className="font-medium text-gray-600 text-lg">✅ Trusted by</p>

          {[
            { logo: assets.microsoft_logo },
            { logo: assets.walmart_logo },
            { logo: assets.accenture_logo },
            { logo: assets.samsung_logo },
            { logo: assets.amazon_logo },
            { logo: assets.adobe_logo },
          ].map((company, idx) => (
            <div
              key={idx}
              className="bg-gray-100 px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-all flex items-center gap-2"
            >
              <img className="h-5" src={company.logo} alt={company.name} />
              <span className="text-sm text-gray-700">{company.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
