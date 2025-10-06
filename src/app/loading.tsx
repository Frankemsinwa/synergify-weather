import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <main className="container mx-auto flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12">
      <header className="w-full max-w-4xl text-center mb-12">
        <h1 className="text-5xl md:text-7xl font-bold text-primary tracking-tight">CityCast</h1>
        <p className="mt-4 text-lg text-foreground/80">Loading weather data...</p>
      </header>

      <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-8 w-3/5" />
            </CardHeader>
            <CardContent className="flex items-center justify-between gap-4">
              <Skeleton className="h-12 w-1/3" />
              <Skeleton className="h-16 w-16 rounded-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
