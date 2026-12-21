import { Link } from "react-router"
import {Plus} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useQuery } from "@tanstack/react-query"
import { getLoggedInUser } from "@/lib/auth"
import useQueryParams from "@/hooks/useSearchParams"
import { useLocation } from "react-router"



export function WelcomeHeader(){
    const {params} = useQueryParams();
    const location = useLocation();
    const isaddProductPage = location.pathname.includes('add-product')
  // Dynamic greeting based on time of day
   const { data: user, isLoading, error } = useQuery({
        queryKey: ["LOGGED_IN_USER"],
        queryFn: getLoggedInUser,
    });

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return "Good morning"
    if (hour < 18) return "Good afternoon"
    return "Good evening"
  }

  return (
    <>
        {user && !isaddProductPage && (
        <div className="relative overflow-hidden rounded-xl border bg-card p-6 md:p-8 shadow-sm my-4">
            {/* Background Decorative Accent Gradients */}
            <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6 z-10">
                {/* Left Side: Dynamic Greeting & Store Info */}
                <div className="space-y-2">

                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground font-figtree">
                    {getGreeting()}, <span className="text-primary">{user.name}</span>! 👋
                </h1>
                <p className="text-sm text-muted-foreground max-w-lg">
                    Welcome to Your E-commerce shop Dashboard
                </p>
                </div>

                {/* Right Side: Primary Call To Action */}
                <div className="flex items-center gap-3 shrink-0">
                <Button
                    asChild
                    className="gap-2 font-semibold shadow-sm"
                >
                    <Link to={`/shop/add-product?siteid=${params?.siteid}&app_id=${params?.app_id}`}>
                        <Plus className="h-4 w-4" />
                        Add New Product
                    </Link>
                </Button>
                </div>
            </div>
        </div>
        )}
    </>
  )
}