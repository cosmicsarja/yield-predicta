import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sprout, ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="text-center max-w-md space-y-5">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center">
          <Sprout className="h-8 w-8 text-primary" />
        </div>
        <div>
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-1">404 Error</p>
          <h1 className="text-3xl font-bold tracking-tight">Page not found</h1>
          <p className="text-sm text-muted-foreground mt-2">
            The page you are looking for does not exist or may have been moved.
          </p>
        </div>
        <div className="flex justify-center gap-3">
          <Button asChild>
            <Link to="/dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Go to Dashboard
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/">Home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
