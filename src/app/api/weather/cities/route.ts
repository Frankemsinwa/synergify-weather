import { NextResponse } from 'next/server';
import { getWeatherForCities } from '@/lib/weather';

export const dynamic = 'force-dynamic'; // defaults to auto

export async function GET(request: Request) {
    try {
        const citiesWeather = await getWeatherForCities();
        return NextResponse.json(citiesWeather);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Failed to fetch weather data' }, { status: 500 });
    }
}
