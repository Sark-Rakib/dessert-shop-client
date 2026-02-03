import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import useAxiosSecure from "../Hooks/useAxios";
import Loading from "./Loading";
import { IoMdArrowRoundBack } from "react-icons/io";
import Footer from "./Footer";
import Navbar from "./Navbar";

const TuitionDetails = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const [tuition, setTuition] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchTuition = async () => {
      try {
        const res = await axiosSecure.get(`/tuitions/${id}`);
        setTuition(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTuition();
  }, [id, axiosSecure]);

  if (loading) return <Loading />;
  if (!tuition)
    return <div className="text-center py-10 text-xl">Product not found</div>;

  // Price calculation
  const price = tuition.discountPrice || tuition.price;
  const totalPrice = quantity * price;

  const handleQuantityChange = (type) => {
    if (type === "increment") setQuantity((prev) => prev + 1);
    if (type === "decrement" && quantity > 1) setQuantity((prev) => prev - 1);
  };

  const handleOrderNow = () => {
    alert(
      `Order placed!\nProduct: ${tuition.name}\nQuantity: ${quantity}\nTotal: ৳${totalPrice}`,
    );
  };
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="w-11/12 mx-auto py-10">
        {/* Back Button */}
        <Link
          to="/tuition"
          className="flex items-center gap-2 mb-6 text-amber-600 hover:text-amber-800 font-medium transition-all"
        >
          <IoMdArrowRoundBack className="text-2xl" />
          Back to Products
        </Link>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Product Image */}
          <div className="flex-1 flex justify-center">
            <img
              src={
                tuition.image?.url ||
                "data:image/jpeg;base64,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"
              }
              alt={tuition.name}
              className="w-full max-w-md h-auto rounded-2xl shadow-lg object-cover"
            />
          </div>

          {/* Product Info */}
          <div className="flex-1 flex flex-col gap-4">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              {tuition.name}
            </h1>
            <p className="text-gray-600 text-lg">{tuition.description}</p>

            {/* Price Section */}
            <div className="flex items-center gap-4 mt-2">
              {tuition.discountPrice ? (
                <>
                  <span className="text-gray-400 line-through font-medium text-lg">
                    ৳{tuition.price}
                  </span>
                  <span className="text-amber-600 font-bold text-2xl">
                    ৳{tuition.discountPrice}
                  </span>
                </>
              ) : (
                <span className="text-gray-900 font-bold text-2xl">
                  ৳{tuition.price}
                </span>
              )}
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 mt-4">
              <span className="font-medium text-gray-700">Quantity:</span>
              <div className="flex items-center border rounded-lg overflow-hidden">
                <button
                  onClick={() => handleQuantityChange("decrement")}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 transition-all"
                >
                  -
                </button>
                <span className="px-6 py-2 bg-white">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange("increment")}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 transition-all"
                >
                  +
                </button>
              </div>
            </div>

            {/* Total Price */}
            <div className="mt-2 text-lg">
              <span className="font-medium">Total Price: </span>
              <span className="text-amber-600 font-bold text-xl">
                ৳{totalPrice}
              </span>
            </div>

            {/* Order Now Button */}
            <div className="mt-6">
              <button
                onClick={handleOrderNow}
                className="w-full md:w-1/2 py-4 px-6 bg-amber-600 text-white text-lg font-bold rounded-xl shadow-lg hover:bg-amber-700 hover:shadow-2xl transition-all"
              >
                Order Now
              </button>
            </div>

            <div className="p-2 text-right text-xs text-gray-400">
              Posted: {formatDate(tuition.postedAt)}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TuitionDetails;
