'use client';

export default function Navbar() {
    return (
        <nav className="flex justify-between items-center px-6 py-4 bg-zinc-950">
            <h1 className="text-xl font-bold">Bytania Gaming</h1>

            <div className="space-x-4 hidden md:block">
                <a href="/" className="hover:text-red-400">Home</a>
                <a href="/blog" className="hover:text-red-400">Blog</a>
                <a href="/tools" className="hover:text-red-400">Tools</a>
                <a href="/about" className="hover:text-red-400">About</a>
            </div>

            <a
                href="https://youtube.com"
                className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
            >
                Subscribe
            </a>
        </nav>
    );
}
