import { useEffect, useState } from "react";
import { BASE_URL } from "../services/constants";
import type { Facility } from "../types";
import UnitCard from "./UnitCard";

interface FacilityCardProps {
  city: string;
}

const FacilityCard = ({ city }: FacilityCardProps) => {
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reserveError, setReserveError] = useState<string | null>(null);

  useEffect(() => {
    async function getFacilities() {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (city) {
          params.set("city", city);
        }
        const queryString = params.size > 0 ? `?${params}` : "";
        const response = await fetch(`${BASE_URL}/facilities${queryString}`);
        if (!response.ok) {
          throw new Error("Error while retrieving data");
        }
        const data = await response.json();
        setFacilities(data.data);
      } catch (error) {
        setError("Unable to load facilities.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    getFacilities();
  }, [city]);

  async function handleReserve(unitId: number) {
    setReserveError(null);
    try {
      const response = await fetch(`${BASE_URL}/units/${unitId}/reserve`, {
        method: "PATCH",
      });
      if (!response.ok) {
        throw new Error("Reservation failed");
      }
      setFacilities((prev) =>
        prev.map((facility) => ({
          ...facility,
          units: facility.units.map((unit) =>
            unit.id === unitId ? { ...unit, available: false } : unit,
          ),
        })),
      );
    } catch (error) {
      setReserveError("This unit could not be reserved.");
      console.error(error);
    }
  }

  if (loading) {
    return (
      <p className="status-message" role="status">
        Loading facilities...
      </p>
    );
  }

  if (error) {
    return (
      <p className="status-message status-message--error" role="alert">
        {error}
      </p>
    );
  }

  if (facilities.length === 0) {
    return (
      <p className="status-message" role="status">
        No facilities found.
      </p>
    );
  }

  return (
    <div className="facility-grid">
      {reserveError && (
        <p className="status-message status-message--error" role="alert">
          {reserveError}
          <button
            className="status-dismiss"
            aria-label="Dismiss error message"
            onClick={() => setReserveError(null)}
          >
            ✕
          </button>
        </p>
      )}
      {facilities.map((facility) => (
        <article className="facility-card" key={facility.id}>
          <h2 className="facility-name">{facility.name}</h2>
          <p className="facility-location">
            {facility.city}, {facility.state}
          </p>
          {facility.units.length === 0 ? (
            <p className="empty-state">No units at this facility.</p>
          ) : (
            <ul className="unit-list">
              {facility.units.map((unit) => (
                <li key={unit.id}>
                  <UnitCard unit={unit} onReserve={handleReserve} />
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
};

export default FacilityCard;
