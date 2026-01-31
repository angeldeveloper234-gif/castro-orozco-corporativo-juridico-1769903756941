import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

import {
    WhatsAppFloat,
    StickyCallBar,
    SocialProofToast,
    CustomCursor,
    AccessibilityMenu,
    ThemeToggle
} from "@/components/features";

function App() {
    return (
        <main className="bg-[#030303] text-white relative noise-bg">
            <Navbar />
            <Hero />
            <Features />
            <Testimonials />
            <Pricing />
            <Contact />
            <Footer />

            {/* Floating Widgets */}
            <WhatsAppFloat />
            <StickyCallBar />
            <SocialProofToast />
            <CustomCursor />
            <AccessibilityMenu />
            {/* ThemeToggle is embedded in Navbar usually, but can be floating if needed. Keeping it in Navbar for clean look. */}
        </main>
    );
}

export default App;