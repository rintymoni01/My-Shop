// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import { Navigation } from 'swiper/modules';
import { useEffect, useState } from "react";
import Rating from "../Components/Rating";
import 'swiper/css/navigation';

const Testimonial = () => {
  const [reviews, setReviews] = useState([]); // ✅ FIXED

  useEffect(() => {
    fetch("reviews.json")
      .then((res) => res.json())
      .then((data) => setReviews(data));
  }, []);

  return (
    <section className="container  mx-auto  items-center px-4">
      <div>
        <h3 className="uppercase text-lg font-semibold text-orange-500 mb-4">
          meterials
        </h3>
        <h2 className="capitalize text-4xl font-bold mb-4 lg:w-1/2">
          Client reviews
        </h2>
      </div>

      {/* review format */}
      <Swiper
        slidesPerView={1}
        spaceBetween={10}
        pagination={{ clickable: true }}
        navigation={true}
        breakpoints={{
          "@0.00": { slidesPerView: 1, spaceBetween: 10 },
          "@0.75": { slidesPerView: 2, spaceBetween: 20 },
          "@1.00": { slidesPerView: 3, spaceBetween: 40 },
         
        }}
        modules={[Pagination,Navigation]}
        className="mySwiper"
      >
        {reviews.map((review, index) => (
          <SwiperSlide key={index} className=" bg:no-rrprat rounded-2xl bg-cover" style={{backgroundImage:`url(${review.coverImg})`}}>
            <div className="md:h-[547px] flex justify-center items-center mb-4 ">
              <div className="mt016 mb-5 bg-white border- rounded-xl md:w-4/5 w-full p-4 relative">
                <img className="size-20 absolute ring-2 ring-amber-700  object-cover rounded-full -top-10 left-1/2  -translate-x-1/2" src={review.image} alt="" />
                 <div className="mt-16 text-center ">
                <h3 className="text-lg font-semibold dark:text-black">{review.name}</h3>
                <p className="mb-3 dark:text-black">Verified Customer </p>
<p className="text-gray-500 dark:text-black mb-4">{review.review}</p>
<div className="w-full mx-auto mb-2 flex items-center justify-center text-center">
  <Rating rating={review.rating}></Rating>
</div>
              </div>
              </div>
             
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testimonial;
