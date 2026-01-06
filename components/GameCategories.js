'use client';

const games = [
    "Gacha 🎰",
    "RPG ⚔️",
    "MMORPG 🌍",
    "Indie 🎮",
];

export default function GameCategories() {
    return (
        <section className="px-6 py-12">
            <h3 className="text-2xl font-semibold mb-6">
                Popular Categories
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {games.map((game) => (
                    <div
                        key={game}
                        className="bg-zinc-800 p-6 rounded-xl text-center hover:bg-zinc-700 cursor-pointer"
                    >
                        {game}
                    </div>
                ))}
            </div>
        </section>
    );
}
