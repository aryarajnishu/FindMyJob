import { useContext, useEffect, useState } from 'react'
import moment from 'moment'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import Loading from '../components/Loading'
import {manageJobsData} from '../assets/assets'

const ManageJobs = () => {

  const navigate = useNavigate()

  const [jobs, setJobs] = useState(false)

  const { backendUrl, companyToken } = useContext(AppContext)

  // // Function to fetch company Job Applications data 
  // const fetchCompanyJobs = async () => {

  //   try {

  //     const { data } = await axios.get(backendUrl + '/api/company/list-jobs',
  //       { headers: { token: companyToken } }
  //     )

  //     if (data.success) {
  //       setJobs(data.jobsData.reverse())
  //     } else {
  //       toast.error(data.message)
  //     }

  //   } catch (error) {
  //     toast.error(error.message)
  //   }

  // }

  // Function to change Job Visibility 
  // const changeJobVisiblity = async (id) => {

  //   try {

  //     const { data } = await axios.post(backendUrl + '/api/company/change-visiblity',
  //       { id },
  //       { headers: { token: companyToken } }
  //     )

  //     if (data.success) {
  //       toast.success(data.message)
  //       fetchCompanyJobs()
  //     } else {
  //       toast.error(data.message)
  //     }

  //   } catch (error) {
  //     toast.error(error.message)
  //   }

  // }

  useEffect(() => {
    if (companyToken) {
      fetchCompanyJobs()
    }
  }, [companyToken])

  return (
  <div className="container p-4 max-w-5xl mx-auto">
    <div className="flex justify-center w-full">
    <div className="bg-sky-200 rounded-lg py-3 px-6 mb-6 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-800 text-center">
        Manage Jobs
        </h2>
    </div>
    </div>

    <div className="overflow-x-auto rounded-xl shadow-lg bg-white/70 backdrop-blur-md border border-gray-200">
      <table className="min-w-full text-sm text-left text-gray-700">
        <thead className="bg-sky-100 text-gray-800">
          <tr>
            <th className="py-3 px-4 border-b max-sm:hidden">#</th>
            <th className="py-3 px-4 border-b">Job Title</th>
            <th className="py-3 px-4 border-b max-sm:hidden">Date</th>
            <th className="py-3 px-4 border-b max-sm:hidden">Location</th>
            <th className="py-3 px-4 border-b text-center">Applicants</th>
            <th className="py-3 px-4 border-b">Visible</th>
          </tr>
        </thead>

        <tbody>
          {manageJobsData.map((job, index) => (
            <tr
              key={index}
              className="hover:scale-[1.02] hover:bg-purple-50 transition-all duration-200 transform"
            >

              <td className="py-3 px-4 border-b max-sm:hidden">{index + 1}</td>
              <td className="py-3 px-4 border-b">{job.title}</td>
              <td className="py-3 px-4 border-b max-sm:hidden">
                {moment(job.date).format('ll')}
              </td>
              <td className="py-3 px-4 border-b max-sm:hidden">{job.location}</td>
              <td className="py-3 px-4 border-b text-center">{job.applicants}</td>
              <td className="py-3 px-4 border-b">
                <input
                  onChange={() => changeJobVisiblity(job._id)}
                  type="checkbox"
                  checked={job.visible}
                  className="accent-purple-600 w-5 h-5 cursor-pointer"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="mt-6 flex justify-end">
      <button
        onClick={() => navigate('/dashboard/add-job')}
        className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white py-2 px-6 rounded-lg shadow-lg transition-all duration-300 hover:scale-105"
      >
        Add New Job
      </button>
    </div>
  </div>
);

}

export default ManageJobs