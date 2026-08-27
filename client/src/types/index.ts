export interface Unit {
  id: number;
  facility_id: number;
  size: string;
  monthly_price: number;
  available: boolean;
}

export interface Facility {
  id: number;
  name: string;
  city: string;
  state: string;
  units: Unit[];
}
