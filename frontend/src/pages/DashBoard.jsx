import React, { useEffect, useState } from "react";
import socket from "../services/socket";

function Dashboard() {

    const [activities, setActivities] = useState([]);
    const [onlineUsers, setOnlineUsers] = useState([]);
    const [connected, setConnected] = useState(socket.connected);

    // Update document title
    useEffect(() => {
        document.title = "RentEasy Dashboard";
    }, []);

    // Socket.IO connection and live activities
    useEffect(() => {

        const handleConnect = () => {
            console.log("Dashboard connected:", socket.id);
            setConnected(true);
        };

        const handleError = (error) => {
            console.log("Socket error:", error.message);
            setConnected(false);
        };

        const handleDisconnect = () => {
            console.log("Dashboard disconnected");
            setConnected(false);
        };

        // Receive workspace activities
        const handleActivity = (activity) => {
            setActivities((previousActivities) => [
                activity,
                ...previousActivities
            ]);
        };

        // Receive online users
        const handleOnlineUsers = (users) => {
            setOnlineUsers(users);
        };

        socket.on("connect", handleConnect);
        socket.on("connect_error", handleError);
        socket.on("disconnect", handleDisconnect);

        socket.on("workspace:activity", handleActivity);
        socket.on("workspace:users", handleOnlineUsers);

        // Connect if not already connected
        if (!socket.connected) {
            socket.connect();
        }

        return () => {

            socket.off("connect", handleConnect);
            socket.off("connect_error", handleError);
            socket.off("disconnect", handleDisconnect);

            socket.off("workspace:activity", handleActivity);
            socket.off("workspace:users", handleOnlineUsers);

        };

    }, []);

    return (

        <div className="min-h-screen bg-slate-100 p-6">

            {/* Dashboard Heading */}

            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">

                <div>
                    <h1 className="text-3xl font-bold text-slate-800">
                        RentEasy Dashboard
                    </h1>

                    <p className="text-gray-600 mt-2">
                        Welcome to RentEasy Workspace!
                    </p>
                </div>

                {/* Connection Status */}

                <div className="mt-4 md:mt-0">

                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                        connected
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                    }`}>
                        {connected ? "● Connected" : "● Disconnected"}
                    </span>

                </div>

            </div>

            {/* Online Users */}

            <div className="bg-white shadow rounded-xl p-6 mb-6">

                <h2 className="text-xl font-semibold text-slate-800 mb-4">
                    Online Users
                </h2>

                <p className="text-green-600 font-semibold mb-4">
                    {onlineUsers.length} Users Online
                </p>

                {onlineUsers.length === 0 ? (

                    <p className="text-gray-500">
                        No users currently online
                    </p>

                ) : (

                    onlineUsers.map((user, index) => (

                        <div
                            key={user.userId || index}
                            className="border-b py-3 flex items-center justify-between"
                        >

                            <div>
                                <p className="font-medium text-slate-800">
                                    {user.name}
                                </p>

                                <p className="text-sm text-gray-500">
                                    Role: {user.role}
                                </p>
                            </div>

                            <span className="text-green-600 text-sm font-medium">
                                ● Online
                            </span>

                        </div>

                    ))

                )}

            </div>

            {/* Live Workspace Activity */}

            <div className="bg-white shadow rounded-xl p-6">

                <h2 className="text-xl font-semibold text-slate-800 mb-4">
                    Live Workspace Activity
                </h2>

                {activities.length === 0 ? (

                    <p className="text-gray-500">
                        No recent activities.
                    </p>

                ) : (

                    activities.map((activity, index) => (

                        <div
                            key={index}
                            className="border-b py-4"
                        >

                            <p className="font-semibold text-slate-800">
                                {activity.message}
                            </p>

                            <p className="text-sm text-blue-600 mt-1">
                                {activity.action}
                            </p>

                            <p className="text-xs text-gray-500 mt-2">
                                {activity.user} - {
                                    new Date(activity.time).toLocaleString()
                                }
                            </p>

                        </div>

                    ))

                )}

            </div>

        </div>

    );

}

export default Dashboard;