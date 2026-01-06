'use client';

export default function VideoSection() {
    return (
        <section className="px-6 py-12">
            <h3 className="text-2xl font-semibold mb-6">Latest Video</h3>

            <div className="bg-zinc-800 rounded-xl p-6 text-center">
                <p className="text-zinc-400 mb-4">YouTube Embed Here</p>

                {/* Replace src with your video */}
                <iframe
                    className="w-full aspect-video rounded"
                    src="https://www.youtube.com/embed/0Izwd4MLps8"
                    allowFullScreen
                />
            </div>
        </section>
    );
}
