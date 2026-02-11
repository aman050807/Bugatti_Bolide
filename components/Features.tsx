export default function Features() {
    return (
        <section className="bg-bolide-black py-24 text-white">
            <div className="container mx-auto px-6">
                <h2 className="mb-12 font-orbitron text-4xl font-bold uppercase tracking-wider text-bolide-gold">
                    Radical Features
                </h2>
                <div className="grid gap-8 md:grid-cols-3">
                    {[
                        {
                            title: "Weight Reduction",
                            desc: "1,240 kg dry weight achieved through screw and fastener reduction and 3D printed titanium components.",
                        },
                        {
                            title: "Aerodynamics",
                            desc: "New air curtain system and front splitter generating 3,000 kg of downforce at top speed.",
                        },
                        {
                            title: "Safety",
                            desc: "FIA-compliant carbon fiber monocoque with integrated roll cage for maximum driver protection.",
                        },
                    ].map((feature, i) => (
                        <div key={i} className="border border-white/10 bg-white/5 p-8 transition-colors hover:border-bolide-gold/50">
                            <h3 className="mb-4 font-orbitron text-xl font-bold text-white">
                                {feature.title}
                            </h3>
                            <p className="font-rajdhani text-lg leading-relaxed text-gray-400">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
