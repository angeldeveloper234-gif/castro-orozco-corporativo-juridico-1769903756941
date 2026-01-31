import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const schema = z.object({
    name: z.string().min(2, "El nombre es requerido"),
    email: z.string().email("Email inválido"),
    message: z.string().min(10, "El mensaje debe ser más detallado"),
});

type FormData = z.infer<typeof schema>;

export function Contact() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const onSubmit = async (data: FormData) => {
        console.log(data);
        await new Promise(resolve => setTimeout(resolve, 1000));
        alert("Mensaje enviado. Nos pondremos en contacto pronto.");
    };

    return (
        <section id="contact" className="py-24 bg-[#030303] text-white border-t border-white/5">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Map Side */}
                    <div className="h-[400px] lg:h-auto w-full bg-zinc-900 relative overflow-hidden grayscale invert contrast-125 brightness-75">
                         <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61093.64937748834!2d-96.75653644999999!3d17.06047615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85c7224027d1417b%3A0x660861f1f630052!2sOaxaca%2C%20Oax.!5e0!3m2!1sen!2smx!4v1700000000000!5m2!1sen!2smx" 
                            width="100%" 
                            height="100%" 
                            style={{ border: 0 }} 
                            allowFullScreen 
                            loading="lazy" 
                        />
                    </div>

                    {/* Form Side */}
                    <div className="flex flex-col justify-center">
                        <div className="mb-12">
                            <h2 className="text-4xl font-display font-bold mb-4">Contacto</h2>
                            <p className="text-zinc-400">Inicie su consulta legal hoy mismo.</p>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                            <div className="space-y-2">
                                <input
                                    {...register("name")}
                                    className={cn(
                                        "w-full bg-transparent border-b border-zinc-700 px-0 py-3 focus:outline-none focus:border-[#C6A87C] transition-colors placeholder:text-zinc-600",
                                        errors.name && "border-red-500"
                                    )}
                                    placeholder="Nombre Completo"
                                />
                                {errors.name && <span className="text-xs text-red-500">{errors.name.message}</span>}
                            </div>

                            <div className="space-y-2">
                                <input
                                    {...register("email")}
                                    className={cn(
                                        "w-full bg-transparent border-b border-zinc-700 px-0 py-3 focus:outline-none focus:border-[#C6A87C] transition-colors placeholder:text-zinc-600",
                                        errors.email && "border-red-500"
                                    )}
                                    placeholder="Correo Electrónico"
                                />
                                {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
                            </div>

                            <div className="space-y-2">
                                <textarea
                                    {...register("message")}
                                    rows={4}
                                    className={cn(
                                        "w-full bg-transparent border-b border-zinc-700 px-0 py-3 focus:outline-none focus:border-[#C6A87C] transition-colors resize-none placeholder:text-zinc-600",
                                        errors.message && "border-red-500"
                                    )}
                                    placeholder="Describa brevemente su caso..."
                                />
                                {errors.message && <span className="text-xs text-red-500">{errors.message.message}</span>}
                            </div>

                            <Button type="submit" className="w-full bg-white text-black hover:bg-zinc-200 rounded-none py-6 font-bold tracking-widest uppercase" disabled={isSubmitting}>
                                {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}