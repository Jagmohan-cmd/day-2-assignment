import Header from "./components/Header";
import CardList from "./components/CardList";
import Footer from "./components/Footer";

const App = () => {
  const data = [
    { name: "HTML", description: "Markup language for web pages" },
    { name: "CSS", description: "Stylesheet language for designing" },
    { name: "JavaScript", description: "Programming language for web" },
    { name: "React", description: "Library for building UIs" },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <Header title="React + Tailwind Day-2 Assignment" />
      <CardList items={data} />
      <Footer />
    </div>
  );
};

export default App;