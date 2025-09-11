import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-16 px-6 max-w-4xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-semibold mb-6"
      >
        About Me
      </motion.h2>
      <p className="text-gray-700 leading-relaxed">
        PMP® certified Tech Lead & Full Stack Developer with 7+ years of experience
        delivering secure and scalable apps across banking, healthcare, HRM, and
        commercial domains. Skilled in VoltMX (Kony), Temenos Infinity, React,
        Node.js, and cloud-native CI/CD pipelines. Passionate about combining
        technology with project leadership to deliver business-focused solutions.
      </p>
    </section>
  );
}
