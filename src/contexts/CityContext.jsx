import { createContext ,useContext,useState,useEffect} from "react";

const BASEURL = "http://localhost:9000";

const CityContext = createContext();

function CityProvider({ children }) {
  const [cities, setCities] = useState([]);
  const [isloading, setLoading] = useState(false);

  useEffect(function () {
    async function fetchCities() {
      try {
        setLoading(true);
        const res = await fetch(`${BASEURL}/cities`);
        const data = await res.json();
        setCities(data);
      } catch (error) {
        alert("Error fetching cities data: " + error.message);
      } finally {
        setLoading(false);
      }
    }
    fetchCities();
  }, []);

  return(
     <CityContext.Provider value={{
        cities,
        isloading
     }}>
        {children}
     </CityContext.Provider>
  )
}

// This is a custom hook that allows components to access the CityContext
function useCities(){
  const context=useContext(CityContext);
  if(context===undefined){
    throw new Error("useCities must be used within a CityProvider");
  }
  return context; 

}

export { CityProvider, useCities};