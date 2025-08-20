import { useState, useContext } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { assets, jobsApplied } from "../assets/assets";
import moment from "moment";

const Applications = () => {
  const [isEdit, setIsEdit] = useState(false);
  const [resume, setResume] = useState(null);

  return true ? (
    <>
  <Navbar />
  <div className="container px-4 min-h-[65vh] 2xl:px-20 mx-auto my-10">
    {/* Resume Section */}
    <h2 className="text-2xl font-semibold text-gray-800 mb-4">Your Resume</h2>
    <div className="flex gap-4 mb-10 mt-3 bg-gradient-to-r from-blue-100 to-purple-100 p-6 rounded-xl shadow-lg items-center justify-between flex-wrap border border-blue-200">
      {isEdit ? (
        <>
          <label htmlFor="resumeUpload" className="flex items-center gap-3 cursor-pointer">
            <p className="bg-blue-200 text-blue-900 px-4 py-2 rounded-lg font-medium">
              {/* {resume ? resume.name : "Select Resume"} */}
            </p>
            <input
              id="resumeUpload"
              onChange={(e) => setResume(e.target.files[0])}
              accept="application/pdf"
              type="file"
              hidden
            />
            <img
              src={assets.profile_upload_icon}
              alt="Upload"
              className="w-6 h-6"
            />
          </label>
          <button
            onClick={(e) => setIsEdit(false)}
            className="bg-green-500 hover:bg-green-600 text-white rounded-lg px-5 py-2 shadow-md transition"
            // className="bg-green-100 border border-green-400 rounded-lg px-4 py-2"
          >
            Save
          </button>
        </>
      ) : (
        <div className="flex gap-4 items-center flex-wrap">
          <a
            target="_blank"
            // href={userData.resume}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-md transition"
          >
            View Resume
          </a>
          <button
            onClick={() => setIsEdit(true)}
            className="text-gray-700 border border-gray-300 rounded-lg px-5 py-2 bg-gray-100 hover:bg-gray-200 shadow-sm"
          >
            Edit
          </button>
        </div>
      )}
    </div>

    {/* Jobs Applied Section */}
    <h2 className="text-2xl font-semibold text-gray-800 mb-6">Jobs Applied</h2>
    <div className="overflow-x-auto bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl shadow-xl border border-gray-200">
      <table className="min-w-full bg-white rounded-xl">
        <thead className="bg-gray-100">
          <tr>
            <th className="py-3 px-8 border-b text-left text-gray-600">Company</th>
            <th className="py-3 px-4 border-b text-left text-gray-600">Job Title</th>
            <th className="py-3 px-4 border-b text-left text-gray-600 max-sm:hidden">Location</th>
            <th className="py-3 px-4 border-b text-left text-gray-600 max-sm:hidden">Date</th>
            <th className="py-3 px-4 border-b text-left text-gray-600">Status</th>
          </tr>
        </thead>

        <tbody>
          {jobsApplied.map((job, index) => (
            <tr
              key={index}
              className="transition transform hover:scale-102 hover:bg-blue-100 duration-300"

            >
              <td className="py-3 px-8 flex items-center gap-3 border-b">
                <img
                  src={job.logo}
                  alt={job.company}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="text-gray-800 font-medium">{job.company}</span>
              </td>
              <td className="py-3 px-4 border-b text-gray-700">{job.title}</td>
              <td className="py-3 px-4 border-b text-gray-700 max-sm:hidden">{job.location}</td>
              <td className="py-3 px-4 border-b text-gray-700 max-sm:hidden">
                {moment(job.date).format("ll")}
              </td>
              <td className="py-3 px-4 border-b">
                <span
                  className={`text-white font-semibold px-4 py-1.5 rounded-full text-sm ${
                    job.status === "Accepted"
                      ? "bg-green-500"
                      : job.status === "Rejected"
                      ? "bg-red-500"
                      : "bg-yellow-500"
                  }`}
                >
                  {job.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
  <Footer />
</>

  ) : (
    <Loading />
  );
};

export default Applications;
