export default function Loading() {
    return (
        <main className="min-h-screen p-8 max-w-5xl mx-auto">

            {/* Title Skeleton */}
            <div className="h-10 bg-gray-200 rounded-lg w-64 mx-auto mb-12 animate-pulse"></div>

            {/* Control Panel Skeleton */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 mb-10 h-24 animate-pulse"></div>

            {/* Video Grid Skeletons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-white rounded-2xl border border-gray-200 overflow-hidden flex flex-col">

                        {/* YouTube Thumbnail Skeleton */}
                        <div className="bg-gray-100 h-56 animate-pulse w-full"></div>

                        {/* Text Skeletons */}
                        <div className="p-7 space-y-4">
                            <div className="h-6 bg-gray-200 rounded-md w-3/4 animate-pulse"></div>
                            <div className="h-4 bg-gray-100 rounded-md w-1/2 animate-pulse mb-6"></div>

                            <div className="pt-4 border-t border-gray-100 space-y-3">
                                <div className="h-3 bg-gray-100 rounded-md w-full animate-pulse"></div>
                                <div className="h-3 bg-gray-100 rounded-md w-5/6 animate-pulse"></div>
                            </div>
                        </div>

                    </div>
                ))}
            </div>

        </main>
    );
}