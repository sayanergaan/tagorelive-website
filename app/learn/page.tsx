import Link from "next/link"; // We import Link to make the button lightning fast

export default function LearnPage() {
    return (
        <main className="max-w-5xl mx-auto p-8 py-16 flex-grow">
            <h1 className="text-4xl font-semibold text-black tracking-tight mb-12 border-b border-gray-200 pb-4">
                Learn Rabindrasangeet
            </h1>

            <div className="flex flex-col md:flex-row gap-12">

                {/* Main Content: Philosophy & Methodology */}
                <div className="w-full md:w-2/3 space-y-10 text-lg text-gray-600 leading-relaxed font-medium">

                    <div>
                        <h2 className="text-2xl font-semibold text-black tracking-tight mb-3">A Tradition Preserved</h2>
                        <p>
                            At TagoreLive, Rabindrasangeet is taught with meticulous care and a deep reverence for the original vision of the creator. Our ultimate goal is to preserve this rich musical tradition, ensuring that the pure, unadulterated form of this art persists for generations to come. We do not simply teach songs; we pass down a heritage.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-semibold text-black tracking-tight mb-3">Comprehensive Vocal Training</h2>
                        <p>
                            Mastering the notation is only the beginning. Our training is heavily complemented by foundational aspects of vocal mechanics and dedicated practice techniques. By building a strong vocal foundation, students are empowered to render these deeply emotional songs with greater control, clarity, and expression, guided by over three decades of performing experience.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-semibold text-black tracking-tight mb-3">Academic & Personalized Paths</h2>
                        <p>
                            We offer both online and offline classes tailored to individual student needs. Furthermore, we provide robust, supportive teaching specifically aligned with the rigorous academic curriculums of Visva Bharati and Rabindra Bharati universities, ensuring students are fully prepared for their formal examinations and certifications.
                        </p>
                    </div>

                    {/* --- NEW CALL TO ACTION SECTION --- */}
                    <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 mt-12">
                        <h2 className="text-2xl font-semibold text-black tracking-tight mb-3">Begin Your Journey</h2>
                        <p className="mb-8 text-gray-600">
                            Whether you are a beginner looking to build a strong foundation or an advanced student preparing for academic examinations, we are here to guide you.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-block bg-black text-white font-medium py-3 px-8 rounded-xl hover:bg-gray-800 transition-colors shadow-sm"
                        >
                            Inquire About Classes
                        </Link>
                    </div>

                </div>

                {/* Sidebar: Resources & Materials */}
                <div className="w-full md:w-1/3">

                    {/* This card "sticks" to the screen as the user scrolls down */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 sticky top-24">
                        <h3 className="text-xl font-semibold text-black tracking-tight mb-4">Student Resources</h3>
                        <p className="text-sm text-gray-500 mb-8 font-normal leading-relaxed">
                            Every student receives a comprehensive suite of learning materials to ensure effective practice outside of class.
                        </p>

                        <ul className="space-y-5 text-gray-600 font-medium">
                            <li className="flex flex-col border-b border-gray-100 pb-4">
                                <span className="text-black font-semibold">Authentic Swaralipi</span>
                                <span className="text-sm text-gray-500 mt-1 font-normal">Pristine notation for accurate reference.</span>
                            </li>
                            <li className="flex flex-col border-b border-gray-100 pb-4">
                                <span className="text-black font-semibold">Scansion & Pronunciation</span>
                                <span className="text-sm text-gray-500 mt-1 font-normal">Detailed breakdowns for lyrical perfection.</span>
                            </li>
                            <li className="flex flex-col border-b border-gray-100 pb-4">
                                <span className="text-black font-semibold">Stylistic Guides</span>
                                <span className="text-sm text-gray-500 mt-1 font-normal">Nuanced instructions to preserve the flavor of each porjay.</span>
                            </li>
                            <li className="flex flex-col">
                                <span className="text-black font-semibold">Custom Backing Tracks</span>
                                <span className="text-sm text-gray-500 mt-1 font-normal">High-quality instrumental tracks provided once a song is mastered for performance practice.</span>
                            </li>
                        </ul>
                    </div>

                </div>

            </div>
        </main>
    );
}