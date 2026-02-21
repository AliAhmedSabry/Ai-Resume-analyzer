import { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import FloatingLetters from "../components/FloatingLetters.tsx";


const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    const submitHandler = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setErrorMsg("");

        try {
            const { data } = await api.post("/auth/login", { email, password });

            // save user
            localStorage.setItem("userInfo", JSON.stringify(data));

            // notify navbar to update
            window.dispatchEvent(new Event("userChanged"));

            navigate("/Home");
        } catch (err: any) {
            setErrorMsg(err.response?.data?.message || "Login failed, try again!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-100 ">
            <FloatingLetters/>
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-3xl font-bold text-center text-blue-900 mb-6">
                    Welcome Back
                </h2>

                <form onSubmit={submitHandler} className="space-y-4">
                    {errorMsg && (
                        <div className="bg-red-100 text-red-700 px-3 py-2 rounded-md text-sm">
                            {errorMsg}
                        </div>
                    )}

                    <div className="relative">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="peer w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-500"
                        />
                        <label className="absolute left-4 top-2 text-gray-400 text-sm transition-all peer-focus:top-[-10px] peer-focus:text-blue-500 peer-focus:text-xs">
                            Email
                        </label>
                    </div>

                    <div className="relative">
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="peer w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-500"
                        />
                        <label className="absolute left-4 top-2 text-gray-400 text-sm transition-all peer-focus:top-[-10px] peer-focus:text-blue-500 peer-focus:text-xs">
                            Password
                        </label>
                    </div>

                    <button
                        type="submit"
                        className={`w-full py-3 rounded-lg text-white font-semibold bg-blue-600 hover:bg-blue-700 transition flex justify-center items-center gap-2`}
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p className="text-center text-gray-500 mt-4 text-sm">
                    Don't have an account?{" "}
                    <span
                        onClick={() => navigate("/register")}
                        className="text-blue-600 cursor-pointer hover:underline"
                    >
            Register
          </span>
                </p>
            </div>
        </div>
    );
};

export default Login;
