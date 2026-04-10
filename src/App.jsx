import Header from "./components/Header";
import Hero from "./section/Hero";
import Services from "./section/Services";
import Projects from "./section/Projects";


const App = () => {
  return (
    <div className="w-full min-h-screen bg-zinc-800 text-zinc-100">
      <Header />
      <Hero />
      <Services />
      <Projects />
    </div>
  );
};

export default App;
