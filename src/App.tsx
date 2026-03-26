import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Card from "./components/Cards";
import { clubs } from "./data/clubs";
import Footer from "./components/footer";

export default function App() {
  return (
    <div>
      <Navbar />
      <Hero />

      <div className="grid md:grid-cols-3 gap-6 p-10">
        {clubs.map((club, index) => (
          <Card
            key={index}
            title={club.title}
            description={club.description}
          />
        ))}
      </div>
      <Footer />
    </div>
  );
}