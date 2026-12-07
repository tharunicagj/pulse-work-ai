import React from "react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import DashBoard from "./pages/DashBoard";
import Properties from "./components/Properties";
import AddProperty from "./components/AddProperty";
import Tenants from "./components/Tenants";
import Settings from "./components/Setting";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ErrorBoundary from "./components/ErrorBoundary";
import Chatbot from "./components/Chatbot";
import {
    Routes,
    Route,
    Navigate,
    Outlet
} from "react-router-dom";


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
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};


const App = () => {

    return (
        <>
            <Navbar />

            <div className="flex">

                <Sidebar />

                <ErrorBoundary>

                    <Routes>

                        {/* Public Routes */}
                        <Route
                            path="/login"
                            element={<Login />}
                        />

                        <Route
                            path="/register"
                            element={<Register />}
                        />


                        {/* Admin and Member Routes */}
                        <Route element={
                            <ProtectedRoute
                                allowedRoles={["admin", "member"]}
                            />
                        }>

                            <Route
                                path="/"
                                element={<DashBoard />}
                            />

                            <Route
                                path="/properties"
                                element={<Properties />}
                            />

                            <Route
                                path="/settings"
                                element={<Settings />}
                            />

                        </Route>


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

                        </Route>
                            <Route path="/chatbot" element={<Chatbot />} />

                        {/* Unknown Route */}
                        <Route
                            path="*"
                            element={<Navigate to="/" replace />}
                        />

                    </Routes>

                </ErrorBoundary>

            </div>

            <Footer />
        </>
    );
};

export default App;