import React from "react";
import "./PageLayout.css";

const PageLayout = ({ title, image, children }) => {
  return (
    <div className="page-layout">
      <div
        className="page-banner"
        style={{ backgroundImage: `url(${image})` }}
      >
        <h1>{title}</h1>
      </div>
      <div className="page-content">
        {children}
      </div>
    </div>
  );
};

export default PageLayout;
