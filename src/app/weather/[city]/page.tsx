import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { getWeatherForCity } from '@/lib/weather';
import { WeatherIcon } from '@/components/WeatherIcon';
import { AnimatedPage } from '@/components/AnimatedPage';
import { ArrowLeft, Thermometer, Wind, Droplets } from 'lucide-react';

type WeatherDetailPageProps = {
  params: {
    city: string;
  };
};

export default async function WeatherDetailPage({ params }: WeatherDetailPageProps) {
  const city = decodeURIComponent(params.city);
  const weather = await getWeatherForCity(city);

  if (!weather) {
    notFound();
  }

  return (
    <AnimatedPage>
      <main className="container mx-auto flex min-h-screen flex-col items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-4xl font-bold tracking-wider">{weather.city}</CardTitle>
            <CardDescription className="text-lg">{weather.condition}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-8 py-8">
            <div className="flex items-start">
              <span className="text-8xl font-extrabold text-primary -mt-2">
                {weather.temperature}
              </span>
              <span className="text-4xl font-bold text-primary/80 mt-1">°C</span>
            </div>
            <WeatherIcon condition={weather.condition} className="w-32 h-32 text-primary" />
            
            <Separator />

            <div className="grid grid-cols-3 gap-4 w-full text-center text-foreground/90">
                <div className="flex flex-col items-center gap-1">
                    <Thermometer className="h-6 w-6 text-accent-foreground"/>
                    <span className="font-semibold">{weather.feelsLike}°C</span>
                    <span className="text-xs text-muted-foreground">Feels like</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                    <Droplets className="h-6 w-6 text-accent-foreground"/>
                    <span className="font-semibold">{weather.humidity}%</span>
                    <span className="text-xs text-muted-foreground">Humidity</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                    <Wind className="h-6 w-6 text-accent-foreground"/>
                    <span className="font-semibold">{weather.windSpeed} km/h</span>
                    <span className="text-xs text-muted-foreground">Wind</span>
                </div>
            </div>
          </CardContent>
          <CardFooter className="justify-center">
            <Button asChild variant="ghost">
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Cities
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </main>
    </AnimatedPage>
  );
}

export async function generateStaticParams() {
    // This is not in lib/weather.ts to avoid circular dependencies if it were to grow
    const CITIES = ['Lagos', 'London', 'Johannesburg', 'New York', 'Tokyo'];
    return CITIES.map((city) => ({
        city: city,
    }));
}
