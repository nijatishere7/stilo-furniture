// Components
import Hero from "./components/Hero";
import Blog from "./components/Blog";
import Header from "./components/Header";
import Footer from "./components/Footer";
import NewsLetter from "./components/NewsLetter";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import PopularProducts from "./components/PopularProducts";

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyChooseUs />
        <PopularProducts />
        <Testimonials />
        <Blog />
        <NewsLetter />
      </main>
      <Footer />
    </>
  );
};

export default App;
