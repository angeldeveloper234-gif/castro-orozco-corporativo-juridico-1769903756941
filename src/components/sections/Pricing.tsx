import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
    {
        name: "Asesoría Inicial",
        price: "Gratis",
        description: "Para evaluar la viabilidad de su caso.",
        features: ["Diagnóstico de Caso", "Vía WhatsApp", "Confidencial", "Sin Compromiso"],
        highlight: false
    },
    {
        name: "Defensa Integral",
        price: "A Medida",
        description: "Representación legal completa.",
        features: ["Representación en Juzgado", "Trámites Notariales", "Soporte 24/7", "Estrategia Personalizada"],
        highlight: true
    }
];

export function Pricing() {
    return (
        <section id="pricing" className="py-32 bg-[#030303] text-white relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-full bg-[#C6A87C]/5 blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Planes de Representación</h2>
                    <p className="text-zinc-400 max-w-2xl mx-auto">Transparencia y certeza jurídica desde el primer día.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {plans.map((plan, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className={`relative p-10 flex flex-col border transition-all duration-500 ${
                                plan.highlight
                                    ? "bg-[#0a0a0a] border-[#C6A87C] gold-glow"
                                    : "bg-transparent border-white/10 hover:border-white/20"
                            }`}
                        >
                            {plan.highlight && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#C6A87C] text-black text-xs font-bold px-4 py-1 uppercase tracking-widest">
                                    Recomendado
                                </div>
                            )}

                            <h3 className="text-2xl font-display font-bold mb-2 text-white">{plan.name}</h3>
                            <div className="text-4xl font-light mb-4 text-[#C6A87C]">{plan.price}</div>
                            <p className="text-zinc-500 mb-8 text-sm">{plan.description}</p>

                            <ul className="space-y-4 mb-10 flex-1">
                                {plan.features.map((f, j) => (
                                    <li key={j} className="flex items-center gap-3 text-zinc-300">
                                        <Check className="w-4 h-4 text-[#C6A87C]" />
                                        <span className="font-light">{f}</span>
                                    </li>
                                ))}
                            </ul>

                            <Button
                                className={`w-full rounded-none py-6 ${
                                    plan.highlight 
                                        ? "bg-[#C6A87C] text-black hover:bg-[#b0936a]" 
                                        : "bg-transparent border border-white/20 hover:bg-white/5"
                                }`}
                            >
                                {plan.highlight ? "Solicitar Cotización" : "Contactar Ahora"}
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}