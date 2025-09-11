import { motion } from "framer-motion";

const projects = [
  "6+ Banking Applications (ADCB Mobile, Internet Banking, Service Request, IPO, Customer Consent)",
  "HMC Asset Management Platform (Healthcare)",
  "ADCB HRM (Employee probation, HRA Loans)",
  "Rise Wellbeing (Education/Wellness Platform)",
  "Mercy (Healthcare Wound Care & Orders)",
];

export default function Projects() {
  return (
    <section id="projects" className="py-16 px-6">
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="text-3xl font-semibold mb-6"
      >
        Projects
      </motion.h2>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((proj, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="p-6 bg-gray-50 rounded-xl shadow-md"
          >
            {proj}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
