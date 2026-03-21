"use client";

import { useState } from "react";

export default function ContactPage() {
    const [status, setStatus] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("Sending...");

        const formData = new FormData(e.currentTarget);
        // ⚠️ DO NOT FORGET TO PUT YOUR KEY BACK IN HERE:
        formData.append("access_key", "d62402d9-6d16-4462-94b5-941a50c92a5f");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData,
            });

            const data = await response.json();

            if (data.success) {
                setStatus("Message sent successfully. We will be in touch.");
                (e.target as HTMLFormElement).reset();
            } else {
                setStatus("Something went wrong. Please try again.");
            }
        } catch (error) {
            setStatus("Error sending message. Please check your connection.");
        }
    };

    return (
        <main className="max-w-2xl mx-auto p-8 py-16 flex-grow">
            <div className="text-center mb-12">
                {/* --- UPDATED HEADER --- */}
                <h1 className="text-4xl font-semibold text-black tracking-tight mb-4">Contact TagoreLive</h1>
                <p className="text-lg text-gray-500 font-medium">
                    Get in touch regarding Rabindrasangeet training, academic support, or general inquiries about the archive.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-10 rounded-2xl shadow-sm border border-gray-200 space-y-6">

                <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Name</label>
                    <input
                        type="text"
                        name="name"
                        required
                        className="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 outline-none focus:ring-1 focus:ring-black focus:border-black transition-all text-black font-medium"
                    />
                </div>

                <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
                    <input
                        type="email"
                        name="email"
                        required
                        className="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 outline-none focus:ring-1 focus:ring-black focus:border-black transition-all text-black font-medium"
                    />
                </div>

                <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Message</label>
                    <textarea
                        name="message"
                        required
                        className="w-full border border-gray-300 rounded-lg p-3 h-32 bg-gray-50 outline-none focus:ring-1 focus:ring-black focus:border-black transition-all text-black font-medium"
                    ></textarea>
                </div>

                <button
                    type="submit"
                    className="w-full bg-black text-white font-medium py-4 rounded-xl hover:bg-gray-800 transition-colors shadow-sm"
                >
                    Send Message
                </button>

                {status && (
                    <p className="text-center font-medium mt-4 text-black">{status}</p>
                )}

            </form>
        </main>
    );
}