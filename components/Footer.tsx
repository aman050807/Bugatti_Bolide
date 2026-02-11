export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-bolide-black py-12 text-center">
            <h2 className="mb-4 font-orbitron text-2xl font-bold tracking-widest text-white">
                BUGATTI <span className="text-bolide-gold">BOLIDE</span>
            </h2>
            <p className="font-rajdhani text-gray-500">
                &copy; {new Date().getFullYear()} Bugatti Automobiles S.A.S. All rights reserved.
            </p>
        </footer>
    );
}
