import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeLeft, fadeUp, scaleIn } from "../animations/variants";

export default function ScheduleSection() {
  const [open, setOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState("");

  const openPopup = (className) => {
    setSelectedClass(className);
    setOpen(true);
  };

  const closePopup = () => {
    setOpen(false);
    setSelectedClass("");
  };

  return (
    <section id="schedule" className="py-40 bg-soft relative">
      <div className="max-w-7xl mx-auto px-6">

        {/* TITLE */}
        <motion.h2
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-3xl font-bold mb-10"
        >
          Schedule – How to Register
        </motion.h2>

        {/* TABLE */}
        <motion.div
          variants={fadeUp}
          custom={0.3}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="overflow-x-auto"
        >
          <table className="w-full border-collapse text-sm bg-white">
            <thead>
              <tr className="bg-primary text-white">
                <th className="p-4 text-left">Time</th>
                <th className="p-4 text-left">Class</th>
                <th className="p-4 text-center">Duration</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody>
              {[
                ["10:00 – 10:50", "Alignment & Stretch", "50min"],
                ["11:00 – 12:00", "Flow Yoga", "60min"],
                ["18:00 – 19:10", "Stress Relief Yoga", "70min"],
              ].map((row, i) => (
                <tr key={i} className="border-b">
                  <td className="p-4">{row[0]}</td>
                  <td className="p-4 text-primary">{row[1]}</td>
                  <td className="p-4 text-center">{row[2]}</td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => openPopup(row[1])}
                      className="px-4 py-2 border rounded hover:bg-gray-100"
                    >
                      Book now
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

      </div>

      {/* BOOK NOW POPUP */}
      <AnimatePresence>
        {open && (
          <>
            {/* BACKDROP */}
            <motion.div
              className="fixed inset-0 bg-black/40 z-50"
              onClick={closePopup}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* POPUP */}
            <motion.div
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                         bg-white rounded-r20 p-8 w-[90%] max-w-sm"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">
                  Book: {selectedClass}
                </h3>
                <button onClick={closePopup}>✕</button>
              </div>

              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border-b p-2 outline-none"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full border-b p-2 outline-none"
                />
                <button
                  type="button"
                  onClick={closePopup}
                  className="w-full bg-primary text-white py-2 rounded"
                >
                  Confirm Booking
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
