import { motion } from "framer-motion";
import aboutImg from "../assets/hairr-shad.png";
import ownerImg from "../assets/ownerofharirshad.jpg";

const About = () => {
  return (
    <section className="bg-amber-50 py-20">
      <title>Harir Shad | About</title>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Column: Text + Owner */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-8"
        >
          {/* Section Title */}
          <h2 className="text-4xl font-bold text-amber-700">
            About <span className="text-amber-900">Harir Shad</span>
          </h2>

          {/* Brand Story */}
          <p className="text-gray-700 text-lg leading-relaxed">
            At <span className="font-semibold">Harir Shad</span>, we bring
            authentic Bangladeshi flavors to your table. From creamy doi to
            indulgent sweets like rasmalai and misty, every dish is made fresh
            with love, care, and the highest quality ingredients.
          </p>

          {/* Owner Profile */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <img
              src={ownerImg}
              alt="Owner"
              className="w-28 h-28 rounded-full object-cover shadow-xl border-4 border-amber-700"
            />
            <div>
              <h3 className="text-2xl font-semibold text-amber-900">
                Shamir Hosen Shoykot
              </h3>
              <p className="text-gray-700 leading-relaxed text-sm">
                Shamir is the heart and soul behind Harir Shad. He ensures every
                dish carries the warmth of homemade meals, from traditional doi
                to delicious sweets.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <img
            src={aboutImg}
            alt="Traditional Bangladeshi Food"
            className="w-full md:w-[400px] rounded-xl shadow-xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
