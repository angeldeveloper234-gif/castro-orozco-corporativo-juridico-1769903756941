import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const practiceAreas = [
    "Divorcios Incausados",
    "Juicios Sucesorios",
    "Pensión Alimenticia",
    "Patria Potestad",
    "Rectificación de Actas",
    "Violencia Familiar",
    "Adopciones",
    "Testamentos"
];

export function Features() {
    return (
        <section id="features" className="py-32 bg-[#050505] text-white relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 text-[#C6A87C]">
                            Nuestra Práctica
                        </h2>
                        <p className="text-zinc-400 text-lg leading-relaxed max-w-md">
                            Enfoque estratégico y humano para resolver conflictos familiares complejos en el estado de Oaxaca.
                        </p>
                    </motion.div>

                    <div className="relative">
                        {/* Spreadsheet / List Concept */}
                        <div className="border-t border-white/10">
                            {practiceAreas.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="group flex items-center justify-between py-6 border-b border-white/10 hover:bg-white/5 transition-colors px-4 cursor-default"
                                >
                                    <span className="text-xl font-light tracking-wide group-hover:text-[#C6A87C] transition-colors">
                                        {item}
                                    </span>
                                    <CheckCircle2 className="w-5 h-5 text-[#C6A87C] opacity-0 group-hover:opacity-100 transition-opacity" />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}