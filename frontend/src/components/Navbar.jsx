import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: -8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function Navbar() {
  return (
    <motion.nav
      className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div className="text-2xl font-bold" variants={item} initial="hidden" animate="show">
        Gloden Stiches
      </motion.div>

      <motion.div className="hidden md:flex gap-6 items-center" variants={container} initial="hidden" animate="show">
        <motion.div variants={item}><Link to="/">Home</Link></motion.div>
        <motion.div variants={item}><Link to="/about">About</Link></motion.div>
        <motion.div variants={item}><Link to="/services">Services</Link></motion.div>
        <motion.div variants={item}><Link to="/contact">Contact</Link></motion.div>
      </motion.div>

      {/* Mobile button (simple) */}
      <div className="md:hidden text-2xl">☰</div>
    </motion.nav>
  );
}
