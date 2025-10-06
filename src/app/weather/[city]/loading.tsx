import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';

export default function Loading() {
  return (
    <main className="container mx-auto flex min-h-screen flex-col items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center items-center flex flex-col gap-2">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-6 w-32" />
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-8 py-8">
          <div className="flex items-start">
            <Skeleton className="h-20 w-24" />
            <Skeleton className="h-8 w-8 ml-1" />
          </div>

          <Skeleton className="h-32 w-32 rounded-full" />
          
          <Separator />

          <div className="grid grid-cols-3 gap-4 w-full text-center">
            <div className="flex flex-col items-center gap-2">
              <Skeleton className="h-6 w-6 " />
              <Skeleton className="h-5 w-12" />
              <Skeleton className="h-4 w-16" />
            </div>
            <div className="flex flex-col items-center gap-2">
              <Skeleton className="h-6 w-6 " />
              <Skeleton className="h-5 w-12" />
              <Skeleton className="h-4 w-16" />
            </div>
            <div className="flex flex-col items-center gap-2">
              <Skeleton className="h-6 w-6 " />
              <Skeleton className="h-5 w-12" />
              <Skeleton className="h-4 w-16" />
            </div>
          </div>
        </CardContent>
        <CardFooter className="justify-center">
          <Skeleton className="h-10 w-36" />
        </CardFooter>
      </Card>
    </main>
  );
}
