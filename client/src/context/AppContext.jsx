import { createContext , useState , useEffect} from "react";
import { jobsData } from "../assets/assets";

export const AppContext = createContext();

export const AppContextProvider = (props) => {

    const [searchFilter, setSearchFilter] = useState({
        title: "",
        location: "",
    });
    

    const [isSearched, setIsSearched] = useState(false);

    const [jobs , setJobs] = useState([]); // Assuming you might want to manage jobs in context

    const [showRecruiterLogin, setShowRecruiterLogin] = useState(false)

    const fetchJobs = async () => {
        // try {

        //     const { data } = await axios.get(backendUrl + '/api/jobs')

        //     if (data.success) {
        //         setJobs(data.jobs)
        //     } else {
        //         toast.error(data.message)
        //     }

        // } catch (error) {
        //     toast.error(error.message)
        // }
        setJobs(jobsData)
    }

    useEffect(() => {
        fetchJobs()

        // const storedCompanyToken = localStorage.getItem('companyToken')

        // if (storedCompanyToken) {
        //     setCompanyToken(storedCompanyToken)
        // }

    }, [])

    

  const value = {
    searchFilter,setSearchFilter,
    isSearched,setIsSearched,
    jobs,setJobs,
    showRecruiterLogin , setShowRecruiterLogin, 
    // Add other context values here as needed
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};