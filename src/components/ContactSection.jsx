import { motion } from "framer-motion";
import { fadeLeft, fadeRight } from "../animations/variants";

export default function ContactSection() {
  return (
    <section id="contact" className="py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        <motion.img
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          src="https://images.pexels.com/photos/20296050/pexels-photo-20296050.jpeg"
          className="rounded-full"
        />

        <motion.form
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-6"
        >
          <input
            placeholder="Name"
            className="w-full border-b p-3 outline-none"
          />
          <input
            placeholder="Email"
            className="w-full border-b p-3 outline-none"
          />
          <textarea
            placeholder="Message"
            rows="4"
            className="w-full border-b p-3 outline-none"
          />
          <button className="px-8 py-3 bg-primary text-white rounded">
            Submit
          </button>
        </motion.form>

      </div>
    </section>
  );
}
