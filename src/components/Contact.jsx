import { Mail, Linkedin, Github } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-16 px-6 bg-gray-100 text-center">
      <h2 className="text-3xl font-semibold mb-6">Get In Touch</h2>
      <div className="flex justify-center gap-6 flex-wrap">
        <a href="mailto:newmanfdo230@gmail.com" className="flex items-center gap-2 border p-3 rounded-lg shadow hover:bg-white">
          <Mail /> Email
        </a>
        <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noreferrer" className="flex items-center gap-2 border p-3 rounded-lg shadow hover:bg-white">
          <Linkedin /> LinkedIn
        </a>
        <a href="https://github.com/yourgithub" target="_blank" rel="noreferrer" className="flex items-center gap-2 border p-3 rounded-lg shadow hover:bg-white">
          <Github /> GitHub
        </a>
      </div>
    </section>
  );
}
