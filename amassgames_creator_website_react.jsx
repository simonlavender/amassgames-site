export default function AmassGamesWebsite() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-700/40 via-black to-cyan-500/20 blur-3xl"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-28 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="inline-block px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur mb-6 text-sm tracking-wide uppercase">
              Gaming Creator • Reviews • Entertainment
            </div>

            <h1 className="text-6xl md:text-7xl font-black leading-tight mb-6">
              AMASS<span className="text-cyan-400">GAMES</span>
            </h1>

            <p className="text-lg text-gray-300 max-w-xl leading-relaxed mb-8">
              Content creator focused on gaming reviews, gameplay, streaming highlights,
              community entertainment, and creator collaborations.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://www.youtube.com/@AmassGames"
                target="_blank"
                className="px-7 py-4 rounded-2xl bg-cyan-400 text-black font-bold hover:scale-105 transition"
              >
                Watch Videos
              </a>

              <a
                href="#contact"
                className="px-7 py-4 rounded-2xl border border-white/20 bg-white/5 hover:bg-white/10 transition"
              >
                Collaborate
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 bg-cyan-400/20 blur-3xl rounded-full"></div>

            <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-5 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1542751110-97427bbecf20?q=80&w=1400&auto=format&fit=crop"
                alt="Gaming setup"
                className="rounded-2xl object-cover h-[500px] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            ["Gaming Content", "100+"],
            ["Creator Energy", "24/7"],
            ["Community", "Global"],
            ["Entertainment", "Unlimited"],
          ].map(([title, value]) => (
            <div
              key={title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center"
            >
              <div className="text-3xl font-black text-cyan-400 mb-2">{value}</div>
              <div className="text-gray-300">{title}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Content */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-4xl font-black mb-2">Featured Content</h2>
            <p className="text-gray-400">High-energy gaming videos and creator content.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Game Reviews",
              desc: "Deep dives into the latest games and updates.",
              img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop",
            },
            {
              title: "Gameplay Highlights",
              desc: "Epic moments, funny clips, and insane plays.",
              img: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?q=80&w=1200&auto=format&fit=crop",
            },
            {
              title: "Community Streams",
              desc: "Live interaction and gaming with the audience.",
              img: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?q=80&w=1200&auto=format&fit=crop",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
            >
              <div className="overflow-hidden">
                <img
                  src={card.img}
                  alt={card.title}
                  className="h-64 w-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">{card.title}</h3>
                <p className="text-gray-400 leading-relaxed">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="rounded-[40px] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-10 md:p-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-black mb-6">About AmassGames</h2>

              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                AmassGames creates engaging gaming content built around entertainment,
                reviews, creator personality, and community interaction.
              </p>

              <p className="text-gray-400 leading-relaxed">
                From gameplay breakdowns to livestream energy and creator collaborations,
                the mission is simple: build a gaming community people genuinely enjoy being part of.
              </p>
            </div>

            <div className="rounded-3xl overflow-hidden border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1511882150382-421056c89033?q=80&w=1400&auto=format&fit=crop"
                alt="Gaming creator"
                className="w-full h-[450px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sponsors */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black mb-3">Open For Partnerships</h2>
          <p className="text-gray-400">
            Collaborations, sponsorships, creator campaigns, and gaming partnerships.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Brand Sponsorships",
            "Game Promotions",
            "Creator Collaborations",
          ].map((item) => (
            <div
              key={item}
              className="rounded-3xl border border-cyan-400/20 bg-cyan-400/5 p-8 text-center hover:scale-105 transition"
            >
              <div className="text-2xl font-bold">{item}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-4xl mx-auto px-6 py-24">
        <div className="rounded-[40px] border border-white/10 bg-white/5 p-12 text-center">
          <h2 className="text-5xl font-black mb-6">Let’s Build Something Massive</h2>

          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Interested in working with AmassGames? Reach out for creator partnerships,
            gaming campaigns, and collaborations.
          </p>

          <div className="flex justify-center flex-wrap gap-4">
            <a
              href="mailto:contact@amassgames.com"
              className="px-8 py-4 rounded-2xl bg-cyan-400 text-black font-bold hover:scale-105 transition"
            >
              Contact Now
            </a>

            <a
              href="https://www.youtube.com/@AmassGames"
              target="_blank"
              className="px-8 py-4 rounded-2xl border border-white/20 bg-white/5 hover:bg-white/10 transition"
            >
              YouTube Channel
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 px-6 text-center text-gray-500">
        © 2026 AmassGames. Built for creators, gamers, and the community.
      </footer>
    </div>
  );
}
