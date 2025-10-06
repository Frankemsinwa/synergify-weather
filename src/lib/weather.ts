export type WeatherCondition =
  | 'Sunny'
  | 'Partly cloudy'
  | 'Cloudy'
  | 'Overcast'
  | 'Mist'
  | 'Patchy rain possible'
  | 'Patchy snow possible'
  | 'Patchy sleet possible'
  | 'Patchy freezing drizzle possible'
  | 'Thundery outbreaks possible'
  | 'Blowing snow'
  | 'Blizzard'
  | 'Fog'
  | 'Freezing fog'
  | 'Patchy light drizzle'
  | 'Light drizzle'
  | 'Freezing drizzle'
  | 'Heavy freezing drizzle'
  | 'Patchy light rain'
  | 'Light rain'
  | 'Moderate rain at times'
  | 'Moderate rain'
  | 'Heavy rain at times'
  | 'Heavy rain'
  | 'Light freezing rain'
  | 'Moderate or heavy freezing rain'
  | 'Light sleet'
  | 'Moderate or heavy sleet'
  | 'Patchy light snow'
  | 'Light snow'
  | 'Patchy moderate snow'
  | 'Moderate snow'
  | 'Patchy heavy snow'
  | 'Heavy snow'
  | 'Ice pellets'
  | 'Light rain shower'
  | 'Moderate or heavy rain shower'
  | 'Torrential rain shower'
  | 'Light sleet showers'
  | 'Moderate or heavy sleet showers'
  | 'Light snow showers'
  | 'Moderate or heavy snow showers'
  | 'Light showers of ice pellets'
  | 'Moderate or heavy showers of ice pellets'
  | 'Patchy light rain with thunder'
  | 'Moderate or heavy rain with thunder'
  | 'Patchy light snow with thunder'
  | 'Moderate or heavy snow with thunder'
  | 'Clear';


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
const API_KEY = process.env.WEATHER_API_KEY;
const BASE_URL = 'https://api.weatherapi.com/v1';


async function fetchWeather(city: string) {
    if (!API_KEY) {
        throw new Error("WEATHER_API_KEY is not set in environment variables.");
    }
    const response = await fetch(`${BASE_URL}/current.json?key=${API_KEY}&q=${city}`);
    if (!response.ok) {
        // Return null or a more specific error object if the city is not found or there's an API error
        if (response.status === 400) {
            const errorData = await response.json();
            console.error(`API Error for ${city}:`, errorData.error.message);
            throw new Error(`Could not find weather for ${city}.`);
        }
        throw new Error(`Weather API request failed with status ${response.status}`);
    }
    const data = await response.json();
    return data;
}

export async function getWeatherForCities(): Promise<BasicWeatherInfo[]> {
  const weatherData = await Promise.all(
    CITIES.map(async (city) => {
        try {
            // We only need basic info for the list page
            const detailedWeather = await getWeatherForCity(city);
            if (!detailedWeather) return null;
            const { city: cityName, temperature, condition } = detailedWeather;
            return { city: cityName, temperature, condition };
        } catch (error) {
            console.error(`Failed to fetch weather for ${city}`, error);
            return null;
        }
    })
  );
  
  // Filter out null results for cities that couldn't be fetched
  return weatherData.filter((data): data is BasicWeatherInfo => data !== null);
}

export async function getWeatherForCity(city: string): Promise<DetailedWeatherInfo | null> {
    const cityNameDecoded = decodeURIComponent(city);
    const data = await fetchWeather(cityNameDecoded);

    if (!data) {
        return null;
    }
    
    return {
        city: data.location.name,
        temperature: Math.round(data.current.temp_c),
        condition: data.current.condition.text as WeatherCondition,
        feelsLike: Math.round(data.current.feelslike_c),
        humidity: data.current.humidity,
        windSpeed: Math.round(data.current.wind_kph),
    };
}

export function getCities(): string[] {
    return CITIES;
}
