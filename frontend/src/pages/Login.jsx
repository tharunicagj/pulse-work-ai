import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginTenant } from "../services/TenantApi";
import socket from "../services/socket";

function Login() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    // Handle input changes
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Login function
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage("");

            const response = await loginTenant(form);

            // Save login information
            localStorage.setItem("token", response.token);
            localStorage.setItem(
                "tenant",
                JSON.stringify(response.tenant)
            );

            // Connect authenticated Socket.IO
            socket.auth = {
                token: response.token
            };

            socket.connect();

            setMessage("Login successful!");

            // Navigate to Dashboard
            setTimeout(() => {
                navigate("/dashboard");
            }, 1000);

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Login failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">

            <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

                {/* LEFT SIDE - LOGIN FORM */}

                <div className="flex items-center justify-center p-7 md:p-12">

                    <div className="w-full max-w-md">

                        <h1 className="text-3xl font-bold text-slate-900 mb-2">
                            RentEasy<span className="text-sky-500">.</span>
                        </h1>

                        <p className="text-sky-600 font-semibold text-sm uppercase tracking-widest mt-8 mb-2">
                            Welcome Back
                        </p>

                        <h2 className="text-3xl font-bold text-slate-800 mb-3">
                            Login to Your Account
                        </h2>

                        <p className="text-gray-500 mb-8">
                            Welcome back! Enter your details to continue.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-5">

                            {/* EMAIL */}

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={form.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
                                    required
                                />
                            </div>

                            {/* PASSWORD */}

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Password
                                </label>

                                <div className="relative">

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Enter your password"
                                        value={form.password}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
                                        required
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-3 text-sm font-medium text-sky-600"
                                    >
                                        {showPassword ? "Hide" : "Show"}
                                    </button>

                                </div>
                            </div>

                            {/* LOGIN BUTTON */}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-slate-900 hover:bg-sky-600 text-white font-semibold py-3.5 rounded-xl transition duration-300 shadow-lg disabled:opacity-60"
                            >
                                {loading ? "Logging in..." : "Login →"}
                            </button>

                            {/* MESSAGE */}

                            {message && (
                                <p
                                    className={`text-center text-sm font-medium ${
                                        message === "Login successful!"
                                            ? "text-green-600"
                                            : "text-red-500"
                                    }`}
                                >
                                    {message}
                                </p>
                            )}

                        </form>

                        {/* REGISTER LINK */}

                        <div className="mt-7 text-center">

                            <p className="text-gray-500 text-sm">
                                Don't have an account?{" "}

                                <Link
                                    to="/register"
                                    className="text-sky-600 font-bold hover:text-sky-800"
                                >
                                    Create Account
                                </Link>

                            </p>

                        </div>

                        <p className="text-center text-xs text-gray-400 mt-10">
                            © 2026 RentEasy. All rights reserved.
                        </p>

                    </div>

                </div>

                {/* RIGHT SIDE - PROPERTY IMAGE */}

                <div className="relative min-h-[300px] md:min-h-[700px]">

                    <img
                        src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200"
                        alt="Modern house"
                        className="absolute inset-0 w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-slate-950/50"></div>

                    <div className="absolute bottom-12 left-8 right-8 text-white">

                        <p className="text-sky-300 font-semibold tracking-widest uppercase text-sm mb-3">
                            Your Space. Your Comfort.
                        </p>

                        <h2 className="text-4xl font-bold leading-tight mb-4">
                            Find a Place
                            <br />
                            You'll Love to Call Home.
                        </h2>

                        <p className="text-gray-200 leading-relaxed">
                            Explore properties, connect with tenants,
                            and manage your rental experience with RentEasy.
                        </p>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default Login;