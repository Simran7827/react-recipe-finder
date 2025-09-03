import React from "react";
import PageLayout from "./pagelayout";
import { useNavigate } from "react-router-dom";


const JoinCommunity = () => {
    const navigate = useNavigate();
  return (
    <PageLayout
      title="Join Our Culinary Community"
      image="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
    >
      <p>
        Welcome to a vibrant community of food lovers, home cooks, and aspiring chefs!  
        Share your favorite recipes, discover new cuisines, and connect with people who share the same passion for cooking.  
        Together, let’s celebrate the joy of creating delicious meals and making memories around the table.  
      </p>
       <button id="bh" onClick={() => navigate(-1)}> 🔙 Back</button>
    </PageLayout>
  );
};

export default JoinCommunity;
