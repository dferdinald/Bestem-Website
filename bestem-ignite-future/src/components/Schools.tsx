const schools = ["Hall of Fame Montessori", "Early Bloomers Montessori", "Perfect End International", "Apostolic Faith School"];

const Schools = () => (
  <section className="py-20 bg-primary">
    <div className="container mx-auto px-6 text-center text-white">
      <h2 className="text-3xl md:text-4xl font-bold mb-10">Schools we teach in</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {schools.map((school) => (
          <li key={school} className="glass rounded-2xl p-5 font-semibold">{school}</li>
        ))}
      </ul>
    </div>
  </section>
);

export default Schools;
