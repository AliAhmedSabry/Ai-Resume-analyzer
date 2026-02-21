import { useState, useEffect } from "react";
import api from "../api/axios";

const Profile = () => {
    const [user, setUser] = useState<any>(null);

    const [name, setName] = useState("");
    const [profilePic, setProfilePic] = useState("");

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            const { data } = await api.get("/users/profile");
            setUser(data);
            setName(data.name);
            setProfilePic(data.profilePic || "");
        };

        fetchProfile();
    }, []);

    const handleImageUpload = (e: any) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            setProfilePic(reader.result as string);
        };
        reader.readAsDataURL(file);
    };

    const updateHandler = async () => {
        setLoading(true);

        const { data } = await api.put("/users/profile", {
            name,
            profilePic,
            currentPassword,
            newPassword,
        });

        localStorage.setItem("userInfo", JSON.stringify({
            ...JSON.parse(localStorage.getItem("userInfo") || "{}"),
            name: data.name,
            profilePic: data.profilePic
        }));

        setUser(data);
        setCurrentPassword("");
        setNewPassword("");
        setLoading(false);

        alert("Profile Updated Successfully ✅");
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
            <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl p-8">

                <h2 className="text-3xl font-bold mb-8 text-center">
                    Edit Profile
                </h2>

                {/* Avatar */}
                <div className="flex flex-col items-center mb-8">
                    <div className="relative">
                        <img
                            src={profilePic || "https://i.pravatar.cc/150"}
                            className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
                        />
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                    </div>
                    <p className="text-sm text-gray-500 mt-2">
                        Click image to change
                    </p>
                </div>

                {/* Name */}
                <div className="mb-6">
                    <label className="block mb-2 font-semibold">Name</label>
                    <input
                        type="text"
                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                {/* Email (readonly) */}
                <div className="mb-6">
                    <label className="block mb-2 font-semibold">Email</label>
                    <input
                        type="email"
                        disabled
                        className="w-full p-3 border rounded-lg bg-gray-100"
                        value={user.email}
                    />
                </div>

                <hr className="my-6" />

                <h3 className="text-xl font-bold mb-4">
                    Change Password
                </h3>

                <div className="mb-4">
                    <input
                        type="password"
                        placeholder="Current Password"
                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                    />
                </div>

                <div className="mb-6">
                    <input
                        type="password"
                        placeholder="New Password"
                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                    />
                </div>

                <button
                    onClick={updateHandler}
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
                >
                    {loading ? "Updating..." : "Save Changes"}
                </button>

            </div>
        </div>
    );
};

export default Profile;
