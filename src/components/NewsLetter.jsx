// Icons
import { Send } from "lucide-react";

const NewsLetter = () => {
  return (
    <section id="newsletter" className="section">
      <div className="container grid gap-12 sm:grid-cols-2 md:items-center">
        <div>
          <h2>Subscribe to Our Newsletter</h2>
          <form action="/" className="grid gap-5 mt-4 sm:grid-cols-2">
            <div className="max-w-[300px] border">
              <input
                type="text"
                className="w-full py-2 indent-2"
                placeholder="Your Name"
              />
            </div>
            <div className="max-w-[300px] border">
              <input
                type="email"
                className="w-full py-2 indent-2"
                placeholder="Your Email"
              />
            </div>
            <button className="bg-primaryClr text-white p-2 max-w-max hover:bg-primaryClr/90 transition-colors duration-300">
              <Send />
            </button>
          </form>
        </div>
        <figure>
          <img src="/images/news-banner.png" alt="News banner" />
        </figure>
      </div>
    </section>
  );
};

export default NewsLetter;
