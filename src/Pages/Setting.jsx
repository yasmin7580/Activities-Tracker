import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import AuthContext from '../Context/AuthContext';
import { Bell, ChevronRight, Download, ListChecks, LogOut, Moon, Pencil, Settings2, Undo2, UserRound } from 'lucide-react';
import Swal from 'sweetalert2';
import { signOut } from 'firebase/auth';
import auth from '../../firebase.init';

const Setting = () => {

    const navigate = useNavigate()
    const { limit, setLimit } = useContext(AuthContext)
    const handleLimit = () => {
        setLimit(Number(limit))
        navigate("/all-activities")
    }

    const { user } = useContext(AuthContext)
    console.log(user);
    const handleSignOut = () => {

        Swal.fire({
            title: "Logout?",
            text: "Are you sure you want to logout from your account?",
            icon: "warning",
            background: "#182238",
            color: "#f1f5f9",
            iconColor: "#f87171",
            showCancelButton: true,
            confirmButtonText: "Yes, Logout",
            cancelButtonText: "Stay Logged In",
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#334155",
            reverseButtons: true,
            focusCancel: true,
            customClass: {
                popup: "rounded-2xl border border-slate-700",
                title: "text-xl font-bold",
                htmlContainer: "text-sm text-slate-400",
                confirmButton: "rounded-lg px-5 py-2.5 text-sm font-semibold",
                cancelButton: "rounded-lg px-5 py-2.5 text-sm font-semibold"
            }
        }).then((result) => {
            if (result.isConfirmed) {
                signOut(auth).then(() => {
                    navigate("/sign-in");
                });
            }
        });


    }
    return (

        <div className="min-h-screen bg-[#0f172a] text-white px-4 py-6 sm:px-6 lg:px-10">

            {/* Back Button */}
            <div className="max-w-4xl mx-auto">
                {/* <Link
                    to={"/"}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#182238] border border-slate-700/50 text-gray-300 hover:text-white hover:bg-slate-700 transition mb-6"
                >
                    <Undo2 size={19} />
                </Link> */}

                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-4 mb-3">
                        <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400">
                            <UserRound size={28} />
                        </div>

                        <div>
                            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                                Account Settings
                            </h1>
                            <p className="text-sm text-gray-400 mt-1">
                                Manage your account preferences
                            </p>
                        </div>
                    </div>
                </div>

                <div className="space-y-5">

                    {/* Profile Section */}
                    <div className="bg-[#182238] border border-slate-700/50 rounded-2xl p-5 sm:p-6">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                                <UserRound size={30} />
                            </div>

                            <div className="flex-1 min-w-0">
                                <h2 className="font-semibold text-lg">Your Profile</h2>
                                <p className="text-sm text-gray-400">
                                    Personalize your account information
                                </p>
                            </div>

                            <button className="btn btn-sm bg-slate-700 border-none text-white hover:bg-slate-600">
                                Edit Profile
                            </button>
                        </div>
                    </div>

                    {/* Preferences */}
                    <div className="bg-[#182238] border border-slate-700/50 rounded-2xl p-5 sm:p-6">
                        <div className="flex items-center gap-2 mb-5">
                            <Settings2 size={19} className="text-cyan-400" />
                            <h2 className="font-semibold text-lg">Preferences</h2>
                        </div>

                        {/* Activities Limit */}
                        <div className="pb-5 border-b border-slate-700/60">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center text-cyan-400">
                                    <ListChecks size={20} />
                                </div>

                                <div>
                                    <h3 className="font-medium">Activities per page</h3>
                                    <p className="text-xs text-gray-400">
                                        Change how many activities show on each page
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3">
                                <input
                                    onChange={(e) => setLimit(e.target.value)}
                                    className="input w-full bg-[#0f172a] border-slate-700 focus:border-cyan-400 text-white outline-none"
                                    type="number"
                                    name="limit"
                                    placeholder="Enter limit value"
                                />

                                <button
                                    onClick={handleLimit}
                                    className="btn bg-cyan-400 text-slate-950 border-none hover:bg-cyan-300 sm:px-8"
                                >
                                    Apply Changes
                                </button>
                            </div>
                        </div>

                        {/* Theme */}
                        <div className="flex items-center justify-between py-5 border-b border-slate-700/60">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-purple-400/10 flex items-center justify-center text-purple-400">
                                    <Moon size={20} />
                                </div>

                                <div>
                                    <h3 className="font-medium">Dark Theme</h3>
                                    <p className="text-xs text-gray-400">
                                        Customize your appearance
                                    </p>
                                </div>
                            </div>

                            <input type="checkbox" className="toggle toggle-info" defaultChecked />
                        </div>

                        {/* Notifications */}
                        <div className="flex items-center justify-between pt-5">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-orange-400/10 flex items-center justify-center text-orange-400">
                                    <Bell size={20} />
                                </div>

                                <div>
                                    <h3 className="font-medium">Notifications</h3>
                                    <p className="text-xs text-gray-400">
                                        Manage your notification preferences
                                    </p>
                                </div>
                            </div>

                            <input type="checkbox" className="toggle toggle-info" defaultChecked />
                        </div>
                    </div>

                    {/* Account Management */}
                    <div className="bg-[#182238] border border-slate-700/50 rounded-2xl p-5 sm:p-6">
                        <div className="flex items-center gap-2 mb-5">
                            <UserRound size={19} className="text-cyan-400" />
                            <h2 className="font-semibold text-lg">Account Management</h2>
                        </div>

                        <div className="space-y-3">

                            <button className="w-full flex items-center justify-between gap-3 p-4 rounded-xl bg-[#0f172a] border border-slate-700/50 hover:border-cyan-400/40 transition text-left">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-blue-400/10 flex items-center justify-center text-blue-400">
                                        <Pencil size={19} />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-medium">Change Display Name</h3>
                                        <p className="text-xs text-gray-400">Update your profile name</p>
                                    </div>
                                </div>
                                <ChevronRight size={19} className="text-gray-500 shrink-0" />
                            </button>

                            <button className="w-full flex items-center justify-between gap-3 p-4 rounded-xl bg-[#0f172a] border border-slate-700/50 hover:border-cyan-400/40 transition text-left">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-green-400/10 flex items-center justify-center text-green-400">
                                        <Download size={19} />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-medium">Export My Data</h3>
                                        <p className="text-xs text-gray-400">Download your activity history</p>
                                    </div>
                                </div>
                                <ChevronRight size={19} className="text-gray-500 shrink-0" />
                            </button>

                        </div>
                    </div>

                    {/* Danger Zone */}
                    <div className="bg-[#182238] border border-red-500/20 rounded-2xl p-5 sm:p-6">
                        <h2 className="font-semibold text-lg text-red-400 mb-2">
                            Sign Out
                        </h2>

                        <p className="text-sm text-gray-400 mb-5">
                            Sign out of your account on this device.
                        </p>

                        <button onClick={handleSignOut} className="btn w-full sm:w-auto bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500 hover:text-white hover:border-red-500 transition">
                            <LogOut size={18} />
                            Logout
                        </button>
                    </div>

                    {/* Footer */}
                    <p className="text-center text-xs text-gray-500 pt-2 pb-5">
                        Daily Routine · Manage your day, your way.
                    </p>

                </div>
            </div>
        </div>

    );
};

export default Setting;