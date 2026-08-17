import MapComponent from "../components/MapComponent";
import type { Dog } from "../types/Dog";

interface MapPageProps {
  dogs: Dog[];
  setDogs: React.Dispatch<React.SetStateAction<Dog[]>>;
}

function MapPage({ dogs, setDogs }: MapPageProps) {
  return <MapComponent dogs={dogs} setDogs={setDogs} />;
}

export default MapPage;
