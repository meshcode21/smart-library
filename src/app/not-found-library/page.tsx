import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle } from "lucide-react"; // npm install lucide-react if you haven't

export default function LibraryNotFound() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 px-4">
      <Card className="w-full max-w-md border-destructive/50">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-2">
            <AlertCircle className="h-12 w-12 text-destructive" />
          </div>
          <CardTitle className="text-2xl font-bold">Library Not Registered</CardTitle>
        </CardHeader>
        <CardContent className="text-center text-muted-foreground">
          The subdomain you are trying to access does not exist in our system. 
          Please check the spelling or contact your administrator.
        </CardContent>
        <CardFooter className="flex justify-center">
          <Link href={process.env.NEXT_PUBLIC_MAIN_URL || '/'}>
            <Button variant="default">Return to Homepage</Button>
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}