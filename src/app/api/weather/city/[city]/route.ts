import { NextResponse } from 'next/server';
import { getWeatherForCity } from '@/lib/weather';

export const dynamic = 'force-dynamic';

type Params = {
    params: {
        city: string;
    }
}

export async function GET(request: Request, { params }: Params) {
    const city = params.city;

    if (!city) {
        return NextResponse.json({ error: 'City parameter is required' }, { status: 400 });
    }

    try {
        const weather = await getWeatherForCity(city);
        if (!weather) {
            return NextResponse.json({ error: `Weather data not found for ${city}` }, { status: 404 });
        }
        return NextResponse.json(weather);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Failed to fetch weather data' }, { status: 500 });
    }
}
