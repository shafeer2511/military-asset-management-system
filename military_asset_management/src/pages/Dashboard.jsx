import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const baseActionCards = [
  {
    title: "Bases",
    desc: "View and manage your assigned base.",
    color: "blue",
    icon: (
      <svg className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10l9-7 9 7v8a2 2 0 01-2 2H5a2 2 0 01-2-2v-8z" />
      </svg>
    ),
    route: "/bases",
  },
  {
    title: "Equipment",
    desc: "Track available assets and equipment.",
    color: "green",
    icon: (
      <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-6a2 2 0 012-2h2a2 2 0 012 2v6m-6 0h6" />
      </svg>
    ),
    route: "/equipment-types",
  },
  {
    title: "Transfers",
    desc: "Oversee logistics and transfer requests.",
    color: "purple",
    icon: (
      <svg className="h-8 w-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7" />
      </svg>
    ),
    route: "/transfers",
  },
  {
    title: "Assignments",
    desc: "Assign equipment and personnel efficiently.",
    color: "yellow",
    icon: (
      <svg className="h-8 w-8 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0-1.657-1.343-3-3-3s-3 1.343-3 3c0 1.657 1.343 3 3 3s3-1.343 3-3zm6 8v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
      </svg>
    ),
    route: "/assignments",
  },
  {
    title: "Reports",
    desc: "Generate and analyze mission-critical reports.",
    color: "red",
    icon: (
      <svg className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-6a2 2 0 012-2h2a2 2 0 012 2v6m-6 0h6" />
      </svg>
    ),
    route: "/reports",
  },
  {
    title: "Settings",
    desc: "Manage your account and application settings.",
    color: "indigo",
    icon: (
      <svg className="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
      </svg>
    ),
    route: "/settings",
  },
    // ... existing base and equipment cards ...
  {
    title: "Movements-bases",
    desc: "Oversee logistics and transfer requests.",
    color: "purple",
    icon: (
      <svg className="h-8 w-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7" />
      </svg>
    ),
    route: "/movements", // Updated route
  },
  {
    title: "Movements",
    desc: "Track all equipment movements and transfers.",
    color: "yellow",
    icon: (
      <svg className="h-8 w-8 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0-1.657-1.343-3-3-3s-3 1.343-3 3c0 1.657 1.343 3 3 3s3-1.343 3-3zm6 8v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
      </svg>
    ),
    route: "/movement-list", // Added route for movement list
  },
];

const adminExtraCards = [
  // {
  //   title: "Manage Movements",
  //   desc: "Admins can log and approve equipment movements.",
  //   color: "teal",
  //   icon: (
  //     <svg className="h-8 w-8 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  //       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
  //     </svg>
  //   ),
  //   route: "/movements",
  // },
  {
    title: "Manage Movements",
    desc: "Create and manage equipment movements.",
    color: "teal",
    icon: (
      <svg className="h-8 w-8 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    ),
    route: "/movement-form",
  },
  {
    title: "User Management",
    desc: "Admins can view and manage users.",
    color: "gray",
    icon: (
      <svg className="h-8 w-8 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A9.001 9.001 0 0112 15c2.21 0 4.21.805 5.879 2.146M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    route: "/users",
  },
];


const getInitials = (name = "") =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Unauthorized");
        const data = await res.json();
        console.log("Fetched user:", data);
        setUser(data.user);
      } catch (err) {
        console.error("Failed to fetch user:", err);
        window.location.href = "/login";
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-600"></div>
      </div>
    );
  }

  const colorMap = {
  blue: { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700" },
  green: { bg: "bg-green-50", border: "border-green-200", text: "text-green-700" },
  purple: { bg: "bg-purple-50", border: "border-purple-200", text: "text-purple-700" },
  yellow: { bg: "bg-yellow-50", border: "border-yellow-200", text: "text-yellow-700" },
  red: { bg: "bg-red-50", border: "border-red-200", text: "text-red-700" },
  indigo: { bg: "bg-indigo-50", border: "border-indigo-200", text: "text-indigo-700" },
  pink: { bg: "bg-pink-50", border: "border-pink-200", text: "text-pink-700" },
  teal: { bg: "bg-teal-50", border: "border-teal-200", text: "text-teal-700" },
  gray: { bg: "bg-gray-50", border: "border-gray-200", text: "text-gray-700" }, // <-- Add this line
};

  // Merge normal + admin-only cards if user is admin
  const visibleCards = user?.role === "ADMIN" ? [...baseActionCards, ...adminExtraCards] : baseActionCards;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 flex flex-col">
      {/* Header */}
      <header className="relative bg-blue-900 h-48 flex items-center justify-center shadow-lg">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
          alt="Military"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 text-center">
          <h1 className="text-4xl font-extrabold text-white drop-shadow-lg">Military Asset Management</h1>
          <p className="text-blue-100 mt-2 font-medium">Secure. Efficient. Reliable.</p>
        </div>
        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
          className="absolute top-6 right-8 bg-gradient-to-r from-red-600 to-red-700 text-white px-5 py-2 rounded-full font-semibold shadow hover:from-red-700 hover:to-red-800 transition"
        >
          Logout
        </button>
      </header>

      {/* User Card */}
      <div className="max-w-7xl mx-auto px-6 pt-8 mb-8">
        <div className="bg-white rounded-xl shadow-xl flex items-center gap-6 p-6 w-full max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold shadow">
            {user?.avatarUrl ? (
              <img src={user.avatarUrl} alt="avatar" className="w-full h-full rounded-full object-cover" />
            ) : (
              getInitials(user?.name)
            )}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Welcome, {user?.name} 🎖️</h2>
            <div className="flex gap-2 mt-2">
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded font-semibold text-sm">{user?.role}</span>
              <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded font-semibold text-sm">{user?.base || "N/A"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Grid */}
      <main className="flex-1 pt-4">
        <div className="max-w-7xl mx-auto px-6 pb-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleCards.map((card) => (
  <div
    key={card.title}
    className={`group ${colorMap[card.color].bg} border ${
      colorMap[card.color].border
    } rounded-xl p-8 shadow-lg hover:scale-105 hover:shadow-2xl cursor-pointer transition-all duration-200 flex flex-col items-center`}
    onClick={() => navigate(card.route)} // Add navigation handler
  >
    <div className="mb-3">{card.icon}</div>
    <h3 className={`text-xl font-bold ${colorMap[card.color].text} group-hover:underline`}>
      {card.title}
    </h3>
    <p className="text-gray-600 mt-2 text-center">{card.desc}</p>
  </div>
))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
