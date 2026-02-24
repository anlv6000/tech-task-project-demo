import { createBrowserRouter } from "react-router";
import Landing from "./pages/guest/Landing";
import Register from "./pages/guest/Register";
import Login from "./pages/guest/Login";
import ForgotPassword from "./pages/guest/ForgotPassword";
import UserDashboard from "./pages/user/Dashboard";
import ProjectList from "./pages/user/ProjectList";
import ProjectDetail from "./pages/user/ProjectDetail";
import TaskBoard from "./pages/user/TaskBoard";
import TaskDetail from "./pages/user/TaskDetail";
import Reports from "./pages/user/Reports";
import Notifications from "./pages/user/Notifications";
import Profile from "./pages/user/Profile";
import AdminDashboard from "./pages/admin/Dashboard";
import UserManagement from "./pages/admin/UserManagement";
import ProjectManagement from "./pages/admin/ProjectManagement";
import AdminReports from "./pages/admin/Reports";
import AuditLogs from "./pages/admin/AuditLogs";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/forgot-password",
    Component: ForgotPassword,
  },
  // User routes
  {
    path: "/dashboard",
    Component: UserDashboard,
  },
  {
    path: "/projects",
    Component: ProjectList,
  },
  {
    path: "/projects/:id",
    Component: ProjectDetail,
  },
  {
    path: "/tasks",
    Component: TaskBoard,
  },
  {
    path: "/tasks/:id",
    Component: TaskDetail,
  },
  {
    path: "/reports",
    Component: Reports,
  },
  {
    path: "/notifications",
    Component: Notifications,
  },
  {
    path: "/profile",
    Component: Profile,
  },
  // Admin routes
  {
    path: "/admin",
    Component: AdminDashboard,
  },
  {
    path: "/admin/users",
    Component: UserManagement,
  },
  {
    path: "/admin/projects",
    Component: ProjectManagement,
  },
  {
    path: "/admin/reports",
    Component: AdminReports,
  },
  {
    path: "/admin/audit",
    Component: AuditLogs,
  },
]);
