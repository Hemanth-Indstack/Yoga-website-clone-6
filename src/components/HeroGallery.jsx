import { motion } from "framer-motion";
import { fadeUp, scaleIn } from "../animations/variants";

export default function HeroGallery() {
  return (
    <section className="relative py-40 overflow-hidden bg-white">
      <div className="relative max-w-7xl mx-auto min-h-[720px]">

        {/* Blob 1 */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="absolute left-10 top-24 w-72 h-72 bg-secondary rounded-full"
        />

        {/* Blob 2 */}
        <motion.div
          variants={scaleIn}
          custom={0.2}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="absolute left-64 top-48 w-80 h-80 bg-soft rounded-[60%]"
        />

        {/* Image */}
        <motion.div
          variants={fadeUp}
          custom={0.4}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="absolute left-32 top-16 w-[620px] h-[520px] rounded-r50 overflow-hidden"
        >
          <img
            src="https://images.pexels.com/photos/6298353/pexels-photo-6298353.jpeg"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Content */}
        <motion.div
          variants={fadeUp}
          custom={0.6}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="absolute right-12 top-52 bg-white rounded-r29 p-10 max-w-md"
        >
          <h1 className="text-3xl font-bold text-center mb-4">
            Work your body and your mind
          </h1>
          <p className="text-gray-600 text-center mb-6">
            Balance strength, flexibility, and mindfulness through guided yoga.
          </p>
          <div className="text-center">
            <button className="px-8 py-3 bg-primary text-white rounded-full">
              Choose a membership
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
