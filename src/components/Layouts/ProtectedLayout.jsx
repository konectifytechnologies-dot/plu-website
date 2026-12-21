import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';


export default function ProtectedRoute() {
  const location = useLocation();

  const { data: user, isLoading, isError } = useQuery({
    queryKey: ['AUTH_USER'],
    queryFn: async()=> {
        const {data} = await axios.get("/api/user")
        return data;
    },
    retry: false, // Don't retry if 401 Unauthorized is returned
    staleTime: 1000 * 60 * 5, // Cache session status for 5 minutes
  });

  // Render loading state while checking Sanctum cookie session
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground animate-pulse">
          Verifying session...
        </p>
      </div>
    );
  }

  // Redirect to login if user is unauthenticated or request fails (401)
  if (isError || !user.id) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  // Render protected dashboard routes
  return <Outlet />;
}