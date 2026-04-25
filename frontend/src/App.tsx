import { Navigate, Route, Routes } from "react-router";

import Header from "@/components/layout/Header";
import ProtectedRoute from "@/components/routing/ProtectedRoute";
import AccountPage from "@/pages/account/AccountPage";
import CourtFormPage from "@/pages/courts/CourtFormPage";
import CourtsPage from "@/pages/courts/CourtsPage";
import MyCourtsPage from "@/pages/courts/MyCourtsPage";
import LoginPage from "@/pages/auth/LoginPage";
import NotFoundPage from "@/pages/NotFoundPage";
import OtpPage from "@/pages/auth/OtpPage";
import SignupPage from "@/pages/auth/SignupPage";

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-green-950">
      <Header />
      <Routes>
        <Route element={<CourtsPage />} path="/" />
        <Route element={<CourtsPage />} path="/courts" />
        <Route element={<SignupPage />} path="/signup" />
        <Route element={<OtpPage />} path="/verify-otp" />
        <Route element={<LoginPage />} path="/login" />
        <Route element={<Navigate replace to="/login" />} path="/signupDashboard" />
        <Route element={<ProtectedRoute />}>
          <Route element={<AccountPage />} path="/dashboard" />
          <Route element={<AccountPage />} path="/loginDashboard" />
          <Route element={<MyCourtsPage />} path="/courts/mine" />
          <Route element={<CourtFormPage />} path="/courts/new" />
          <Route element={<CourtFormPage />} path="/courts/:id/edit" />
        </Route>
        <Route element={<NotFoundPage />} path="*" />
      </Routes>
      <footer className="border-t border-stone-200 px-5 py-6 text-center text-xs text-stone-500">
        FutsalHub · Find a court. Play the game.
      </footer>
    </div>
  );
}
