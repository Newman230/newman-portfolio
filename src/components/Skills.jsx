import { motion } from "framer-motion";

const skills = {
  Frontend: ["React", "VoltMX Iris (Kony)", "React Native", "HTML", "CSS", "JavaScript"],
  Backend: ["Node.js", "Java", "SQL", "MongoDB", "Express.js"],
  Middleware: ["VoltMX Foundry", "Power Automate"],
  Tools: ["Azure DevOps", "Git", "JIRA", "CI/CD"],
  Leadership: ["Team Mentoring", "Stakeholder Management", "Solution Architecture"],
};

export default function Skills() {
  return (
    <section id="skills" className="py-16 px-6 max-w-5xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="text-3xl font-semibold mb-6"
      >
        Skills
      </motion.h2>
      <div className="grid md:grid-cols-2 gap-8">
        {Object.entries(skills).map(([category, items], i) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="bg-gray-100 p-6 rounded-xl shadow"
          >
            <h3 className="font-bold text-lg mb-4">{category}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((skill, j) => (
                <span
                  key={j}
                  className="px-3 py-1 bg-white rounded-full shadow-sm text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
