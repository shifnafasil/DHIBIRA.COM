import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

const categories = [
  "Executive Gifts",
  "Luxury Corporate Hampers",
  "Eco-Premium Gifts",
  "Customized Merchandise",
  "Tech & Gadgets",
  "Signature Luxury Gifts",
  "Festive & Seasonal Gifts",
  "Awards & Trophies",
  "Office Essentials",
  "Employee Welcome Kits",
];

const products = [
  {
    name: "Signature Luxury Hamper",
    price: "From AED 450",
    image:
      "bg-[url('https://images.unsplash.com/photo-1618220179428-22790b461013')]",
  },
  {
    name: "Executive Leather Notebook",
    price: "From AED 120",
    image:
      "bg-[url('https://images.unsplash.com/photo-1587614382346-acd6c6d9b94c')]",
  },
  {
    name: "Eco-Premium Bamboo Gift Set",
    price: "From AED 180",
    image:
      "bg-[url('https://images.unsplash.com/photo-1622560480654-d96214fdc887')]",
  },
  {
    name: "Luxury Desk Organizer",
    price: "From AED 260",
    image:
      "bg-[url('https://images.unsplash.com/photo-1598300056393-4aac492f4344')]",
  },
  {
    name: "Branded Power Bank – Executive Series",
    price: "From AED 150",
    image:
      "bg-[url('https://images.unsplash.com/photo-1600087626014-e652e18bbff2')]",
  },
  {
    name: "Festive Premium Gift Box",
    price: "From AED 520",
    image:
      "bg-[url('https://images.unsplash.com/photo-1607344645866-009c320b63e0')]",
  },
];

export default function CorporateGiftWebsite() {
  return (
    <div className="min-h-screen bg-[#f4f5f0] text-[#1f2a1f]">
      {/* HEADER */}
      <header className="bg-white/80 backdrop-blur-md border-b border-[#e2e6d8] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
          <h1 className="text-3xl font-serif tracking-wide text-[#5a6b2e]">
            DHIBIRA
          </h1>

          <div className="flex gap-8 items-center">
            <nav className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-wide">
              <a href="#categories" className="hover:text-[#8b9b4a]">Categories</a>
              <a href="#shop" className="hover:text-[#8b9b4a]">Shop</a>
              <a href="#about" className="hover:text-[#8b9b4a]">About</a>
              <a href="#contact" className="hover:text-[#8b9b4a]">Contact</a>
            </nav>
            <ShoppingCart className="w-5 h-5 text-[#5a6b2e]" />
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative bg-[#3b4720] text-white py-32 px-6">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1520975916090-3105956dac38')] bg-cover bg-center opacity-20" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-6xl mx-auto text-center"
        >
          <h2 className="text-5xl md:text-6xl font-serif mb-6 tracking-wide">
            Refined Corporate Gifting
          </h2>

          <p className="text-lg md:text-xl mb-10 max-w-3xl mx-auto">
            DHIBIRA curates premium corporate gifts in Dubai for brands that value
            elegance, quality, and lasting impressions.
          </p>

          <Button className="bg-[#c7b26a] text-[#1f2a1f] rounded-full px-10 py-4 text-base hover:bg-[#b9a55f]">
            Explore Collections
          </Button>
        </motion.div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-serif mb-14 text-center">
          Our Gifting Collections
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-8">
          {categories.map((cat) => (
            <div
              key={cat}
              className="bg-white rounded-2xl p-8 text-center font-medium border border-[#ecefe3] shadow-sm hover:shadow-xl transition-all"
            >
              {cat}
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="shop" className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-serif mb-14 text-center">
            Signature Gifts
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
            {products.map((product) => (
              <Card
                key={product.name}
                className="rounded-3xl overflow-hidden border border-[#e6ead8] hover:shadow-2xl transition-all"
              >
                <div className={`h-64 bg-cover bg-center ${product.image}`} />

                <CardContent className="p-8">
                  <h3 className="text-xl font-serif mb-2">{product.name}</h3>

                  <p className="text-sm mb-6 text-[#5c6b4a]">
                    {product.price}
                  </p>

                  <Button className="w-full rounded-full bg-[#5a6b2e] hover:bg-[#495825]">
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-serif mb-8">About DHIBIRA</h2>

        <p className="text-lg text-[#4a5a3a]">
          DHIBIRA is a Dubai-based premium corporate gifting brand offering
          bespoke, luxury, and eco-conscious gifting solutions. We partner with
          organizations to elevate brand relationships through refined design
          and thoughtful presentation.
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#1f2714] text-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-serif mb-6">Corporate Enquiries</h2>

            <p className="mb-8 text-[#d6dcc3]">
              For bulk orders, branding, and custom gifting solutions, connect
              with our corporate team.
            </p>

            <p>Email: sales@dhibira.com</p>
            <p>Location: Dubai, UAE</p>
          </div>

          <div className="bg-white/10 rounded-3xl p-8" />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#141a0c] text-[#c9cfb5] text-center py-6 text-sm">
        © 2026 DHIBIRA. All rights reserved.
      </footer>
    </div>
  );
}
