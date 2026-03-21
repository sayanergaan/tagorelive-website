import Link from 'next/link'; // Make sure this is at the top of your Footer file
export default function Footer() {
    return (
        <footer className="border-t border-gray-200 bg-[#f5f5f7] mt-auto">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row justify-between items-center gap-4">

                <div className="text-gray-400 text-xs font-semibold tracking-wider uppercase">
                    © {new Date().getFullYear()} TagoreLive. All rights reserved.
                </div>
                <Link href="/privacy" className="text-sm hover:underline">
                    Privacy Policy
                </Link>

                {/* Replace the # with your actual links later! */}
                <div className="flex space-x-6 text-sm font-medium text-gray-500">
                    <a href="https://www.youtube.com/@tagorelive" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">YouTube</a>
                    <a href="https://www.instagram.com/sayanbsings" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">Instagram</a>
                    <a href="https://www.facebook.com/sayanbsings" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">Facebook</a>
                </div>

            </div>
        </footer>
    );
}