import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.45 } }, // adjust stagger for speed
};
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Home() {
  return (
    <motion.div
      className="bg-white"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {/* Section 1 - Hero-like summary (but not the intro hero) */}
      <motion.section className="min-h-[60vh] flex items-center justify-center px-6 bg-gray-100" variants={item}>
        <div className="max-w-3xl text-center">
          <h2 className="text-4xl font-bold mb-4">We craft beautiful aari & embroidery</h2>
          <p className="text-gray-700">Professional handcrafted aari work for bridal, casual and festive wear.</p>
        </div>
      </motion.section>

      {/* Section 2 - Services */}
      <motion.section className="p-10" variants={item}>
        <h3 className="text-3xl font-semibold mb-6">Services</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white shadow rounded-lg">Bridal Aari Work</div>
          <div className="p-6 bg-white shadow rounded-lg">Casual Aari Work</div>
          <div className="p-6 bg-white shadow rounded-lg">Custom Orders</div>
        </div>
      </motion.section>

      {/* Section 3 - Contact CTA */}
      <motion.section className="p-10 bg-gray-50" variants={item}>
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-2xl font-semibold mb-4">Interested in a custom piece?</h3>
          <p className="text-gray-600 mb-6">Contact us for pricing and delivery timelines.</p>
          <a href="/contact" className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg">Get in Touch</a>
        </div>
      </motion.section>
    </motion.div>
  );
}
