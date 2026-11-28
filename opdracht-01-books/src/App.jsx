import "./App.css";
import Header from "./components/Header";
import Booklist from "./components/Booklist";
import Layout from "./components/Layout";

function App() {
  return (
    <div>
      <Header />

      <Layout>
        <h1>Top 3 Bestseller Books</h1>
        <Booklist />
      </Layout>
    </div>
  );
}

export default App;