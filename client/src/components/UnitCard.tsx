import type { Unit } from "../types";

interface UnitCardProps {
  unit: Unit;
  onReserve: (unitId: number) => void;
}

const UnitCard = ({ unit, onReserve }: UnitCardProps) => {
  return (
    <div className={`unit-card${unit.available ? "" : " unit-card--reserved"}`}>
      <span className="unit-size">{unit.size}</span>
      <span className="unit-price">${unit.monthly_price}/mo</span>
      {unit.available ? (
        <button
          className="unit-reserve"
          aria-label={`Reserve ${unit.size} unit for $${unit.monthly_price} per month`}
          onClick={() => onReserve(unit.id)}
        >
          Reserve
        </button>
      ) : (
        <span className="unit-status">Reserved</span>
      )}
    </div>
  );
};

export default UnitCard;
