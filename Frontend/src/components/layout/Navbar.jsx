import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "../ui/Button";

export default function Navbar({ activePage, setPage, user, setUser }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  const navItems = [
    { id: "landing", label: "Explore" },
    { id: "feed", label: "My Feed" },
    { id: "projects", label: "Projects" },
    { id: "inbox", label: "Inbox" },
    { id: "profile", label: "Profile" },
  ];

  const navigate = (page) => {
    setPage(page);
    setMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-md px-6 py-3 flex justify-between items-center fixed w-full top-0 z-50">

      {/* Logo */}
      <h1
        className="text-2xl font-serif font-bold cursor-pointer"
        onClick={() => navigate("landing")}
      >
        Udaan
      </h1>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`px-5 py-2 rounded-xl transition ${
              activePage === item.id
                ? "bg-black text-white"
                : "bg-gray-200 text-black hover:bg-gray-300"
            }`}
            onClick={() => navigate(item.id)}
          >
            {item.label}
          </button>
        ))}

        {user ? (
          <Button variant="secondary" onClick={logout}>
            Logout
          </Button>
        ) : null}
      </nav>

      {/* Mobile Menu Toggle */}
      <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X /> : <Menu />}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute right-4 top-16 bg-white shadow-lg p-4 rounded-xl flex flex-col gap-3 w-44 md:hidden">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`px-4 py-2 rounded-lg transition ${
                activePage === item.id
                  ? "bg-black text-white"
                  : "bg-gray-200 text-black hover:bg-gray-300"
              }`}
              onClick={() => navigate(item.id)}
            >
              {item.label}
            </button>
          ))}

          {user ? (
            <Button variant="secondary" onClick={logout}>
              Logout
            </Button>
          ) : null}
        </div>
      )}
    </header>
  );
}
