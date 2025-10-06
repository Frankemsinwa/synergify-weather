"use client";

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { WeatherIcon } from '@/components/WeatherIcon';
import { AnimatedPage } from '@/components/AnimatedPage';
import { useWeather } from '@/hooks/useWeather';
import Loading from './loading';


export default function Home() {
  const { citiesWeather, isLoading, error } = useWeather();

  return (
    <AnimatedPage>
      <main className="container mx-auto flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12">
        <header className="w-full max-w-4xl text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold text-primary tracking-tight">CityCast</h1>
          <p className="mt-4 text-lg text-foreground/80">Your minimalist weather companion.</p>
        </header>

        {isLoading ? (
          <Loading />
        ) : error ? (
            <div className="text-destructive text-center">{error}</div>
        ) : (
          <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {citiesWeather.map((weather) => (
              <Link key={weather.city} href={`/weather/${weather.city}`} className="group outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background rounded-lg">
                <Card className="h-full transition-all duration-300 ease-in-out hover:bg-accent/50 hover:shadow-lg hover:-translate-y-1 border-2 border-transparent group-hover:border-primary/50">
                  <CardHeader>
                    <CardTitle className="text-2xl font-medium tracking-wide">{weather.city}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between gap-4">
                    <span className="text-5xl font-bold text-primary">{weather.temperature}°</span>
                    <WeatherIcon condition={weather.condition} className="w-16 h-16 text-primary/80" />
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>
    </AnimatedPage>
  );
}
