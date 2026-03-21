import Link from "next/link";

export default function StudioPage() {
    return (
        <main className="max-w-3xl mx-auto p-8 py-24 flex-grow flex flex-col items-center justify-center text-center">

            {/* A subtle, premium badge for 'Coming Soon' */}
            <div className="inline-block bg-gray-100 text-gray-500 text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-8">
                Coming Soon
            </div>

            <h1 className="text-4xl md:text-5xl font-semibold text-black tracking-tight mb-6">
                The Studio
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed font-medium mb-12 max-w-2xl">
                We are currently preparing to open our doors to artists who share our devotion to Rabindrasangeet. Soon, you will be able to record, mix, and officially release your own renditions with TagoreLive.
            </p>

            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-200 w-full mb-12">
                <h2 className="text-2xl font-semibold text-black tracking-tight mb-4">Professional Production</h2>
                <p className="text-gray-600 text-lg mb-0">
                    Backed by decades of professional audio engineering and recording experience, the TagoreLive studio will offer an uncompromising environment for capturing pristine, authentic vocal performances. Stay tuned for tracking availability and release opportunities.
                </p>
            </div>

            {/* A gentle nudge to reach out with questions */}
            <p className="text-gray-500 font-medium">
                Have a project in mind? <Link href="/contact" className="text-black hover:underline underline-offset-4">Get in touch with us.</Link>
            </p>

        </main>
    );
}