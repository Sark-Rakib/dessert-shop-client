// src/pages/Dashboard/DashboardHome.jsx
import React, { useEffect, useState } from "react";
import { FaUsers, FaChalkboardTeacher } from "react-icons/fa";
import useAxiosSecure from "../../Hooks/useAxios";

const DashboardHome = () => {
  const axiosSecure = useAxiosSecure();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalProducts: 0,
  });
  const [user, setUser] = useState({
    activeUser: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axiosSecure.get("/dashboard/all-products");
        setStats({
          totalProducts: res.data.totalProducts,
          totalTutors: res.data.totalTutors,
        });
      } catch (err) {
        console.error("Error fetching dashboard stats:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [axiosSecure]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axiosSecure.get("/dashboard/all-users");
        setUser({
          totalProducts: res.data.totalProducts,
          activeUser: res.data.activeUser,
        });
      } catch (err) {
        console.error("Error fetching dashboard stats:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [axiosSecure]);

  if (loading)
    return (
      <div className="flex items-center justify-center h-96">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );

  return (
    <div className="p-6 space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="stats shadow bg-base-100 rounded-xl">
          <div className="stat">
            <div className="stat-figure text-primary">
              <FaUsers className="text-3xl opacity-70" />
            </div>
            <div className="stat-title">Total Products</div>
            <div className="stat-value text-primary">{stats.totalProducts}</div>
          </div>
        </div>

        <div className="stats shadow bg-base-100 rounded-xl">
          <div className="stat">
            <div className="stat-figure text-secondary">
              <FaChalkboardTeacher className="text-3xl opacity-70" />
            </div>
            <div className="stat-title">Active Users</div>
            <div className="stat-value text-secondary">{user.activeUser}</div>
          </div>
        </div>
      </div>

      {/* Description Text */}
      <div className="text-center text-gray-600 mt-6">
        Welcome to your dashboard! Here you can see the total number of products
        available and how many active users are currently using the platform.
      </div>
    </div>
  );
};

export default DashboardHome;
