import {
  createContext,
  useContext,
  useEffect,
  useReducer,
} from "react";

const BASEURL = "http://localhost:9000";

const CityContext = createContext();

const initialState = {
  cities: [],
  isloading: false,
  currentCity: {},
  error: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "loading":
      return { ...state, isloading: true };

    case "cities/loaded":
      return { ...state, isloading: false, currentCity: action.payload };

    case "city/created":
      return {
        ...state,
        isloading: false,
        cities: [...state.cities, action.payload],
        currentCity: action.payload,
      };

    case "city/deleted":
      return {
        ...state,
        isloading: false,
        cities: state.cities.filter((city) => city.id !== action.payload),
        currentCity:{}
      };

    case "rejected":
      return { ...state, isloading: false, error: action.payload };

    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}

function CityProvider({ children }) {
  const [{ cities, isloading, currentCity,error }, dispatch] = useReducer(
    reducer,
    initialState,
  );

  // const [cities, setCities] = useState([]);
  // const [isloading, setLoading] = useState(false);
  // const [currentCity, setCurrentCity] = useState({});

  useEffect(function () {
    async function fetchCities() {
      dispatch({ type: "loading" });
      try {
        const res = await fetch(`${BASEURL}/cities`);
        const data = await res.json();
        dispatch({ type: "cities/loaded", payload: data });
      } catch (error) {
        dispatch({
          type: "rejected",
          payload: "there was an error fetching cities data: " + error.message,
        });
      }
    }
    fetchCities();
  }, []);

  async function getCityById(id) {
    
    if(Number(id===currentCity.id)) return;

    dispatch({ type: "loading" });
    
    try {
      const res = await fetch(`${BASEURL}/cities/${id}`);
      const data = await res.json();
      dispatch({ type: "cities/loaded", payload: data });
    } catch (error) {
      dispatch({
        type: "rejected",
        payload: "there was an error loading the city: " + error.message,
      });
    }
  }

  async function createCity(newCity) {
    dispatch({ type: "loading" });
    try {
      // Create the POST request to the backend to create a new city
      const res = await fetch(`${BASEURL}/cities`, {
        method: "POST",
        body: JSON.stringify(newCity),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      dispatch({ type: "city/created", payload: data });
    } catch (error) {
      dispatch({
        type: "rejected",
        payload: "there was an error creating the city: " + error.message,
      });
    }
  }

  async function deleteCity(id) {
    dispatch({ type: "loading" });
    try {
      // Create the DELETE request to the backend to delete a city
      await fetch(`${BASEURL}/cities/${id}`, {
        method: "DELETE",
      });
      dispatch({ type: "city/deleted", payload: id });
    } catch (error) {
      dispatch({
        type: "rejected",
        payload: "there was an error deleting the city: " + error.message,
      });
    }
  }

  return (
    <CityContext.Provider
      value={{
        cities,
        isloading,
        currentCity,
        getCityById,
        createCity,
        deleteCity,
        error

      }}
    >
      {children}
    </CityContext.Provider>
  );
}

// This is a custom hook that allows components to access the CityContext
function useCities() {
  const context = useContext(CityContext);
  if (context === undefined) {
    throw new Error("useCities must be used within a CityProvider");
  }
  return context;
}

export { CityProvider, useCities };
