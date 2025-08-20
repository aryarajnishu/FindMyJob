import { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import Loading from '../components/Loading'
import { viewApplicationsPageData } from '../assets/assets'

const ViewApplications = () => {

  const { backendUrl, companyToken } = useContext(AppContext)

  const [applicants, setApplicants] = useState(false)

  // Function to fetch company Job Applications data 
  // const fetchCompanyJobApplications = async () => {

  //   try {

  //     const { data } = await axios.get(backendUrl + '/api/company/applicants',
  //       { headers: { token: companyToken } }
  //     )

  //     if (data.success) {
  //       setApplicants(data.applications.reverse())
  //     } else {
  //       toast.error(data.message)
  //     }

  //   } catch (error) {
  //     toast.error(error.message)
  //   }

  // }

  // Function to Update Job Applications Status 
  // const changeJobApplicationStatus = async (id, status) => {
  //   try {

  //     const { data } = await axios.post(backendUrl + '/api/company/change-status',
  //       { id, status },
  //       { headers: { token: companyToken } }
  //     )

  //     if (data.success) {
  //       fetchCompanyJobApplications()
  //     } else {
  //       toast.error(data.message)
  //     }

  //   } catch (error) {
  //     toast.error(error.message)
  //   }
  // }

  // useEffect(() => {
  //   if (companyToken) {
  //     fetchCompanyJobApplications()
  //   }
  // }, [companyToken])

  return (
  <div className="container mx-auto px-4 py-6">
    <div className="flex justify-center w-full">
      <div className="bg-violet-200 rounded-lg py-3 px-6 mb-6 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-800 text-center">
          View Applications
          </h2>
      </div>
    </div>

    <div className="overflow-x-auto rounded-xl shadow-xl border border-gray-200 bg-white/60 backdrop-blur-md">
      <table className="min-w-full text-left text-gray-700 max-sm:text-sm">
        <thead className="bg-gradient-to-r from-indigo-100 to-purple-100 text-gray-800">
          <tr className="border-b">
            <th className="py-3 px-4">#</th>
            <th className="py-3 px-4">User Name</th>
            <th className="py-3 px-4 max-sm:hidden">Job Title</th>
            <th className="py-3 px-4 max-sm:hidden">Location</th>
            <th className="py-3 px-4">Resume</th>
            <th className="py-3 px-4">Action</th>
          </tr>
        </thead>
        <tbody>
          {viewApplicationsPageData.map((applicant, index) => (
            <tr
              key={index}
              className="hover:bg-purple-50 hover:scale-[1.01] transition-all duration-200 transform"
            >
              <td className="py-3 px-4 border-b text-center">{index + 1}</td>

              <td className="py-3 px-4 border-b flex items-center gap-3 text-left">
                <img
                  className="w-10 h-10 rounded-full object-cover max-sm:hidden"
                  src={applicant.imgSrc}
                  alt={applicant.name}
                />
                <span>{applicant.name}</span>
              </td>

              <td className="py-3 px-4 border-b max-sm:hidden">{applicant.jobTitle}</td>
              <td className="py-3 px-4 border-b max-sm:hidden">{applicant.location}</td>

              <td className="py-3 px-4 border-b">
                <a
                  href={applicant.name}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-violet-100 hover:bg-violet-100 text-blue-600 px-3 py-1 rounded inline-flex items-center gap-1 transition"
                >
                  Resume
                  <img src={assets.resume_download_icon} alt="Download" className="w-4 h-4" />
                </a>
              </td>

              <td className="py-3 px-4 border-b">
                <div className="relative inline-block text-left group">
                  <button className="text-xl text-gray-600 px-2 py-1 rounded hover:bg-gray-200 transition">
                    ⋯
                  </button>

                  <div className="absolute z-10 hidden group-hover:block right-0 top-full mt-2 w-36 bg-white border border-gray-200 rounded shadow-lg">
                    <button
                      onClick={() => changeJobApplicationStatus(applicant._id, 'Accepted')}
                      className="w-full text-left px-4 py-2 text-green-600 hover:bg-gray-100"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => changeJobApplicationStatus(applicant._id, 'Rejected')}
                      className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

    
}

export default ViewApplications