import React from "react";

type CardWrapperProps = {
  children: React.ReactNode;
};

const CardWrapper = ({ children }: CardWrapperProps) => {
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: "16px",
        padding: "16px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      }}
    >
      {children}
    </div>
  );
};

export default CardWrapper;