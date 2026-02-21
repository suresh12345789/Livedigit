import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

// Swiper styles
import "swiper/css";

// Images
import img1 from "../../assets/images/Home/Clientslogos/1.png";
import img2 from "../../assets/images/Home/Clientslogos/2.png";
import img3 from "../../assets/images/Home/Clientslogos/3.png";
import img4 from "../../assets/images/Home/Clientslogos/4.png";
import img5 from "../../assets/images/Home/Clientslogos/5.png";
import img6 from "../../assets/images/Home/Clientslogos/6.png";
import img7 from "../../assets/images/Home/Clientslogos/7.png";
import img8 from "../../assets/images/Home/Clientslogos/8.png";
import img9 from "../../assets/images/Home/Clientslogos/9.png";

const Clientslogs = () => {
  const logos = [img1, img2, img3, img4, img5, img6, img7, img8, img9];

  return (
    <section className="py-14 bg-[#0B1422] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={3} // 🔥 image gap only 3px
          slidesPerView={2}
          loop={true}
          speed={3000} // smooth continuous movement
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: {
              slidesPerView: 3,
              spaceBetween: 3,
            },
            1024: {
              slidesPerView: 5,
              spaceBetween: 3,
            },
          }}
          className="items-center"
        >
          {logos.map((logo, index) => (
            <SwiperSlide key={index}>
              <div className="flex items-center justify-center">
                <img
                  src={logo}
                  alt={`Client Logo ${index + 1}`}
                  className="h-52 md:h-52 not-[]:object-contain transition-all duration-500 hover:scale-105"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Clientslogs;
