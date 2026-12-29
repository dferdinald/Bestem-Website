type Props = { title: string; text: string; image: string };

const PageHero = ({ title, text, image }: Props) => (
  <header
    className="on-dark relative flex items-end justify-center min-h-[22rem] md:min-h-[27rem] bg-cover bg-center px-4 pt-32 pb-8 md:pb-12"
    style={{ backgroundImage: `linear-gradient(180deg, rgb(0 18 50 / .55), rgb(0 45 110 / .65)), url("${image}")` }}
  >
    <div className="glass rounded-2xl text-white text-center max-w-2xl w-full p-6 md:p-8" style={{ backgroundColor: "rgb(0 24 64 / .45)" }}>
      <h1 className="text-3xl md:text-5xl font-bold mb-3">{title}</h1>
      <p className="text-base md:text-lg leading-relaxed">{text}</p>
    </div>
  </header>
);

export default PageHero;
