// Components
import Button from "./Button";
import ProductCard from "./ProductCard";

// Data
import { popularProducts } from "../constant/data";

const PopularProducts = () => {
  return (
    <section id="products" className="section">
      <div className="container">
        <header className="text-center">
          <h2>Popular products</h2>
          <p className="mx-auto mt-3 max-w-[550px]">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Optio
            libero fugiat cumque.
          </p>
        </header>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 md:mt-20 ">
          {popularProducts.map((product) => (
            <div key={product.id} className="bg-gray-200/50">
              <ProductCard
                id={product.id}
                img={product.imgUrl}
                name={product.name}
                price={product.price}
                rating={product.rating}
              />
            </div>
          ))}
        </div>
        <Button
          label="All Products"
          className="primary-btn block mx-auto my-20"
        />
      </div>
    </section>
  );
};

export default PopularProducts;
