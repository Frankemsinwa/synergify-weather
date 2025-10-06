export type WeatherCondition = 'Sunny' | 'Partly cloudy' | 'Cloudy' | 'Rain' | 'Snow';

export interface BasicWeatherInfo {
  city: string;
  temperature: number;
  condition: WeatherCondition;
}

export interface DetailedWeatherInfo extends BasicWeatherInfo {
  feelsLike: number;
  humidity: number;
  windSpeed: number;
}

const CITIES = ['Lagos', 'London', 'Johannesburg', 'New York', 'Tokyo'];

const MOCK_DATA: DetailedWeatherInfo[] = [
  { city: 'Lagos', temperature: 29, condition: 'Partly cloudy', feelsLike: 34, humidity: 80, windSpeed: 15 },
  { city: 'London', temperature: 15, condition: 'Rain', feelsLike: 13, humidity: 85, windSpeed: 20 },
  { city: 'Johannesburg', temperature: 18, condition: 'Sunny', feelsLike: 18, humidity: 40, windSpeed: 10 },
  { city: 'New York', temperature: 22, condition: 'Cloudy', feelsLike: 22, humidity: 60, windSpeed: 12 },
  { city: 'Tokyo', temperature: 25, condition: 'Partly cloudy', feelsLike: 27, humidity: 70, windSpeed: 18 },
];

const wait = (ms: number) => new Promise((res) => setTimeout(res, ms));

export async function getWeatherForCities(): Promise<BasicWeatherInfo[]> {
  await wait(1000); 
  return MOCK_DATA.map(({ city, temperature, condition }) => ({ city, temperature, condition }));
}

export async function getWeatherForCity(city: string): Promise<DetailedWeatherInfo | null> {
  await wait(500);
  const cityNameDecoded = decodeURIComponent(city);
  const cityData = MOCK_DATA.find(c => c.city.toLowerCase() === cityNameDecoded.toLowerCase());
  return cityData || null;
}

export function getCities(): string[] {
    return CITIES;
}
