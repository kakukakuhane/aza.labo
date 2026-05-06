import { createBrowserRouter } from "react-router";
import { StartScreen } from "./app/screens/StartScreen";
import { QuizScreen } from "./app/screens/QuizScreen";
import { ResultScreen } from "./app/screens/ResultScreen";
import { AdminDashboard } from "./app/screens/AdminDashboard";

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