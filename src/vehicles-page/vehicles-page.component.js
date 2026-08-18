import React from "react";
import { fetchWithCache } from "@react-mf/api";
import { getVehicleWithPilots } from "../utils/vehicle-with-pilots.js";

export default function VehiclesPage() {
  const [vehicles, setVehicles] = React.useState(null);
  const [selectedId, setSelectedId] = React.useState(null);
  const [detail, setDetail] = React.useState(null);

  React.useEffect(() => {
    const subscription = fetchWithCache("vehicles?page=1").subscribe(
      ({ results }) => setVehicles(results)
    );
    return () => subscription.unsubscribe();
  }, []);

  React.useEffect(() => {
    if (!selectedId) {
      return;
    }
    setDetail(null);
    const subscription = getVehicleWithPilots(selectedId).subscribe(setDetail);
    return () => subscription.unsubscribe();
  }, [selectedId]);

  if (!vehicles) {
    return <div className="mt-16 ml-16">Loading vehicles...</div>;
  }

  return (
    <div className="mt-16 ml-16 flex">
      <ul style={{ listStyle: "none", padding: 0, minWidth: "16rem" }}>
        {vehicles.map((vehicle) => (
          <li key={vehicle.id} style={{ marginBottom: "0.5rem" }}>
            <a
              href={`#${vehicle.id}`}
              onClick={(evt) => {
                evt.preventDefault();
                setSelectedId(vehicle.id);
              }}
            >
              {vehicle.name}
            </a>
          </li>
        ))}
      </ul>
      {selectedId && !detail && (
        <div style={{ marginLeft: "2rem" }}>Loading vehicle...</div>
      )}
      {detail && (
        <div style={{ marginLeft: "2rem" }}>
          <h2>{detail.vehicle.name}</h2>
          <dl>
            <dt>Class</dt>
            <dd>{detail.vehicle.vehicle_class}</dd>
            <dt>Manufacturer</dt>
            <dd>{detail.vehicle.manufacturer}</dd>
            <dt>Crew</dt>
            <dd>{detail.vehicle.crew}</dd>
            <dt>Pilots</dt>
            <dd>
              {detail.pilots.length > 0
                ? detail.pilots.map((pilot) => pilot.name).join(", ")
                : "None on record"}
            </dd>
          </dl>
        </div>
      )}
    </div>
  );
}
