// Data
import { footerItems } from "../constant/data";

const Footer = () => {
  return (
    <footer className="pt-[60px]">
      <div className="container">
        <div className="grid sm:grid-cols-2 md:grid-cols-[1fr_0.6fr_0.8fr] lg:grid-cols-[1fr_0.8fr_0.8fr_0.8fr_0.5fr] gap-10">
          <div>
            <a href="#" className="text-3xl font-bold">
              Stilo
            </a>
            <p className="pt-2">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Temporibus ut quisquam totam, error perferendis tenetur!
            </p>
          </div>

          {footerItems.map((item) => (
            <div key={item.id}>
              <p className="mb-3 text-xl font-semibold text-neutral-900">
                {item.title}
              </p>
              <ul className="grid gap-3 text-gray-700">
                {item.links.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.url}
                      className="hover:text-primaryClr transition-colors duration-300 font-medium"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center pb-5">
          <div className="bg-gray-300 w-full h-px mt-10 mb-6"></div>
          <p>&copy; {new Date().getFullYear()} Stilo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
