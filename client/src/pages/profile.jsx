import { useEffect, useState } from "react";
import axios from "axios";
import { User, Mail, Phone, Shield } from "lucide-react";

function Profile() {
    const [user, setUser] = useState({
        name: "",
        email: "",
        phone: "",
        role: "",
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await axios.get(
                "http://localhost:5000/api/users/profile",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setUser(res.data.user);
        } catch (error) {
            console.log(error);
            alert("Failed to load profile.");
        }
    };

    const updateProfile = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await axios.put(
                "http://localhost:5000/api/users/profile",
                {
                    name: user.name,
                    phone: user.phone,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setUser(res.data.user);
            alert("Profile updated successfully!");
        } catch (error) {
            console.log(error);
            alert("Failed to update profile.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 py-10">
            <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">

                <div className="flex flex-col items-center mb-8">
                    <div className="w-24 h-24 rounded-full bg-slate-600 flex items-center justify-center">
                        <User size={48} className="text-white" />
                    </div>

                    <h1 className="text-3xl font-bold mt-4">
                        My Profile
                    </h1>
                </div>

                <div className="space-y-6">

                    <div>
                        <label className="flex items-center gap-2 font-semibold mb-2">
                            <User size={18}/>
                            Name
                        </label>

                        <input
                            type="text"
                            value={user.name}
                            onChange={(e)=>
                                setUser({...user,name:e.target.value})
                            }
                            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-slate-500"
                        />
                    </div>

                    <div>
                        <label className="flex items-center gap-2 font-semibold mb-2">
                            <Mail size={18}/>
                            Email
                        </label>

                        <input
                            type="email"
                            value={user.email}
                            readOnly
                            className="w-full border rounded-lg p-3 bg-gray-100"
                        />
                    </div>

                    <div>
                        <label className="flex items-center gap-2 font-semibold mb-2">
                            <Phone size={18}/>
                            Phone
                        </label>

                        <input
                            type="text"
                            value={user.phone}
                            onChange={(e)=>
                                setUser({...user,phone:e.target.value})
                            }
                            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-slate-500"
                        />
                    </div>

                    <div>
                        <label className="flex items-center gap-2 font-semibold mb-2">
                            <Shield size={18}/>
                            Role
                        </label>

                        <input
                            type="text"
                            value={user.role}
                            readOnly
                            className="w-full border rounded-lg p-3 bg-gray-100 capitalize"
                        />
                    </div>

                    <button
                        onClick={updateProfile}
                        className="w-full bg-slate-600 text-white py-3 rounded-lg font-semibold hover:bg-slate-700 transition"
                    >
                        Save Changes
                    </button>

                </div>

            </div>
        </div>
    );
}

export default Profile;