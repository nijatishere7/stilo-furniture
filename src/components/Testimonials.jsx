// Data
import { testimonialsItem } from "../constant/data";

// Icons
import { ChevronLeft, ChevronRight } from "lucide-react";

// Swiper
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

const Testimonials = () => {
  return (
    <section id="testimonials" className="section pb-20">
      <div className="container relative">
        <h2 className="text-center mb-12">Testimonials</h2>
        <Swiper
          modules={[Autoplay, Navigation]}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          spaceBetween={30}
          slidesPerView={1}
          navigation={{
            prevEl: ".prev-btn",
            nextEl: ".next-btn",
          }}
          className="max-w-[760px] mx-auto"
        >
          {testimonialsItem.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="px-4 text-center sm:px-10">
                <blockquote className="px-4 text-center sm:px-10">
                  "{item.text}"
                </blockquote>
                <div className="flex flex-col items-center">
                  <div className="max-w-max mx-auto mb-5 mt-3">
                    <img
                      src={item.profileImg}
                      alt={item.author}
                      width={77}
                      height={77}
                      className="aspect-square rounded-full object-cover"
                    />
                  </div>
                  <h3>{item.author}</h3>
                  <p>{item.job}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div>
          <button
            className="absolute left-2 top-1/2 z-30 rounded-full bg-gray-200 p-2 hover:bg-primaryClr transition-colors duration-500 hover:text-white 
            focus:outline-none prev-btn"
          >
            <ChevronLeft />
          </button>

          <button
            className="absolute right-2 top-1/2 z-30 rounded-full bg-gray-200 p-2 hover:bg-primaryClr transition-colors duration-500 hover:text-white 
            focus:outline-none next-btn"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
