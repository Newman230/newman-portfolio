import { motion } from "framer-motion";

const roles = ["Tech Lead", "Full Stack Developer", "Senior Kony Developer"];

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center px-6">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-bold mb-4"
      >
        Newman Fernando
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-xl text-gray-600"
      >
        {roles.map((role, index) => (
          <motion.span
            key={index}
            className="block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 2 }}
          >
            {role}
          </motion.span>
        ))}
      </motion.div>
    </section>
  );
}
