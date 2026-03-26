import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Public Pages
import { Login } from "../components/Login";
import { Signup } from "../components/SignUp";
import { ForgotPassword } from "../components/ForgotPassword";
import { ResetPassword } from "../components/ResetPassword";

// Route Protection
import { ProtectedRoute } from "../components/ProtectedRoute";
import { PublicRoute } from "../components/PublicRoute";

// Layouts
import { AdminLayout } from "../components/admin/AdminLayout";
import { JudgeLayout } from "../components/judge/JudgeLayout";
import { ParticipantLayout } from "../components/Participant/ParticipantLayout";
import { UserLayout } from "../components/user/UserLayout";

// Dashboards
import { AdminDashboard } from "../components/admin/AdminDashboard";
import { JudgeDashboard } from "../components/judge/JudgeDashboard";
import { ParticipantDashboard } from "../components/Participant/ParicipantDahboard";

// Admin Pages
import ManageHackathons from "../components/admin/ManageHackathons";
import ManageProblems from "../components/admin/ManageProblems";
import ManageTeams from "../components/admin/ManageTeams";
import Registrations from "../components/admin/Registrations";
import Submissions from "../components/admin/Submissions";
import Certificates from "../components/admin/Certificates";
import Notifications from "../components/admin/Notifications";

// Judge Pages
import JudgeHackathons from "../components/judge/JudgeHackathons";
import EvaluateSubmission from "../components/judge/EvaluateSubmission";
import JudgeNotifications from "../components/judge/JudgeNotifications";

// Participant Pages
import MyTeams from "../components/Participant/MyTeams";
import RegisterHackathon from "../components/Participant/RegisterHackathon";
import MySubmissions from "../components/Participant/MySubmissions";
import ParticipantCertificates from "../components/Participant/ParticipantCertificates";
import ParticipantNotifications from "../components/Participant/ParticipantNotifications";

import { Home } from "../components/user/Home";
import { AboutUs } from "../components/user/AboutUs";
import { ContactUs } from "../components/user/ContactUs";
import { Hackathons } from "../components/user/Hackathons";
import { Teams } from "../components/user/Teams";
import { Submissions as UserSubmissions } from "../components/user/Submissions";
import { Error404 } from "../components/Error404";


// Router
const router = createBrowserRouter([
  // 🔓 Public Routes
  { path: "/", element: <PublicRoute><Login /></PublicRoute> },
  { path: "/signup", element: <PublicRoute><Signup /></PublicRoute> },
  { path: "/forgot-password", element: <PublicRoute><ForgotPassword /></PublicRoute> },
  { path: "/reset-password/:token", element: <PublicRoute><ResetPassword /></PublicRoute> },

  // 👨‍💼 ADMIN ROUTES
  {
    path: "/admin",
    element: <ProtectedRoute allowedRoles={["admin", "super-admin"]}><AdminLayout /></ProtectedRoute>,
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "hackathons", element: <ManageHackathons /> },
      { path: "problems", element: <ManageProblems /> },
      { path: "teams", element: <ManageTeams /> },
      { path: "registrations", element: <Registrations /> },
      { path: "submissions", element: <Submissions /> },
      { path: "certificates", element: <Certificates /> },
      { path: "notifications", element: <Notifications /> },
    ],
  },

  // ⚖️ JUDGE ROUTES
  {
    path: "/judge",
    element: <ProtectedRoute allowedRoles={["judge"]}><JudgeLayout /></ProtectedRoute>,
    children: [
      { index: true, element: <JudgeDashboard /> },
      { path: "hackathons", element: <JudgeHackathons /> },
      { path: "evaluate", element: <EvaluateSubmission /> },
      { path: "notifications", element: <JudgeNotifications /> },
    ],
  },

  // 👤 USER ROUTES
  {
    path: "/user",
    element: <ProtectedRoute allowedRoles={["user"]}><UserLayout /></ProtectedRoute>,
    children: [
      { path: "home", element: <Home /> },
      { path: "about", element: <AboutUs /> },
      { path: "contact", element: <ContactUs /> },
      { path: "hackathons", element: <Hackathons /> },
      { path: "teams", element: <Teams /> },
      { path: "submissions", element: <UserSubmissions /> },
    ],
  },

  // 👨‍💻 PARTICIPANT ROUTES
  {
    path: "/participant",
    element: <ProtectedRoute allowedRoles={["participant", "mentor"]}><ParticipantLayout /></ProtectedRoute>,
    children: [
      { index: true, element: <ParticipantDashboard /> },
      { path: "teams", element: <MyTeams /> },
      { path: "register", element: <RegisterHackathon /> },
      { path: "submissions", element: <MySubmissions /> },
      { path: "certificates", element: <ParticipantCertificates /> },
      { path: "notifications", element: <ParticipantNotifications /> },
    ],
  },
    { path: "*", element: <Error404 /> },
]);

const AppRouter = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;