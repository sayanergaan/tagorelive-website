"use client";

import { useState } from "react";
import LiteYouTubeEmbed from "react-lite-youtube-embed";
import "react-lite-youtube-embed/dist/LiteYouTubeEmbed.css";

export default function VideoGrid({ videos }: { videos: any[] }) {
    // 1. We added a new memory state for the Sort Order (defaults to "newest")
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedPorjay, setSelectedPorjay] = useState("All");
    const [selectedTaal, setSelectedTaal] = useState("All");
    const [sortOrder, setSortOrder] = useState("newest");

    const allPorjays = Array.from(new Set(videos.map((v) => v.porjay).filter(Boolean)));
    const allTaals = Array.from(new Set(videos.map((v) => v.taal).filter(Boolean)));

    // 2. First, we filter the videos exactly like before
    const filteredVideos = videos.filter((video) => {
        const matchesSearch =
            video.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            video.titleBangla?.includes(searchQuery);

        const matchesPorjay = selectedPorjay === "All" || video.porjay === selectedPorjay;
        const matchesTaal = selectedTaal === "All" || video.taal === selectedTaal;

        return matchesSearch && matchesPorjay && matchesTaal;
    });

    // 3. Then, we sort the surviving videos based on the dropdown selection
    const sortedVideos = [...filteredVideos].sort((a, b) => {
        if (sortOrder === "newest") {
            // Compares the hidden Sanity timestamps to put the newest at the top
            return new Date(b._createdAt).getTime() - new Date(a._createdAt).getTime();
        } else {
            // Alphabetizes the English titles (A to Z)
            return a.title?.localeCompare(b.title || "") || 0;
        }
    });

    const getYouTubeId = (url: string) => {
        if (!url) return null;
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        return match && match[2].length === 11 ? match[2] : null;
    };

    return (
        <div>
            {/* --- THE CONTROL PANEL --- */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 mb-10 flex flex-col md:flex-row gap-4 flex-wrap">

                {/* Search Bar */}
                <div className="flex-1 min-w-[200px]">
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Search Songs</label>
                    <input
                        type="text"
                        placeholder="Search by English or Bangla title..."
                        className="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 outline-none focus:ring-1 focus:ring-black focus:border-black transition-all text-black"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                {/* Sort Dropdown (NEW!) */}
                <div className="w-full md:w-40">
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Sort By</label>
                    <select
                        className="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 outline-none focus:ring-1 focus:ring-black focus:border-black cursor-pointer text-black"
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                    >
                        <option value="newest">Newest First</option>
                        <option value="alphabetical">A to Z</option>
                    </select>
                </div>

                {/* Porjay Dropdown */}
                <div className="w-full md:w-40">
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Porjay</label>
                    <select
                        className="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 outline-none focus:ring-1 focus:ring-black focus:border-black cursor-pointer text-black"
                        value={selectedPorjay}
                        onChange={(e) => setSelectedPorjay(e.target.value)}
                    >
                        <option value="All">All</option>
                        {allPorjays.map((porjay) => (
                            <option key={porjay as string} value={porjay as string}>{porjay as string}</option>
                        ))}
                    </select>
                </div>

                {/* Taal Dropdown */}
                <div className="w-full md:w-40">
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Taal</label>
                    <select
                        className="w-full border border-gray-300 rounded-lg p-3 bg-gray-50 outline-none focus:ring-1 focus:ring-black focus:border-black cursor-pointer text-black"
                        value={selectedTaal}
                        onChange={(e) => setSelectedTaal(e.target.value)}
                    >
                        <option value="All">All</option>
                        {allTaals.map((taal) => (
                            <option key={taal as string} value={taal as string}>{taal as string}</option>
                        ))}
                    </select>
                </div>

            </div>

            {/* --- THE VIDEO GRID --- */}
            {sortedVideos.length === 0 ? (
                <div className="text-center text-gray-500 py-16 text-lg font-medium">
                    No songs found matching your current filters.
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Notice we are mapping over sortedVideos now! */}
                    {sortedVideos.map((video: any) => {
                        const videoId = getYouTubeId(video.youtubeUrl);

                        return (
                            <div key={video._id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-200 overflow-hidden group flex flex-col">
                                {videoId ? (
                                    <LiteYouTubeEmbed id={videoId} title={video.title} />
                                ) : (
                                    <div className="bg-gray-100 h-48 flex items-center justify-center text-gray-400 font-medium">No Video Provided</div>
                                )}

                                <div className="p-7 flex-grow">
                                    <div className="mb-6">
                                        <h2 className="text-2xl font-semibold text-black tracking-tight">{video.title}</h2>
                                        <h3 className="text-lg font-medium text-gray-500 mt-1">{video.titleBangla}</h3>
                                    </div>

                                    <div className="space-y-3 mt-auto">
                                        <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                                            <span className="font-semibold text-gray-400 uppercase tracking-wider text-xs">Porjay</span>
                                            <span className="text-black font-medium text-right">{video.porjay} <span className="text-gray-500 font-normal">({video.porjayBangla})</span></span>
                                        </div>
                                        <div className="flex items-center justify-between pt-1">
                                            <span className="font-semibold text-gray-400 uppercase tracking-wider text-xs">Taal</span>
                                            <span className="text-black font-medium text-right">{video.taal} <span className="text-gray-500 font-normal">({video.taalBangla})</span></span>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}