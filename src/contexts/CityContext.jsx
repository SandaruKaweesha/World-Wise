import { createContext ,useContext,useState,useEffect} from "react";

const BASEURL = "http://localhost:9000";

const CityContext = createContext();

function CityProvider({ children }) {
  const [cities, setCities] = useState([]);
  const [laoding, setLoading] = useState(false);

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
     <CityContext.Provider values={{
        cities,
        laoding
     }}>
        {children}
     </CityContext.Provider>
  )
}

export { CityProvider};