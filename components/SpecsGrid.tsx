import { carData } from "@/data/carData";

export default function SpecsGrid() {
    return (
        <section className="bg-bolide-black py-24 text-white">
            <div className="container mx-auto px-6">
                <h2 className="mb-12 font-orbitron text-4xl font-bold uppercase tracking-wider text-bolide-gold">
                    Technical Specifications
                </h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="border-l-2 border-bolide-gold pl-6">
                        <p className="text-gray-400 font-rajdhani uppercase text-sm tracking-wider">0-100 KM/H</p>
                        <p className="text-4xl font-orbitron font-bold">2.17s</p>
                    </div>
                    <div className="border-l-2 border-bolide-gold pl-6">
                        <p className="text-gray-400 font-rajdhani uppercase text-sm tracking-wider">Top Speed</p>
                        <p className="text-4xl font-orbitron font-bold">&gt;500 KM/H</p>
                    </div>
                    <div className="border-l-2 border-bolide-gold pl-6">
                        <p className="text-gray-400 font-rajdhani uppercase text-sm tracking-wider">Power</p>
                        <p className="text-4xl font-orbitron font-bold">{carData.power}</p>
                    </div>
                    <div className="border-l-2 border-bolide-gold pl-6">
                        <p className="text-gray-400 font-rajdhani uppercase text-sm tracking-wider">Engine</p>
                        <p className="text-4xl font-orbitron font-bold">W16 8.0L</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
