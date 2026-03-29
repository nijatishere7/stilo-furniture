// Components
import Button from "./Button";

const Hero = () => {
  return (
    <section
      id="home"
      className="section bg-primaryClr pb-[100px] md:pb-[150px]"
    >
      <div className="container grid gap-14 md:grid-cols-2 md:items-center">
        <div className="text-center md:text-left">
          <h1 className="text-4xl text-white sm:text-5xl lg:text-7xl">
            Redesign Your Space, Refine Your Look.
          </h1>
          <p className="mx-auto mb-8 mt-5 text-white md:mx-0 max-w-[500px]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere
            libero numquam nisi, illum laboriosam ea!
          </p>
          <div className="flex items-center justify-center md:justify-start gap-4 mt-8 flex-wrap">
            <Button
              label="Shop Now"
              aria-label="Shop now"
              className="primary-btn"
            />
            <Button
              label="Explore"
              aria-label="Explore"
              className="secondary-btn"
            />
          </div>
        </div>
        <figure>
          <img
            src="/images/hero-banner.png"
            alt="Modern interior design showcase"
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  );
};

export default Hero;
