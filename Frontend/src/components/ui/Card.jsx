import React from "react";

export default function Card({ children, className }) {
  return (
    <div
      className={
        "rounded-xl shadow-sm bg-white border border-gray-200 " +
        (className || "")
      }
    >
      {children}
    </div>
  );
}
