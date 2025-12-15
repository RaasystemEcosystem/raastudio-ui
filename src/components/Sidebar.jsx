import React from "react";
import { NavLink } from "react-router-dom";
import { Home, Music, Film, ShoppingCart, BarChart, Wallet, Settings } from "lucide-react";

const Sidebar = () => {
  const menu = [
    { name: "Dashboard", icon: <Home size={20} />, path: "/" },
    { name: "Music Studio", icon: <Music size={20} />, path: "/music" },
    { name: "Film Studio", icon: <Film size={20} />, path: "/film" },
    { name: "Marketplace", icon: <ShoppingCart size={20} />, path: "/marketplace" },
    { name: "Analytics", icon: <BarChart size={20} />, path: "/analytics" },
    { name: "Raaswallet", icon: <Wallet size={20} />, path: "/raaswallet" },
    { name: "Settings", icon: <Settings size={20} />, path: "/settings" },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-title">Raastudio</div>

      <nav className="menu">
        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              isActive ? "sidebar-link sidebar-link-active" : "sidebar-link"
            }
          >
            <span className="icon">{item.icon}</span>
            <span className="label">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>© 2025 Raastudio</p>
      </div>
    </aside>
  );
};

export default Sidebar;
