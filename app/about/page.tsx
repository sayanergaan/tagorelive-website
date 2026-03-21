import Image from "next/image"; // Next.js's optimized image component

export default function AboutPage() {
    return (
        <main className="max-w-5xl mx-auto p-8 py-16 flex-grow">
            <h1 className="text-4xl font-semibold text-black tracking-tight mb-12 border-b border-gray-200 pb-4">
                About TagoreLive
            </h1>

            <div className="flex flex-col md:flex-row gap-12">

                {/* Sidebar: Photo & Name */}
                <div className="w-full md:w-1/3">

                    {/* We use Next.js's optimized image with rounded corners */}
                    <div className="w-full aspect-square rounded-2xl shadow-sm border border-gray-200 mb-6 overflow-hidden relative">
                        <Image
                            src="/sayan_portrait.jpg" // Place your photo in the 'public' folder
                            alt="Portrait of Sayan Bandyopadhyay singing"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>

                    <div className="space-y-1">
                        <h3 className="text-xl font-semibold text-black tracking-tight">Sayan Bandyopadhyay</h3>
                        <p className="text-gray-500 font-medium">Founder & Director</p>
                    </div>
                </div>

                {/* Main Content: The Story */}
                <div className="w-full md:w-2/3 space-y-10 text-lg text-gray-600 leading-relaxed font-medium">

                    <div>
                        <h2 className="text-2xl font-semibold text-black tracking-tight mb-3">Preserving Pure Rabindrasangeet</h2>
                        <p>
                            TagoreLive is a dedicated digital archive built to preserve the original, unadulterated form of Rabindrasangeet. Every recording in this collection is meticulously performed strictly according to the authentic Swaralipi (notation). The platform is designed to offer a dual experience: listeners can deeply immerse themselves in pristine audio recordings while simultaneously viewing the notation text to facilitate active learning.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-semibold text-black tracking-tight mb-3">Who Is This For?</h2>
                        <p>
                            This archive serves as a sanctuary for three distinct audiences: <strong>students</strong> who require an accurate audio reference to master the notations, <strong>teachers</strong> seeking a reliable academic standard for their curriculum, and <strong>connoisseurs</strong> who simply wish to enjoy Rabindrasangeet in its cleanest, most authentic state without modern embellishments.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-semibold text-black tracking-tight mb-3">The Voice Behind the Archive</h2>
                        <p>
                            The project is directed and performed by Sayan Bandyopadhyay. With over 34 years of rigorous musical training and more than 30 years of experience as a performing and recording artist, Sayan brings a lifetime of devotion to the works of Rabindranath Tagore. Furthermore, as an experienced audio engineer, Sayan ensures that every nuance of the performance is captured, mixed, and mastered to the highest sonic standards, bridging authentic tradition with modern acoustic clarity.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-semibold text-black tracking-tight mb-3">Academic Training & Support</h2>
                        <p>
                            Beyond the digital archive, TagoreLive operates as an active educational hub. We provide comprehensive Rabindrasangeet training through both online and offline classes tailored to individual student needs. Additionally, we offer specialized, supportive teaching specifically aligned with the rigorous academic curriculums of Visva Bharati and Rabindra Bharati universities, ensuring students are fully prepared for their formal examinations.
                        </p>
                    </div>

                </div>
            </div>
        </main>
    );
}