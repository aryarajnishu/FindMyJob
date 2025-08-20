// import React , {useState , useRef , useEffect} from 'react'
// import Quill from 'quill';
// import { JobCategories, JobLocations } from '../assets/assets';

// const AddJob = () => {

//   const [title, setTitle] = useState('');
//   const [location, setLocation] = useState('Bangalore');
//   const [category, setCategory] = useState('Programming');
//   const [level, setLevel] = useState('Beginner level');
//   const [salary, setSalary] = useState(0);

//   const editorRef = useRef(null)
//   const quillRef = useRef(null)

//   useEffect(() => {
//       // Initiate Qill only once
//       if (!quillRef.current && editorRef.current) {
//           quillRef.current = new Quill(editorRef.current, {
//               theme: 'snow',
//           })
//       }
//   }, [])

//   return (
//     <form  className='container p-4 flex flex-col w-full items-start gap-3'>
//         <div className='w-full'>
//             <p className='mb-2'>Job Title</p>
//             <input type="text" placeholder='Type here'
//                 onChange={e => setTitle(e.target.value)} value={title}
//                 required
//                 className='w-full max-w-lg px-3 py-2 border-2 border-gray-300 rounded'
//             />
//         </div>

//         <div className='w-full max-w-lg'>
//             <p className='my-2'>Job Description</p>
//             <div ref={editorRef}>

//             </div>
//         </div>

//         <div className='flex flex-col sm:flex-row gap-2 w-full sm:gap-8'>

//             <div>
//                 <p className='mb-2'>Job Category</p>
//                 <select className='w-full px-3 py-2 border-2 border-gray-300 rounded' onChange={e => setCategory(e.target.value)}>
//                     {JobCategories.map((category, index) => (
//                         <option key={index} value={category}>{category}</option>
//                     ))}
//                 </select>
//             </div>

//             <div>
//                 <p className='mb-2'>Job Location</p>
//                 <select className='w-full px-3 py-2 border-2 border-gray-300 rounded' onChange={e => setLocation(e.target.value)}>
//                     {JobLocations.map((location, index) => (
//                         <option key={index} value={location}>{location}</option>
//                     ))}
//                 </select>
//             </div>

//             <div>
//                 <p className='mb-2'>Job Level</p>
//                 <select className='w-full px-3 py-2 border-2 border-gray-300 rounded' onChange={e => setLevel(e.target.value)}>
//                     <option value="Beginner level">Beginner level</option>
//                     <option value="Intermediate level">Intermediate level</option>
//                     <option value="Senior level">Senior level</option>
//                 </select>
//             </div>

//         </div>
//         <div>
//             <p className='mb-2'>Job Salary</p>
//             <input min={0} className='w-full px-3 py-2 border-2 border-gray-300 rounded sm:w-[120px]' onChange={e => setSalary(e.target.value)} type="Number" placeholder='2500' />
//         </div>

//         <button className='w-28 py-3 mt-4 bg-black text-white rounded'>ADD</button>
//     </form>
//   )
// }

// export default AddJob

import React, { useState, useRef, useEffect } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css"; // Make sure this import exists
import { JobCategories, JobLocations } from "../assets/assets";

const AddJob = () => {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("Bangalore");
  const [category, setCategory] = useState("Programming");
  const [level, setLevel] = useState("Beginner level");
  const [salary, setSalary] = useState(0);
  const [description, setDescription] = useState("");

  const editorRef = useRef(null);
  const quillRef = useRef(null);

  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: "snow",
        placeholder: "Write job description...",
      });

      quillRef.current.on("text-change", () => {
        setDescription(quillRef.current.root.innerHTML);
      });
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const jobData = {
      title,
      location,
      category,
      level,
      salary,
      description,
    };
    console.log(jobData);
    // Here you can send to backend
  };

  return (
    // <form
    //   onSubmit={handleSubmit}
    //   className="w-full max-w-3xl mx-auto mt-8 -translate-y-10 p-6 bg-white/40 backdrop-blur-lg shadow-xl rounded-2xl border border-gray-200 transition-all hover:scale-[1.01]"
    // >
    //   <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Add New Job</h2>

    //   <div className="mb-4">
    //     <label className="block mb-1 font-medium text-gray-700">Job Title</label>
    //     <input
    //       type="text"
    //       placeholder="Type here"
    //       onChange={(e) => setTitle(e.target.value)}
    //       value={title}
    //       required
    //       className="w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-purple-400 focus:outline-none shadow-inner"
    //     />
    //   </div>

    //   <div className="mb-5">
    //     <label className="block mb-1 font-medium text-gray-700">Job Description</label>
    //     <div
    //       ref={editorRef}
    //       className="min-h-[120px] bg-white rounded-md border border-gray-300 p-2"
    //     ></div>
    //   </div>

    //   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
    //     <div>
    //       <label className="block mb-1 font-medium text-gray-700">Job Category</label>
    //       <select
    //         className="w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-purple-400 focus:outline-none shadow-inner"
    //         onChange={(e) => setCategory(e.target.value)}
    //         value={category}
    //       >
    //         {JobCategories.map((cat, idx) => (
    //           <option key={idx} value={cat}>
    //             {cat}
    //           </option>
    //         ))}
    //       </select>
    //     </div>

    //     <div>
    //       <label className="block mb-1 font-medium text-gray-700">Job Location</label>
    //       <select
    //         className="w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-purple-400 focus:outline-none shadow-inner"
    //         onChange={(e) => setLocation(e.target.value)}
    //         value={location}
    //       >
    //         {JobLocations.map((loc, idx) => (
    //           <option key={idx} value={loc}>
    //             {loc}
    //           </option>
    //         ))}
    //       </select>
    //     </div>
    //   </div>

    //   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
    //     <div>
    //       <label className="block mb-1 font-medium text-gray-700">Job Level</label>
    //       <select
    //         className="w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-purple-400 focus:outline-none shadow-inner"
    //         onChange={(e) => setLevel(e.target.value)}
    //         value={level}
    //       >
    //         <option value="Beginner level">Beginner level</option>
    //         <option value="Intermediate level">Intermediate level</option>
    //         <option value="Senior level">Senior level</option>
    //       </select>
    //     </div>

    //     <div>
    //       <label className="block mb-1 font-medium text-gray-700">Job Salary</label>
    //         <div className="flex items-center gap-2">
    //             <input
    //             type="number"
    //             min={0}
    //             step={500}  // 👈 this sets increment to ₹500
    //             value={salary}
    //             onChange={(e) => setSalary(Number(e.target.value))}
    //             placeholder="2500"
    //             className="w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-purple-400 focus:outline-none shadow-inner"
    //             />

    //         </div>
    //     </div>
    //   </div>

    //   <button
    //     type="submit"
    //     className="w-full py-3 mt-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
    //   >
    //     ADD JOB
    //   </button>
    // </form>
    <>
        <div className="flex justify-center w-full">
        <div className="bg-green-200 rounded-lg py-3 px-6 mb-6 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-800 text-center">
            Add New Jobs
            </h2>
        </div>
        </div>



      <form
        onSubmit={handleSubmit}
        className="w-full max-w-4xl mx-auto  p-2 sm:p-4 bg-white/50 backdrop-blur-xl shadow-2xl rounded-3xl border border-gray-200 transition-all duration-300 hover:scale-[1.01]"
      >
        <div className="mb-5">
          <label className="block mb-1 font-semibold text-gray-800">
            Job Title
          </label>
          <input
            type="text"
            placeholder="e.g., Frontend Developer"
            onChange={(e) => setTitle(e.target.value)}
            value={title}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-400 focus:outline-none shadow-inner"
          />
        </div>

        <div className="mb-6">
          <label className="block mb-1 font-semibold text-gray-800">
            Job Description
          </label>
          <div
            ref={editorRef}
            className="min-h-[150px] bg-white rounded-lg border border-gray-300 p-3 shadow-inner"
          ></div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 mb-6">
          <div>
            <label className="block mb-1 font-semibold text-gray-800">
              Job Category
            </label>
            <select
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-400 focus:outline-none shadow-inner"
              onChange={(e) => setCategory(e.target.value)}
              value={category}
            >
              {JobCategories.map((cat, idx) => (
                <option key={idx} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-1 font-semibold text-gray-800">
              Job Location
            </label>
            <select
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-400 focus:outline-none shadow-inner"
              onChange={(e) => setLocation(e.target.value)}
              value={location}
            >
              {JobLocations.map((loc, idx) => (
                <option key={idx} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 mb-6">
          <div>
            <label className="block mb-1 font-semibold text-gray-800">
              Job Level
            </label>
            <select
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-400 focus:outline-none shadow-inner"
              onChange={(e) => setLevel(e.target.value)}
              value={level}
            >
              <option value="Beginner level">Beginner level</option>
              <option value="Intermediate level">Intermediate level</option>
              <option value="Senior level">Senior level</option>
            </select>
          </div>

          <div>
            <label className="block mb-1 font-semibold text-gray-800">
              Salary (₹)
            </label>
            <input
              type="number"
              min={0}
              step={500}
              value={salary}
              onChange={(e) => setSalary(Number(e.target.value))}
              placeholder="5000"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-400 focus:outline-none shadow-inner"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 mt-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-300"
        >
          🚀 Add Job
        </button>
      </form>
    </>
  );
};

export default AddJob;
