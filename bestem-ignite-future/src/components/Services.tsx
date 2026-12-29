import { Link } from "react-router-dom";

const services = [
  { title: "For schools", text: "Robotics and coding lessons in your school, with report cards and certificates.", action: "Partner with us", to: "/contact#get-in-touch" },
  { title: "Saturday classes", text: "Hands-on robotics, coding and AI for children aged 6 to 16.", action: "Join a class", to: "/contact#get-in-touch" },
  { title: "Teacher training", text: "Training for teachers from an NTC accredited service provider.", action: "Train your staff", to: "/contact#get-in-touch" },
];

const Services = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 text-left text-white">
    {services.map((s) => (
      <Link key={s.title} to={s.to} className="glass rounded-2xl p-6 transition-transform hover:-translate-y-1">
        <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
        <p className="text-sm leading-relaxed mb-4">{s.text}</p>
        <span className="text-sm font-bold text-accent">{s.action} &rarr;</span>
      </Link>
    ))}
  </div>
);

export default Services;
