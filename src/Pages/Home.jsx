import React, { useEffect, useState } from "react";
import useAxiosSecure from "../Hooks/useAxios";
import Loading from "../Component/Loading";
import "swiper/css";
import "swiper/css/effect-coverflow";
import HeroSection from "../Component/HeroSection";
import Products from "../Component/Products ";
import CustomerReviewSwiper from "../Component/CustomerReviewSwiper";

const HomePage = () => {
  const axiosSecure = useAxiosSecure();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [axiosSecure]);

  if (loading) return <Loading />;

  //   const approvedTuition = tuitions.filter((t) => t.status === "Approved");
  // const approvedTutor = tutors.filter((t) => t.status === "Approved");

  return (
    <div className="">
      <HeroSection></HeroSection>
      <Products></Products>

      {/* ==================== TESTIMONIALS ==================== */}
      <section className="w-11/12 mx-auto px-5 mt-10">
        <h2 className="text-3xl font-bold mb-8 text-center">
          What Our <span className="text-amber-600">Customer Say's</span>
        </h2>
        <CustomerReviewSwiper></CustomerReviewSwiper>
      </section>
    </div>
  );
};

export default HomePage;
