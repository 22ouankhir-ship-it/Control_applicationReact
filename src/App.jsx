import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";

function App() {
  const products = [
    {
      id: 1,
      name: "Ordinateur portable",
      description: "Ordinateur rapide pour le travail et les études.",
      price: 6500,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
    },
    {
      id: 2,
      name: "Smartphone",
      description: "Smartphone avec un écran de haute qualité.",
      price: 3200,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600"
    },
    {
      id: 3,
      name: "Casque audio",
      description: "Casque confortable avec un son excellent.",
      price: 450,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
      id: 4,
      name: "Montre connectée",
      description: "Montre pratique pour suivre votre activité.",
      price: 900,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    }
  ];

  return (
    <div className="app">
      <Header />
      <main>
        <h2 className="page-title">Nos produits</h2>
        <ProductList products={products} />
      </main>
      <Footer />
    </div>
  );
}

export default App;