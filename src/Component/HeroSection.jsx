import { motion } from "framer-motion";
import { Link } from "react-router";
import heroImg from "../assets/hairr-shad.png";

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-r from-yellow-50 to-amber-100 min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight">
            Welcome to <br />
            <span className="text-amber-600">Harir Shad</span>
          </h1>

          <p className="mt-6 text-lg text-gray-700">
            Taste the Authentic <br /> Home-Cooked Flavor
          </p>

          <div className="mt-8 flex gap-4">
            <Link to="/tuition">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-full bg-amber-600 text-white font-semibold shadow-lg hover:shadow-amber-400/50 transition"
              >
                Order Now
              </motion.button>
            </Link>

            <Link to="/menucard">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-full border border-amber-600 text-amber-600 font-semibold hover:bg-amber-600 hover:text-white transition"
              >
                View Menu
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <img
            src={heroImg}
            alt="Traditional Bangladeshi Dish"
            className="w-[320px] md:w-[450px] drop-shadow-2xl rounded-xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
