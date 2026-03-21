import { client } from "./sanity/client";
import VideoGrid from "./VideoGrid";

export const revalidate = 0;

export default async function Home() {
    const videos = await client.fetch(`*[_type == "archiveVideo"]`);

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "TagoreLive",
        "url": "https://tagorelive.in",
        "description": "A curated digital archive of Rabindranath Tagore's songs, featuring live performances and Swaralipi.",
        "sameAs": [
            "https://www.youtube.com/@TagoreLive" // Add your actual YouTube channel URL here
        ]
    };

    return (
        <main className="min-h-screen p-8">
            {/* JSON-LD Structured Data for Google SEO */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-semibold text-black tracking-tight mb-3">
                        TagoreLive Rabindrasangeet Archive
                    </h1>
                    <p className="text-lg text-gray-500 font-medium">
                        Learn Rabindrasangeet with TagoreLive
                    </p>
                </div>
                <VideoGrid videos={videos} />
            </div>
        </main>
    );
}