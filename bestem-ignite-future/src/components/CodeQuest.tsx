import { Link } from "react-router-dom";

export const CODE_QUEST_URL = "https://bestem-code-quest.pages.dev/";

const CodeQuest = () => (
  <section
    className="on-dark py-20 bg-cover bg-center"
    style={{ backgroundImage: `linear-gradient(rgb(0 18 50 / .72), rgb(0 18 50 / .8)), url("/WhatsApp Image 2025-10-08 at 21.34.43.jpeg")` }}
  >
    <div className="container mx-auto px-6 grid md:grid-cols-2 gap-6 text-white">
      <div className="glass rounded-2xl p-8 flex flex-col items-start gap-4">
        <h2 className="text-3xl font-bold">Code Quest</h2>
        <p className="leading-relaxed">Our block coding app. Children code, build robots, train AI and wire circuits with Kwame Bot.</p>
        <a href={CODE_QUEST_URL} className="mt-auto rounded-xl bg-accent text-accent-foreground font-bold px-6 py-3">Open Code Quest</a>
      </div>
      <div className="glass rounded-2xl p-8 flex flex-col items-start gap-4">
        <h2 className="text-3xl font-bold">Our approach</h2>
        <p className="leading-relaxed">We don't focus on memorising theories. Learners build, experiment and solve challenges in innovation labs.</p>
        <Link to="/about" className="mt-auto rounded-xl border border-white/60 font-bold px-6 py-3">About BeSTEM</Link>
      </div>
    </div>
  </section>
);

export default CodeQuest;
