import React, { useContext, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useState } from "react";
import { AppContext } from "../context/AppContext";
import Loading from "../components/Loading";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { assets } from "../assets/assets";
import kconvert from "k-convert";
import moment from "moment";
import JobCard from "../components/JobCard";

const ApplyJob = () => {
  const { id } = useParams();

  const [JobData, setJobData] = useState(null);

  const { jobs } = useContext(AppContext);

  const fetchJobs = async () => {
    const data = jobs.filter((job) => job._id === id);
    if (data.length > 0) {
      setJobData(data[0]);
      console.log(data[0]);
    }
  };
  useEffect(() => {
    if (jobs.length > 0) {
      fetchJobs();
    }
  }, [id, jobs]);

  return JobData ? (
    <div>
      <Navbar />

      <div className="min-h-screen flex flex-col py-10 container px-4 2xl:px-20 mx-auto">
        <div className="bg-white text-black rounded-lg w-full">
          {/* === Job Detail Header Section === */}
          <div className="flex justify-center md:justify-between flex-wrap gap-8 px-6 sm:px-10 py-10 mb-6 bg-sky-100 border border-sky-400 rounded-xl shadow-lg">
            <div className="flex flex-col md:flex-row items-center">
              <img
                className="h-24 bg-white rounded-lg p-4 mr-4 max-md:mb-4 border shadow"
                src={JobData.companyId.image}
                alt=""
              />
              <div className="text-center md:text-left text-neutral-700">
                <h1 className="text-2xl sm:text-4xl font-semibold">
                  {JobData.title}
                </h1>
                <div className="flex flex-row flex-wrap max-md:justify-center gap-y-2 gap-6 items-center text-gray-600 mt-2">
                  <span className="flex items-center gap-1">
                    <img src={assets.suitcase_icon} alt="" />
                    {JobData.companyId.name}
                  </span>
                  <span className="flex items-center gap-1">
                    <img src={assets.location_icon} alt="" />
                    {JobData.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <img src={assets.person_icon} alt="" />
                    {JobData.level}
                  </span>
                  <span className="flex items-center gap-1">
                    <img src={assets.money_icon} alt="" />
                    CTC: {kconvert.convertTo(JobData.salary)}
                  </span>
                </div>
              </div>
            </div>

            {/* Apply Now */}
            <div className="flex flex-col justify-center text-end text-sm max-md:mx-auto max-md:text-center">
              <button className="bg-blue-600 hover:bg-blue-700 p-2.5 px-10 text-white rounded-full shadow-md transition-all duration-300">
                {/* {isAlreadyApplied ? "Already Applied" : "Apply Now"} */}
                Apply Now
              </button>
              <p className="mt-1 text-gray-600">
                Posted {moment(JobData.date).fromNow()}
              </p>
            </div>
          </div>

          {/* === Main Section: Left (About Job) & Right (More Jobs) === */}
          <div className="flex flex-col lg:flex-row justify-between items-start gap-8">
            {/* === Left: About Job === */}

            <div className="w-full lg:w-2/3 space-y-6">
              {/* Job Description Card */}
              <div className=" border border-blue-300 p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
                <h2 className="font-bold text-2xl mb-4">Job Description</h2>
                <div
                  className="rich-text text-gray-800"
                  dangerouslySetInnerHTML={{ __html: JobData.description }}
                ></div>
              </div>

              {/* Key Responsibilities */}
              {JobData.responsibilities && (
                <div className="bg-green-50 border border-green-300 p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
                  <h2 className="font-bold text-2xl mb-4 text-green-900">
                    Key Responsibilities
                  </h2>
                  <ul className="list-disc pl-5 text-gray-800 space-y-2 text-sm">
                    {JobData.responsibilities.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Key Skills */}
              {JobData.skills && JobData.skills.length > 0 && (
                <div className="bg-yellow-50 border border-yellow-300 p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
                  <h2 className="font-bold text-2xl mb-4 text-yellow-900">
                    Key Skills
                  </h2>
                  <div className="flex flex-wrap gap-3 text-sm">
                    {JobData.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-yellow-200 text-yellow-800 px-4 py-1.5 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Apply Button */}
              <button className="bg-blue-600 hover:bg-blue-700 p-2.5 px-10 text-white rounded-full mt-6 shadow-md transition-all duration-300">
                Apply Now
              </button>
            </div>

            {/* === Right: More Jobs Section === */}
            <div className="w-full lg:w-1/3 space-y-6 border-t lg:border-t-0 lg:border-l border-gray-300 lg:pl-6 pt-8 lg:pt-0">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                More jobs from {JobData.companyId.name}
              </h2>

              {jobs
                .filter(
                  (job) =>
                    job._id !== JobData._id &&
                    job.companyId._id === JobData.companyId._id
                )
                .filter((job) => true)
                .slice(0, 3)
                .map((job, index) => (
                  <JobCard key={index} job={job} />
                ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  ) : (
    <Loading />
  );
};

export default ApplyJob;
