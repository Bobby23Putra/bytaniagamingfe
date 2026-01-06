'use client';

export default function Hero() {
    return (
        <section className="text-center py-24 px-4">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Bytania Gaming
            </h2>
            <p className="text-zinc-400 mb-8">
                Explore Games, RNG, & Gacha Fun
            </p>

            <div className="flex justify-center gap-4">
                <a
                    href="https://youtube.com"
                    className="bg-red-600 px-6 py-3 rounded"
                >
                    YouTube
                </a>
                <a
                    href="#"
                    className="bg-zinc-700 px-6 py-3 rounded"
                >
                    Discord
                </a>
            </div>
        </section>
    );
}
