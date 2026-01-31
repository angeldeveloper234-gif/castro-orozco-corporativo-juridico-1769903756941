import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function Testimonials() {
    return (
        <section id="testimonials" className="bg-[#030303] text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 min-h-[80vh]">
                {/* Image Side - Vogue Style */}
                <div className="relative h-[50vh] md:h-auto overflow-hidden">
                    <motion.div 
                        initial={{ scale: 1.1 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 1.5 }}
                        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center grayscale contrast-125"
                    />
                    <div className="absolute inset-0 bg-[#C6A87C]/20 mix-blend-multiply" />
                </div>

                {/* Content Side */}
                <div className="flex flex-col justify-center p-12 md:p-24 bg-[#080808]">
                    <Quote className="w-12 h-12 text-[#C6A87C] mb-8 opacity-50" />
                    
                    <motion.blockquote 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-2xl md:text-4xl font-display leading-tight mb-12"
                    >
                        "Gracias al Licenciado Castro, pude recuperar la tranquilidad de mi familia. Su manejo del juicio sucesorio fue impecable y transparente."
                    </motion.blockquote>

                    <div>
                        <div className="text-[#C6A87C] font-bold tracking-widest uppercase mb-1">María González</div>
                        <div className="text-zinc-500 font-serif italic">Oaxaca de Juárez</div>
                    </div>

                    <div className="mt-16 flex gap-4">
                        <div className="h-[1px] w-12 bg-[#C6A87C]" />
                        <div className="h-[1px] w-12 bg-zinc-800" />
                        <div className="h-[1px] w-12 bg-zinc-800" />
                    </div>
                </div>
            </div>
        </section>
    );
}