import { motion } from "framer-motion";

const experiences = [
  {
    role: "Mobility Lead",
    company: "HMC (via Novel Corp)",
    period: "Jun 2025 - Present",
    location: "Doha, Qatar",
  },
  {
    role: "Senior Software Engineer",
    company: "ADCB (via Dicetek)",
    period: "Sep 2021 - Jun 2025",
    location: "Abu Dhabi, UAE",
  },
  {
    role: "Specialist Software Engineer",
    company: "L&T Infotech",
    period: "Dec 2020 - Sep 2021",
    location: "Chennai, India",
  },
  {
    role: "Software Engineer",
    company: "Nesh Technologies",
    period: "May 2018 - Dec 2020",
    location: "Chennai, India",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-16 px-6 bg-white">
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-semibold mb-6"
      >
        Experience
      </motion.h2>
      <div className="space-y-6">
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className="p-6 rounded-xl shadow-md bg-gray-50"
          >
            <h3 className="text-xl font-bold">{exp.role}</h3>
            <p className="text-gray-600">
              {exp.company} | {exp.period}
            </p>
            <p className="text-gray-500 text-sm">{exp.location}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
