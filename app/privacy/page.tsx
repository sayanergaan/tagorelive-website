import React from 'react';

export const metadata = {
    title: 'Privacy Policy | TagoreLive',
    description: 'Privacy Policy for TagoreLive',
};

export default function PrivacyPolicy() {
    return (
        <main className="container mx-auto px-4 py-12 max-w-4xl">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">Privacy Policy</h1>

            <div className="prose prose-blue max-w-none text-gray-600 space-y-6">
                <p>Last updated: March 2026</p>

                <p>
                    Welcome to TagoreLive ("we," "our," or "us"). We respect your privacy and are committed to protecting your personal data. This Privacy Policy will inform you as to how we look after your personal data when you visit our website (tagorelive.in) and tell you about your privacy rights.
                </p>

                <h2 className="text-xl font-semibold text-gray-800 mt-6">1. The Data We Collect</h2>
                <p>
                    We may collect, use, store and transfer different kinds of data about you, including:
                </p>
                <ul className="list-disc pl-6">
                    <li><strong>Usage Data:</strong> Information about how you use our website, pages viewed, and links clicked.</li>
                    <li><strong>Technical Data:</strong> Internet protocol (IP) address, browser type and version, time zone setting, operating system, and platform.</li>
                </ul>

                <h2 className="text-xl font-semibold text-gray-800 mt-6">2. Cookies and Tracking Technologies</h2>
                <p>
                    Our website uses cookies and similar tracking technologies to track activity on our service and hold certain information. We use:
                </p>
                <ul className="list-disc pl-6">
                    <li><strong>Google Analytics:</strong> To analyze the use of our website. Google Analytics gathers information about website use by means of cookies. The information gathered is used to create reports about the use of our website. Google's privacy policy is available at: https://policies.google.com/privacy.</li>
                </ul>

                <h2 className="text-xl font-semibold text-gray-800 mt-6">3. Google AdSense and DoubleClick Cookie</h2>
                <p>
                    We use Google AdSense Advertising on our website. Google, as a third-party vendor, uses cookies to serve ads on our site. Google's use of the DoubleClick cookie enables it and its partners to serve ads to our users based on their visit to our site or other sites on the Internet.
                </p>
                <p>
                    You may opt out of the use of the DoubleClick Cookie for interest-based advertising by visiting the Google Ads Settings web page: http://www.google.com/ads/preferences/
                </p>

                <h2 className="text-xl font-semibold text-gray-800 mt-6">4. Third-Party Links</h2>
                <p>
                    This website may include links to third-party websites, plug-ins, and applications (such as YouTube videos). Clicking on those links or enabling those connections may allow third parties to collect or share data about you. We do not control these third-party websites and are not responsible for their privacy statements.
                </p>

                <h2 className="text-xl font-semibold text-gray-800 mt-6">5. Contact Us</h2>
                <p>
                    If you have any questions about this Privacy Policy, please contact us at: <br/>
                    <strong>Email:</strong> [admin@tagorelive.in]
                </p>
            </div>
        </main>
    );
}