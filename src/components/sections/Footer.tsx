import { Facebook, Instagram, Linkedin } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-[#030303] text-white pt-24 pb-12 border-t border-white/5">
            <div className="container mx-auto px-4 md:px-6 text-center">
                <h2 className="text-[12vw] leading-none font-display font-bold text-[#1a1a1a] select-none">
                    CASTRO OROZCO
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 border-t border-white/10 pt-12 text-sm text-zinc-500">
                    <div className="text-center md:text-left">
                        <p>© {new Date().getFullYear()} Castro Orozco Abogados.</p>
                        <p>Todos los derechos reservados.</p>
                    </div>
                    
                    <div className="flex justify-center gap-6">
                        <a href="#" className="hover:text-[#C6A87C] transition-colors"><Facebook className="w-5 h-5" /></a>
                        <a href="#" className="hover:text-[#C6A87C] transition-colors"><Instagram className="w-5 h-5" /></a>
                        <a href="#" className="hover:text-[#C6A87C] transition-colors"><Linkedin className="w-5 h-5" /></a>
                    </div>

                    <div className="text-center md:text-right">
                        <p>Oaxaca de Juárez, México</p>
                        <a href="mailto:contacto@castroorozco.com" className="hover:text-white">contacto@castroorozco.com</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}