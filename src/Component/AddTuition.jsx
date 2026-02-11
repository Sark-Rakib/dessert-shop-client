// src/pages/dashboard/student/AddTuitionForm.jsx
import { useForm } from "react-hook-form";
import useAxiosSecure from "../Hooks/useAxios";
import useAuth from "../Hooks/useAuth";
import Swal from "sweetalert2";

// Basic validation rules (using React Hook Form built-in)
const tuitionSchema = {
  name: { required: "Name is required" },
  category: { required: "Please select your product category" },
  price: { required: "Price is required" },
  ability: { required: "Ability is required" },
  weight: { required: "Weight is required" },
  image: { required: "Image is required" },
  description: { required: "Description are required" },
};

const AddTuitionForm = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  // const onSubmit = async (data) => {
  //   const tuitionData = {
  //     ...data,
  //     status: "Pending", // Admin will approve
  //     postedAt: new Date().toISOString(),
  //   };

  //   try {
  //     await axiosSecure.post("/tuitions", tuitionData);
  //     Swal.fire({
  //       position: "center",
  //       icon: "success",
  //       title: "Products posted successfully! Admin will review it soon.",
  //       showConfirmButton: false,
  //       timer: 1500,
  //     });
  //     reset();
  //   } catch {
  //     Swal.fire({
  //       position: "center",
  //       icon: "error",
  //       title: "Product post has been failed",
  //       showConfirmButton: false,
  //       timer: 1500,
  //     });
  //   }
  // };

  const onSubmit = async (data) => {
    try {
      // 1️⃣ Upload image to Cloudinary
      const formData = new FormData();
      formData.append("image", data.image[0]); // file from input

      const uploadRes = await fetch(
        `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMAGE_HOST_KEY}`,
        {
          method: "POST",
          body: formData,
        },
      );
      console.log("Image upload response:", uploadRes);
      console.log(import.meta.env.VITE_IMAGE_HOST_KEY);

      const uploadData = await uploadRes.json();
      const imageUrl = uploadData.data.url; // ✅ final URL

      // 2️⃣ Prepare product data
      const tuitionData = {
        name: data.name,
        category: data.category,
        price: Number(data.price),
        discountPrice: Number(data.discountPrice),
        description: data.description,
        ability: data.ability,
        weight: data.weight,
        image: imageUrl, // save URL
        status: "Pending", // Admin will approve
        postedAt: new Date().toISOString(),
      };

      // 3️⃣ Post to backend
      await axiosSecure.post("/tuitions", tuitionData);

      Swal.fire({
        position: "center",
        icon: "success",
        title: "Product posted successfully! Admin will review it soon.",
        showConfirmButton: false,
        timer: 1500,
      });

      reset();
    } catch (error) {
      console.error(error);
      Swal.fire({
        position: "center",
        icon: "error",
        title: "Product post failed",
        showConfirmButton: false,
        timer: 1500,
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 lg:p-10">
      <title>Harir Shad | Add Product</title>
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold ">
          Post a New <span className="text-amber-600">Products</span>
        </h1>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-pink-50 rounded-3xl text-black shadow-xl p-8 border border-amber-100 space-y-7"
      >
        {/* student Name & Photo (Auto-filled) */}
        <div className="flex flex-col items-center gap-4 md:gap-6 md:flex-row bg-amber-50 p-6 md:p-8 rounded-2xl shadow-lg">
          <img
            src={user?.photoURL}
            alt={user?.displayName || "User Photo"}
            className="w-24 h-24 md:w-28 md:h-28 rounded-full ring-4 ring-amber-300 object-cover"
          />
          <div className="text-center">
            <h3 className="text-xl md:text-2xl font-bold text-gray-800">
              {user?.displayName || "No Name"}
            </h3>
            <p className="text-gray-600 text-sm md:text-base">
              {user?.email || "No Email"}
            </p>
          </div>
        </div>

        {/*product name*/}
        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Product Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. Shahi Special Sweet"
            {...register("name", tuitionSchema.name)}
            className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:border-amber-600 focus:ring-4 focus:ring-amber-100 transition-all outline-none"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* products category - Side by side */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">
              Product Category <span className="text-red-500">*</span>
            </label>
            <select
              {...register("category", tuitionSchema.category)}
              className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:border-amber-600 focus:ring-4 focus:ring-amber-100"
            >
              <option value="">Select Category</option>
              {[
                "Sweets",
                "Doi",
                "Rasmalai",
                "Khirsha",
                "MaTha",
                "Other...",
              ].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="text-red-500 text-sm mt-1">
                {errors.category.message}
              </p>
            )}
          </div>
          {/* current price */}
          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">
              Price <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. 250"
              {...register("price", tuitionSchema.price)}
              className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:border-amber-600 focus:ring-4 focus:ring-amber-100 transition-all outline-none"
            />
            {errors.price && (
              <p className="text-red-500 text-sm mt-1">
                {errors.price.message}
              </p>
            )}
          </div>
        </div>

        {/* discount price */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">
              Discount Price <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. 150"
              {...register("discountPrice", "discout requierd")}
              className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:border-amber-600 focus:ring-4 focus:ring-amber-100 transition-all outline-none"
            />
            {errors.location && (
              <p className="text-red-500 text-sm mt-1">
                {errors.location.message}
              </p>
            )}
          </div>
        </div>

        {/* products ability */}

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">
              Product Ability <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Sale or sold out"
              {...register("ability", tuitionSchema.ability)}
              className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:border-amber-600 focus:ring-4 focus:ring-amber-100 transition-all outline-none"
            />
            {errors.ability && (
              <p className="text-red-500 text-sm mt-1">
                {errors.ability.message}
              </p>
            )}
          </div>
        </div>

        {/* products weight */}

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">
              Product Weight <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. 500g or 1kg"
              {...register("weight", tuitionSchema.weight)}
              className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:border-amber-600 focus:ring-4 focus:ring-amber-100 transition-all outline-none"
            />
            {errors.weight && (
              <p className="text-red-500 text-sm mt-1">
                {errors.weight.message}
              </p>
            )}
          </div>
        </div>

        {/* products image */}
        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Product Image <span className="text-red-500">*</span>
          </label>

          <input
            type="file"
            accept="image/*"
            {...register("image", tuitionSchema.image)}
            className="w-full px-5 py-4 rounded-xl border border-gray-300 
               file:mr-4 file:py-2 file:px-4 
               file:rounded-lg file:border-0
               file:bg-amber-500 file:text-white
               hover:file:bg-amber-600
               focus:border-amber-600 focus:ring-4 focus:ring-amber-100
               transition-all outline-none"
          />

          {errors.image && (
            <p className="text-red-500 text-sm mt-1">{errors.image.message}</p>
          )}
        </div>

        {/* Requirements */}
        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            rows="5"
            placeholder="Describe product..."
            {...register("description", tuitionSchema.description)}
            className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:border-amber-600 focus:ring-4 focus:ring-amber-100 transition-all outline-none resize-none"
          />
          {errors.description && (
            <p className="text-red-500 text-sm mt-1">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <div className="text-center pt-6">
          <button
            type="submit"
            className={`px-12 py-5 rounded-xl text-white font-bold text-lg transition-all transform hover:scale-105 ${
              isSubmitting
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-amber-600 to-yellow-400 hover:shadow-2xl"
            }`}
          >
            Post Product
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTuitionForm;
