import React from "react";
import { toast } from "sonner";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Home = () => {
       const navigate = useNavigate();

       const user = JSON.parse(localStorage.getItem("user"));

       const posts = [
              {
                     id: 1,
                     author: "John Doe",
                     img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
                     caption: "Enjoying the sunset 🌅",
              },
              {
                     id: 2,
                     author: "Alice Smith",
                     img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
                     caption: "Nature is healing 🍃",
              },
              {
                     id: 3,
                     author: "David Johnson",
                     img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80",
                     caption: "Good vibes only ✨",
              },
              {
                     id: 4,
                     author: "Emma Wilson",
                     img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
                     caption: "Aesthetic mornings ☕🌤️",
              },
              {
                     id: 5,
                     author: "Lucas Brown",
                     img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80",
                     caption: "Exploring the mountains 🏔️",
              },
              {
                     id: 6,
                     author: "Sophia Turner",
                     img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
                     caption: "Chilling on a road trip 🚗💨",
              },
       ];

       const logout = async () => {
              try {
                     const res = await axios.post("http://localhost:8000/api/logout");

                     if (res.data.success) {
                            toast.success(res.data.message);
                            navigate("/login");
                     }
              } catch (error) {
                     toast.error(error.response?.data?.message);
                     console.log("Logout error:", error);
              }
       };

       return (
              <div className="w-full min-h-screen bg-gray-100 p-4">

                     {/* Navbar */}
                     <nav className="bg-white shadow-md p-4 rounded-md flex justify-between items-center">
                            <h1 className="text-2xl font-bold text-blue-600 font-serif">MySocial</h1>

                            <div className="flex items-center gap-4">
                                   <p className="font-medium text-gray-700">
                                          Welcome, <span className="text-blue-600">{user?.name || "User"}</span>
                                   </p>

                                   <Link to={"/signup"}>
                                          Signup
                                   </Link>
                                   <Link to={"/login"}>
                                          Login
                                   </Link>
                                   <button
                                          onClick={logout}
                                          className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
                                   >
                                          Logout
                                   </button>

                            </div>
                     </nav>

                     {/* Posts */}
                     <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                            {posts.map((post) => (
                                   <div key={post.id} className="bg-white shadow-md rounded-xl overflow-hidden">

                                          <img
                                                 src={post.img}
                                                 alt="post"
                                                 className="w-full h-56 object-cover"
                                          />

                                          <div className="p-4">
                                                 <h3 className="font-bold text-lg text-gray-800">{post.author}</h3>

                                                 <p className="text-gray-600 mt-1">{post.caption}</p>
                                          </div>
                                   </div>
                            ))}

                     </div>
              </div>
       );
};

export default Home;
