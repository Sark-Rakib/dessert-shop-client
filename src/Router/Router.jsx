import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import Tuition from "../Pages/Tuition";
import About from "../Pages/About";
import Contact from "../Pages/Contact";
import AuthLayout from "../AuthLayout/AuthLayout";
import Login from "../Pages/Auth/Login";
import Register from "../Pages/Auth/Register";
import AddTuition from "../Component/AddTuition";
import Root from "../Component/Root";
import Error from "../Component/Error";
import DashboardLayout from "../AuthLayout/DashboardLayout";
import Admin from "../Pages/Dashboard/Admin";
import Student from "../Pages/Dashboard/Student";
// import PaymentHistory from "../Pages/Dashboard/PaymentHistory";
import TuitionDetails from "../Component/TuitionDetails";
import PrivateRoute from "./PrivateRoute";
import MyProfile from "../Component/MyProfile";
import EditProfile from "../Component/EditProfile";
import EditTuition from "../Component/EditTuition";
import MyTuition from "../Pages/Dashboard/MyTuition";
import MyApplication from "../Pages/Dashboard/MyApplication";
import TermService from "../Component/TermService";
import Privacy from "../Component/Privacy";
import DashboardHome from "../Pages/Dashboard/DashboardHome";
import MenuCard from "../Component/MenuCard";
import Mata from "../Pages/Mata";
import Khirsha from "../Pages/Khirsha";
import Rasmalai from "../Pages/Rasmalai";
import Yogurt from "../Pages/Yogurt";
import Sweets from "../Pages/Sweets";
import CustomerOrder from "../Pages/Dashboard/CustomerOrder";
import CustomerContact from "../Pages/Dashboard/CustomerContact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/tuition",
        element: <Tuition></Tuition>,
      },
      {
        path: "/tuition-details/:id",
        element: <TuitionDetails></TuitionDetails>,
      },

      {
        path: "/about",
        Component: About,
      },
      {
        path: "/contact",
        Component: Contact,
      },
      {
        path: "/menucard",
        Component: MenuCard,
      },
      {
        path: "/sweet",
        Component: Sweets,
      },
      {
        path: "/doi",
        Component: Yogurt,
      },
      {
        path: "/rashmalai",
        Component: Rasmalai,
      },
      {
        path: "/khirsha",
        Component: Khirsha,
      },
      {
        path: "/mata",
        Component: Mata,
      },
      {
        path: "/add-tuition",
        Component: AddTuition,
      },

      {
        path: "/terms-service",
        Component: TermService,
      },
      {
        path: "/privacy-policy",
        Component: Privacy,
      },
    ],
  },
  {
    path: "/",
    Component: AuthLayout,
    children: [
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
    ],
  },
  {
    path: "/dashboard",
    Component: DashboardLayout,
    children: [
      {
        index: true,
        Component: DashboardHome,
      },
      {
        path: "/dashboard/student",
        element: (
          <PrivateRoute>
            <Student></Student>
          </PrivateRoute>
        ),
      },
      {
        path: "/dashboard/tuition/:id/edit",
        Component: EditTuition,
      },

      {
        path: "/dashboard/admin",
        element: (
          <PrivateRoute>
            <Admin></Admin>
          </PrivateRoute>
        ),
      },
      // {
      //   path: "/dashboard/payment",
      //   Component: PaymentHistory,
      // },
      {
        path: "/dashboard/my-tuition",
        Component: MyTuition,
      },
      {
        path: "/dashboard/customer-orders",
        Component: CustomerOrder,
      },
      {
        path: "/dashboard/customer-contact",
        Component: CustomerContact,
      },
      {
        path: "/dashboard/my-application",
        Component: MyApplication,
      },
      {
        path: "/dashboard/profile",
        Component: MyProfile,
      },
      {
        path: "/dashboard/edit-profile",
        Component: EditProfile,
      },
    ],
  },
  {
    path: "*",
    Component: Error,
  },
]);
