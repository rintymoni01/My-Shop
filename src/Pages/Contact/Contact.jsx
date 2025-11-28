import React from "react";
import { FaMailBulk } from "react-icons/fa";
import {
  FaFacebook,
  FaInstagram,
  FaPhone,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { CgMail } from "react-icons/cg";
import { LuAlarmClock } from "react-icons/lu";

const Contact = () => {
  return (
    <>
      <section className='bg-[url("/image/bbg.jpg")] h-[60vh] w-full pt-10 flex bg-center justify-center text-white bg-cover items-center'>
        <h1 className="text-4xl font-bold"></h1>
      </section>
      {/* location */}

      <div>
        <div className="pt-20 ">
          <div className="gap-8 flex mx-auto px-6 py-12 container items-center">
            <div>
              <h2 className="text-3xl font-bold mb-2">How Can We Help You?</h2>
              
              <h1 className="text-sm w-80 text-gray-500 py-4">
                Let us know how we can assist with your shopping experience.
              </h1>
              <p className="text-sm w-110 text-gray-500 py-4">
                “Whether you have questions about our Jama, Kapor, or Juyelary
                collections, we’re here to provide guidance, help with orders,
                and assist with returns. Our team is ready to provide quick and
                reliable support.”
              </p>
            </div>
            <div className="w-100">
              <div>
              <h3 className="text-xl font-semibold">Visit Our Shop</h3>
              <p className="text-sm  text-gray-500 py-4">
                Come visit our store to explore our Jama, Kapor, and Juyelary
                products in person. Our staff will guide you through the
                features of each item and provide style recommendations.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Online Orders & Services</h3>
              <p  className="text-sm  text-gray-500 py-4">
                “Need help placing an online order or customizing a product? We
                provide full guidance to make your online shopping easy and
                hassle-free
              </p>
            </div>
            </div>
           <div className="w-100">
             <div>
              <h3 className="text-xl font-semibold">Billing & Payment Inquiries</h3>
              <p  className="text-sm  text-gray-500 py-4">
                For any questions regarding payments or billing, contact us. We
                ensure secure and quick solutions.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold">General Inquiries</h3>
              <p  className="text-sm  text-gray-500 py-4">
                For any other questions, product availability, or delivery
                information, reach out to us. We are happy to assist you.
              </p>
            </div>
           </div>
          </div>
        </div>
        <div className="pt-20">
          <iframe
            className="h-110 w-full"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14604.462637542558!2d90.39441835210067!3d23.77889539462953!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c77094eace8b%3A0x1cd8c2d9239b6cb7!2sMohakhali%2C%20Dhaka%201212!5e0!3m2!1sen!2sbd!4v1764361052697!5m2!1sen!2sbd"
          ></iframe>
        </div>
      </div>

      {/* from */}
      <div className="pt-20 ">
        <section className="pt-40 bg-gray-200">
          <div className="container mx-auto  grid md:grid-cols-2 gap-5  px-20">
            {/* Contact Info */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Contact My Shop</h2>
              <p> 123 Mohakhali, Dhaka, Bangladesh</p>
              <div className="flex gap-2 items-center">
                <FaPhone></FaPhone>
                <p> +880 1834XXXXXX</p>
              </div>
              <div className="flex gap-2 items-center">
                <CgMail />
                <p> rintymoni@gmail.com</p>
              </div>
              <div className="flex gap-2 items-center">
                <LuAlarmClock />
                <p> Sat–Thu: 10am–8pm, Friday Closed</p>
              </div>
              <div className="flex space-x-4">
                <a href="#">
                  <i className="fab fa-facebook">
                    <FaFacebook></FaFacebook>
                  </i>
                </a>
                <a href="#">
                  <i className="fab fa-instagram">
                    <FaTwitter></FaTwitter>
                  </i>
                </a>
                <a href="#">
                  <i className="fab fa-tiktok">
                    <FaInstagram></FaInstagram>
                  </i>
                </a>
                <a href="#">
                  <i className="fab fa-tiktok">
                    <FaYoutube></FaYoutube>
                  </i>
                </a>
              </div>
            </div>

            {/* Contact Form / Map */}
            <div className="space-y-4 ">
              {/* Contact Form */}
              <form className="flex flex-col gap-3 ">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="border p-2 border-gray-300 rounded "
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="border p-2  border-gray-300 rounded "
                />
                <textarea
                  placeholder="Your Message"
                  className="border p-2 py-6   border-gray-300 rounded"
                ></textarea>
                <button className="bg-gray-800 hover hover:bg-gray-500  text-white py-2 rounded ">
                  Send Message
                </button>
              </form>

              {/* Optional Map */}
              <div>
                <iframe src="" className="w-full  rounded"></iframe>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div>
       <h3 className="text-4xl font-semibold  hover:text-orange-600 text-center  pt-10 "> Your Choice</h3>
      </div>
      <div className="bg-[url(/image/bggb.jpg)] h-[60vh] bg-cover">

        <div>

        </div>
      </div>

     
    </>
  );
};

export default Contact;
