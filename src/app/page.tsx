import Header from "@/components/common/Header/Header";
import Hero from "@/components/sections/Hero/Hero";
import Portfolio from "@/components/sections/Product/Product";
import About from "@/components/sections/About/About";
import Pricing from "@/components/sections/Pricing/Pricing";
import FAQ from "@/components/sections/FAQ/FAQ";
import Footer from "@/components/common/Footer/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero
          title="Transform your way of listening to the world"
          subtitle="Cutting-edge technology with ergonomic design for an unmatched audio experience"
          primaryCTA="Buy now"
          secondaryCTA="See features"
        />
        <Portfolio
          title="The best headphones that you will find"
        />
        <About
          title="The team behind the audio revolution"
          team={[
            {
              name: "Dr. Elena Torres",
              role: "Acoustics Director",
              bio: "PhD in Sound Engineering with 12 years of experience in premium audio development.",
              imageKey: "ceo-1"
            },
            {
              name: "Marco Silva", 
              role: "Lead Hardware Engineer",
              bio: "Specialist in miniaturized and efficient electronic component design.",
              imageKey: "ceo-2"
            },
          ]}
        />
        <Pricing
          title="Start your best audio experience"
          plans={[
            {
              name: "Wave Pro",
              basePrice: "$299 USD",
              description: "Premium headphones with active noise cancellation",
              features: [
                "Adaptive active noise cancellation",
                "30 hours battery with fast charging",
                "Hi-Res certified sound",
                "Multipoint Bluetooth 5.3 connection",
                "Integrated voice assistant",
              ],
              note: "2-year warranty and premium support included.",
            },
          ]}
        />
        <FAQ
          faqs={[
            {
              q: "How long does the Wave Pro battery last?",
              a: "Up to 30 hours with active cancellation enabled, and just 15 minutes of charging gives you 3 hours of use.",
            },
            {
              q: "Are they water resistant?",
              a: "Yes, all our models have IPX7 certification, resistant to splashes and sweat.",
            },
            {
              q: "Do you offer warranty?",
              a: "Yes, 2-year warranty against manufacturing defects and priority technical support.",
            },
            {
              q: "Can I connect them to multiple devices?",
              a: "Yes, multipoint technology allows connecting up to 3 devices simultaneously.",
            },
          ]}
        />
      </main>
      <Footer />
    </div>
  );
}