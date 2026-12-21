// src/router.jsx
import { createBrowserRouter } from "react-router-dom";
import Login from "./pages/login";
import { requireAuth, isLoggedIn } from "./loaders/requireAuth";
import WebAppsLayout from "./components/Layouts/WebAppsLayout";
import ForgotPassword from "./pages/forgot-password";
import ResetPassword from "./pages/reset-password";
import ProtectedRoute from "./components/Layouts/ProtectedLayout";
import SignUpPage from "./pages/sign-up";
import Dashboard from "./pages/Account/dashboard";
import AccountLayout from "./components/Layouts/AccountLayout";
import AddNewProperty from "./pages/Account/add-property";
import SingleProperty from "./pages/property/property";
import Payments from "./pages/Account/payments";
import Invoices from "./pages/Account/invoices";
import Repairs from "./pages/Account/repairs";
import Register from "./pages/register";
import PropertiesPage from "./pages/Account/properties";
import LandlordsPage from "./pages/Account/landlords";
import TenantsPage from "./pages/Account/tenants";
import AddRepairs from "./pages/Account/add-repairs";
import Invoice from "./pages/invoice/invoice";
import PaymentConfirmation from "./pages/invoice/payment-confirmation";

const router = createBrowserRouter([
  // Public Unprotected Routes
  {
    path: '/',
    loader: isLoggedIn,
    element: <Login />,
  },
  {
    path: '/forgot-password',
    element: <ForgotPassword />,
  },
  {
    path: '/reset-password',
    element: <ResetPassword />,
  },
  {
    path: 'register',
    element: <Register />,
  },
  {
    path:'invoice/:id',
    element:<Invoice />
  },
  {
    path:'payment/:id',
    element:<PaymentConfirmation />
  },

  // Protected Routes Group (Wrapped with ProtectedRoute)
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: '/account/:role',
        element: <AccountLayout />,
        children: [
          {path:'dashboard', element:<Dashboard />},
          {path:'create', element:<AddNewProperty />},
          {path:'properties', element:<PropertiesPage />},
          {path:'landlords', element:<LandlordsPage />},
          {path:'tenants', element:<TenantsPage />},
          {path:'payments', element: <Payments />},
          {path:'invoices', element: <Invoices />},
          {path:'repairs', element:<Repairs />},
          {path:'add-repairs', element:<AddRepairs />},
          {path:'property/:id', element: <SingleProperty />}
        ],
      },
      
      
      
    ],
  },
]);

export default router;
