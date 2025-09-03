import React from "react";
import PageLayout from "./pagelayout";
import { useNavigate } from "react-router-dom";

const FindTaste = () => {
    const navigate = useNavigate();
  return (
    <PageLayout
      title="Find Your Taste"
      image="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
    >
      <p>
        Unsure about what to cook today? Let us help you discover your unique taste profile.  
        Whether you love spicy street food, comforting home-style meals, or sweet indulgences,  
        our curated recipes are designed to match your mood and cravings.  
        Explore flavors that speak to your heart and create dishes that feel like “you.”  
      </p>
       <button id="bh" onClick={() => navigate(-1)}> 🔙 Back</button>
    </PageLayout>
  );
};

export default FindTaste;
