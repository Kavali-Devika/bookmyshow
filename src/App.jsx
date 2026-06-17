import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CityProvider } from "./context/CityContext";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ProtectedRoute from "./components/common/ProtectedRoute";

import HomePage from "./pages/HomePage";
import MoviesPage from "./pages/MoviesPage";
import MovieDetailPage from "./pages/MovieDetailPage";
import ShowsPage from "./pages/ShowsPage";
import SeatSelectionPage from "./pages/SeatSelectionPage";
import CheckoutPage from "./pages/CheckoutPage";
import ConfirmationPage from "./pages/ConfirmationPage";
import ProfilePage from "./pages/ProfilePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import StreamPage     from "./pages/StreamPage";
import EventsPage     from "./pages/EventsPage";
import PlaysPage      from "./pages/PlaysPage";
import SportsPage     from "./pages/SportsPage";
import ActivitiesPage     from "./pages/ActivitiesPage";
import ListYourShowPage  from "./pages/ListYourShowPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageMovies from "./pages/admin/ManageMovies";
import ManageTheaters from "./pages/admin/ManageTheaters";
import ManageShows from "./pages/admin/ManageShows";
import AdminBookings from "./pages/admin/AdminBookings";

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <CityProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                {/* Public routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/movies" element={<MoviesPage />} />
                <Route path="/movies/:id" element={<MovieDetailPage />} />
                <Route path="/movies/:id/shows" element={<ShowsPage />} />
                <Route path="/stream"     element={<StreamPage     />} />
                <Route path="/events"     element={<EventsPage     />} />
                <Route path="/plays"      element={<PlaysPage      />} />
                <Route path="/sports"     element={<SportsPage     />} />
                <Route path="/activities"      element={<ActivitiesPage    />} />
                <Route path="/list-your-show" element={<ListYourShowPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                {/* Protected routes — must be logged in */}
                <Route
                  path="/booking/:showId"
                  element={
                    <ProtectedRoute>
                      <SeatSelectionPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/checkout"
                  element={
                    <ProtectedRoute>
                      <CheckoutPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/confirmation/:bookingId"
                  element={
                    <ProtectedRoute>
                      <ConfirmationPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <ProfilePage />
                    </ProtectedRoute>
                  }
                />

                {/* Admin routes — accessible to any logged-in user */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute >
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/movies"
                  element={
                    <ProtectedRoute >
                      <ManageMovies />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/theaters"
                  element={
                    <ProtectedRoute >
                      <ManageTheaters />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/shows"
                  element={
                    <ProtectedRoute >
                      <ManageShows />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/bookings"
                  element={
                    <ProtectedRoute >
                      <AdminBookings />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </main>
            <Footer />
          </div>
          </CityProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
