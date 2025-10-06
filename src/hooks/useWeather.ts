"use client";

import { useState, useEffect } from 'react';
import type { BasicWeatherInfo, DetailedWeatherInfo } from '@/lib/weather';

type UseWeatherReturn = {
  citiesWeather: BasicWeatherInfo[];
  weather: DetailedWeatherInfo | null;
  isLoading: boolean;
  error: string | null;
};

export function useWeather(city?: string): UseWeatherReturn {
  const [citiesWeather, setCitiesWeather] = useState<BasicWeatherInfo[]>([]);
  const [weather, setWeather] = useState<DetailedWeatherInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      setError(null);
      try {
        if (city) {
          // Fetch weather for a single city
          const res = await fetch(`/api/weather/city/${city}`);
          if (!res.ok) {
            throw new Error(`Failed to fetch weather for ${city}`);
          }
          const data: DetailedWeatherInfo = await res.json();
          setWeather(data);
        } else {
          // Fetch weather for all cities
          const res = await fetch('/api/weather/cities');
          if (!res.ok) {
            throw new Error('Failed to fetch weather for cities');
          }
          const data: BasicWeatherInfo[] = await res.json();
          setCitiesWeather(data);
        }
      } catch (e: any) {
        setError(e.message || 'An unknown error occurred');
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [city]);

  return { citiesWeather, weather, isLoading, error };
}
