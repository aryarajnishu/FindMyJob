import { useNavigate } from "react-router-dom";

const JobCard = ({ job }) => {
  const navigate = useNavigate();

  return (
    <div className="border border-gray-200 rounded-xl p-6 bg-white shadow-md hover:shadow-2xl transform transition-all duration-300 hover:scale-[0.98] cursor-pointer">
      {/* Company Logo */}
      <div className="flex justify-between items-center mb-2">
        <img
          className="h-10 w-auto object-contain"
          src={job.companyId.image}
          alt="Company Logo"
        />
      </div>

      {/* Job Title */}
      <h4 className="font-semibold text-lg text-gray-800 mt-2">{job.title}</h4>

      {/* Tags */}
      <div className="flex flex-wrap items-center gap-2 mt-3 text-sm">
        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full border border-blue-300">
          {job.location}
        </span>
        <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full border border-red-300">
          {job.level}
        </span>
      </div>

      {/* Short Description */}
      <p
        className="text-gray-600 text-sm mt-4 line-clamp-4 leading-relaxed"
        dangerouslySetInnerHTML={{
          __html: job.description.slice(0, 150) + "...",
        }}
      ></p>

      {/* Buttons */}
      <div className="mt-6 flex gap-3 text-sm flex-wrap sm:flex-nowrap">
        {/* Apply Now Button */}
        <button
          onClick={() => {
            navigate(`/apply-job/${job._id}`);
            scrollTo(0, 0);
          }}
          className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-700 hover:to-indigo-700 text-white px-5 py-2 rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
        >
          Apply Now
        </button>

        {/* Learn More Button */}
        <button
          onClick={() => {
            navigate(`/apply-job/${job._id}`);
            scrollTo(0, 0);
          }}
          className="border border-gray-400 text-gray-700 px-5 py-2 rounded-lg bg-white shadow-sm hover:shadow-md hover:bg-gray-50 transition-all duration-300"
        >
          Learn More
        </button>
      </div>
    </div>
  );
};

export default JobCard;
