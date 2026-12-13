import React from "react";

import {
    Routes,
    Route,
    Navigate,
    Outlet
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import ErrorBoundary from "./components/ErrorBoundary";

import DashBoard from "./pages/DashBoard";
import Register from "./pages/Register";
import Login from "./pages/Login";

import Properties from "./components/Properties";
import AddProperty from "./components/AddProperty";
import Tenants from "./components/Tenants";
import Settings from "./components/Setting";
import Chatbot from "./components/chatbot.jsx";

// Protected Route
const ProtectedRoute = ({ allowedRoles }) => {

    const token = localStorage.getItem("token");

    const tenant = JSON.parse(
        localStorage.getItem("tenant") || "null"
    );

    // Check login
    if (!token || !tenant) {
        return <Navigate to="/login" replace />;
    }

    // Check user role
    if (
        allowedRoles &&
        !allowedRoles.includes(tenant.role)
    ) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
};


// Main Layout
const MainLayout = () => {

    return (
        <>
            <Navbar />

            <div className="flex min-h-screen">

                <Sidebar />

                <div className="flex-1 min-w-0">

                    <ErrorBoundary>
                        <Outlet />
                    </ErrorBoundary>

                </div>

            </div>

            <Footer />
        </>
    );
};


// Main App
const App = () => {

    return (

        <Routes>

            {/* Default Page */}

            <Route
                path="/"
                element={<Navigate to="/register" replace />}
            />


            {/* Public Routes */}

            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                path="/login"
                element={<Login />}
            />


            {/* Admin and Member Routes */}

            <Route element={
                <ProtectedRoute
                    allowedRoles={["admin", "member"]}
                />
            }>

                <Route element={<MainLayout />}>

                    <Route
                        path="/dashboard"
                        element={<DashBoard />}
                    />

                    <Route
                        path="/properties"
                        element={<Properties />}
                    />

                    <Route
                        path="/about"
                        element={<Settings />}
                    />

                    <Route
                        path="/chatbot"
                        element={<Chatbot />}
                    />


                    {/* Admin Only Routes */}

                    <Route element={
                        <ProtectedRoute
                            allowedRoles={["admin"]}
                        />
                    }>

                        <Route
                            path="/add-property"
                            element={<AddProperty />}
                        />

                        <Route
                            path="/tenants"
                            element={<Tenants />}
                        />

                        <Route
                            path="/settings"
                            element={<Settings />}
                        />

                    </Route>

                </Route>

            </Route>


            {/* Unknown Route */}

            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />

        </Routes>

    );
};

export default App;