import { createBrowserRouter } from "react-router";
import { StartScreen } from "./screens/StartScreen";
import { QuizScreen } from "./screens/QuizScreen";
import { ResultScreen } from "./screens/ResultScreen";
import { AdminDashboard } from "./screens/AdminDashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: StartScreen,
  },
  {
    path: "/quiz",
    Component: QuizScreen,
  },
  {
    path: "/result",
    Component: ResultScreen,
  },
  {
    path: "/admin",
    Component: AdminDashboard,
  },
]);