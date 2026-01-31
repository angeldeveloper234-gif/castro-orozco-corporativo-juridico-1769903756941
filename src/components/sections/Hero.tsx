import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/ui/TextReveal";

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 bg-[#030303] text-white">
            {/* Background Concept: Dark gradient over abstract marble */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#1a1a1a] via-[#030303] to-[#030303] pointer-events-none" />
            <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1605631097451-b125d6ea60a6?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay pointer-events-none" />

            <div className="container px-4 md:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                <div className="lg:col-span-8 text-left">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mb-8"
                    >
                        <h1 className="font-display leading-tight">
                            <span className='block text-white/40 italic text-4xl md:text-6xl mb-2 md:mb-4'>Defendiendo</span> 
                            <span className='block text-white text-6xl md:text-8xl font-bold tracking-tighter'>TU LEGADO</span> 
                            <span className='block text-[#C6A87C] text-6xl md:text-8xl font-bold ml-12 md:ml-32'>FAMILIAR</span>
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="max-w-xl text-lg md:text-xl text-zinc-400 mb-12 leading-relaxed font-light border-l-2 border-[#C6A87C] pl-6"
                    >
                        Protegemos lo que más amas: Tu Familia y tu Patrimonio en Oaxaca. Especialistas en Divorcios y Sucesiones.
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-col sm:flex-row gap-4 items-start"
                    >
                        <Button 
                            size="lg" 
                            className="bg-[#C6A87C] text-black hover:bg-[#b0936a] border-none rounded-none px-8 py-6 text-lg tracking-wide"
                            onClick={() => window.open("https://wa.me/5219510000000", "_blank")}
                        >
                            Consulta vía WhatsApp
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </motion.div>
                </div>

                {/* Floating Card Concept */}
                <div className="lg:col-span-4 hidden lg:block relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="relative z-10"
                    >
                        <div className="aspect-[3/4] rounded-sm overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700">
                            <img 
                                src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1200&auto=format&fit=crop" 
                                alt="Legal Statue" 
                                className="object-cover w-full h-full"
                            />
                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
                                <div className="border-t border-[#C6A87C] pt-4">
                                    <p className="text-[#C6A87C] font-display italic text-xl">Est. 2024</p>
                                    <p className="text-white text-sm tracking-widest uppercase mt-1">5.0 Estrellas en Google</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                    {/* Decorative Elements */}
                    <div className="absolute -top-10 -right-10 w-40 h-40 border border-white/10 z-0" />
                    <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#C6A87C]/10 z-0" />
                </div>
            </div>
        </section>
    );
}