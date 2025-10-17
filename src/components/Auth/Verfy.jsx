import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

const VerifyForm = () => {
    const navigate = useNavigate();
    const [verifyCode, setverifyCode] = useState("");
    const [email, setEmail] = useState(""); 

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch("http://localhost:8000/api/v1/verify-user", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ verifyCode, email }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Verification failed");
            }
            const token = data.token;
            if (token) {
                localStorage.setItem("authToken", token); // 🔐 save token to localStorage
            }
             console.log(localStorage.getItem("authToken"));
            alert("✅ Verification successful");
            navigate("/");
        } catch (err) {
            alert("Error: " + err.message);
            console.error("Verification error:", err);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-blue-50 px-4">
            <motion.div
                className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <div className="text-center mb-6">
                    <motion.div
                        className="inline-block p-4 bg-blue-100 rounded-full mb-4"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.4 }}
                    >
                        <ShieldCheck className="text-pink-600" size={32} />
                    </motion.div>
                    <h2 className="text-2xl font-bold text-pink-700">Verify Account</h2>
                    <p className="text-pink-500 text-sm">Enter the OTP sent to your email</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="text-sm text-pink-700 font-medium mb-1 block">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="w-full px-4 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-300 text-pink-800"
                        />
                    </div>

                    <div>
                        <label className="text-sm text-pink-700 font-medium mb-1 block">OTP Code</label>
                        <input
                            type="text"
                            value={verifyCode}
                            onChange={(e) => setverifyCode(e.target.value)}
                            required
                            placeholder="Enter OTP"
                            className="w-full px-4 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-300 text-pink-800"
                        />
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        type="submit"
                        className="w-full mt-4 py-2 bg-pink-600 text-white font-semibold rounded-lg shadow hover:bg-pink-700 transition"
                    >
                        Verify
                    </motion.button>
                </form>
            </motion.div>
        </div>
    );
};

export default VerifyForm;
