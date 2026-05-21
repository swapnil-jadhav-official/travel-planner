export interface City {
  id: number;
  name: string;
  country: string;
  country_code: string;
  latitude: number;
  longitude: number;
  population?: number;
  timezone?: string;
  admin1?: string; // state/province
}

export interface GeocodingResponse {
  results?: City[];
}
