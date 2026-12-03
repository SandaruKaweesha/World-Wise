import { useSearchParams } from "react-router-dom";

export function useUrlPosition() {

  // Still there is a bug here, if the user navigates to the map page without any search params, the map will crash because the lat and lng will be NaN. We need to handle this case.
  const [searchParams] = useSearchParams();
//   const lng = Number(searchParams.get("lng"));
//   const lat = Number(searchParams.get("lat"));
  
  const lng = searchParams.get("lng");
  const lat = searchParams.get("lat");

    return[lat, lng]
}
