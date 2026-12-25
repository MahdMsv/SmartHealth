import { Route, Routes } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import PrivateLayout from "./components/PrivateLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import { HealthProvider } from "./context/HealthContext";
import { useAuth } from "./context/AuthContext";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import BMICalculator from "./pages/BMICalculator";
import CalorieCalculator from "./pages/CalorieCalculator";
import NutritionPlans from "./pages/NutritionPlans";
import WeightTracker from "./pages/WeightTracker";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

export default function App() {
  const { user } = useAuth();
  return (
    // key remounts the health provider so each user loads their own data
    <HealthProvider key={user ? user.id : "guest"}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route
            element={
              <ProtectedRoute>
                <PrivateLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="bmi" element={<BMICalculator />} />
            <Route path="calories" element={<CalorieCalculator />} />
            <Route path="nutrition" element={<NutritionPlans />} />
            <Route path="weight" element={<WeightTracker />} />
            <Route path="profile" element={<Profile />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HealthProvider>
  );
}
