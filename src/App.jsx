import PageHeader from "./components/layout/Header";
import ItemList from "./components/items/ItemList";
import Footer from "./components/layout/Footer";
import ItemCard from "./components/items/ItemCard";

function App() {
  return (
    <main>
      <PageHeader />
      <ItemList />
      <ItemCard />
      <Footer />
    </main>
  );
}

export default App;