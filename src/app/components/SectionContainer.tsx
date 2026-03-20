import React from "react";

type SectionContainerProps = {
  children: React.ReactNode;
  title?: string;
};

const SectionContainer = ({ children, title }: SectionContainerProps) => {
  return (
    <section
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "24px 16px",
      }}
    >
      {title && (
        <h2
          style={{
            marginBottom: "16px",
            fontSize: "28px",
            fontWeight: "bold",
          }}
        >
          {title}
        </h2>
      )}

      {children}
    </section>
  );
};

export default SectionContainer;