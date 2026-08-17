import {
  Circle,
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useState } from "react";
import Leaderboard from "./Leaderboard";
import type { Dog } from "../types/Dog";

interface Territory {
  id: number;
  ownerId: number;
  position: [number, number];
}

interface MapClickHandlerProps {
  onMapClick: (position: [number, number]) => void;
}

interface MapComponentProps {
  dogs: Dog[];
  setDogs: React.Dispatch<React.SetStateAction<Dog[]>>;
}

function MapClickHandler({ onMapClick }: MapClickHandlerProps) {
  useMapEvents({
    click(event) {
      onMapClick([event.latlng.lat, event.latlng.lng]);
    },
  });

  return null;
}

function MapComponent({ dogs, setDogs }: MapComponentProps) {
  const [territories, setTerritories] = useState<Territory[]>([]);
  const [selectedDogId, setSelectedDogId] = useState<number>(1);

  const selectedDog = dogs.find((dog) => dog.id === selectedDogId);

  function claimTerritory(position: [number, number]) {
    const newTerritory: Territory = {
      id: territories.length + 1,
      ownerId: selectedDogId,
      position,
    };

    setTerritories([...territories, newTerritory]);

    const updatedDogs = dogs.map((dog) => {
      if (dog.id === selectedDogId) {
        return {
          ...dog,
          score: dog.score + 10,
        };
      }

      return dog;
    });

    setDogs(updatedDogs);
  }

  function stealTerritory(territoryToSteal: Territory) {
    if (territoryToSteal.ownerId === selectedDogId) {
      return;
    }

    const updatedTerritories = territories.map((territory) => {
      if (territory.id === territoryToSteal.id) {
        return {
          ...territory,
          ownerId: selectedDogId,
        };
      }

      return territory;
    });

    setTerritories(updatedTerritories);

    const updatedDogs = dogs.map((dog) => {
      if (dog.id === territoryToSteal.ownerId) {
        return {
          ...dog,
          score: dog.score - 10,
        };
      }

      if (dog.id === selectedDogId) {
        return {
          ...dog,
          score: dog.score + 10,
        };
      }

      return dog;
    });

    setDogs(updatedDogs);
  }

  function resetGame() {
    setTerritories([]);

    const resetDogs = dogs.map((dog) => {
      return {
        ...dog,
        score: 0,
      };
    });

    setDogs(resetDogs);
  }

  return (
    <main className="page">
      <div className="game-layout">
        <aside className="game-panel">
          <Leaderboard dogs={dogs} />

          <h3>Playing as</h3>

          <p>
            <strong>{selectedDog?.name}</strong>
          </p>

          <div className="dog-buttons">
            {dogs.map((dog) => (
              <button
                key={dog.id}
                className={
                  dog.id === selectedDogId
                    ? "dog-button selected"
                    : "dog-button"
                }
                onClick={() => setSelectedDogId(dog.id)}
              >
                {dog.name} — {dog.score} pts
              </button>
            ))}
          </div>

          <button className="reset-button" onClick={resetGame}>
            Reset Game
          </button>
        </aside>

        <div className="map-card">
          <MapContainer
            center={[51.75, -2.24]}
            zoom={10}
            style={{
              height: "650px",
              width: "100%",
            }}
          >
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <MapClickHandler onMapClick={claimTerritory} />

            {dogs.map((dog) => (
              <Marker key={dog.id} position={dog.position}>
                <Popup>
                  {dog.name} - {dog.score} points
                </Popup>
              </Marker>
            ))}

            {territories.map((territory) => {
              const owner = dogs.find((dog) => dog.id === territory.ownerId);

              return (
                <Circle
                  key={territory.id}
                  center={territory.position}
                  radius={500}
                  pathOptions={{
                    color: owner?.color,
                  }}
                  eventHandlers={{
                    click: () => stealTerritory(territory),
                  }}
                >
                  <Popup>Claimed by {owner?.name}</Popup>
                </Circle>
              );
            })}
          </MapContainer>
        </div>
      </div>
    </main>
  );
}

export default MapComponent;
