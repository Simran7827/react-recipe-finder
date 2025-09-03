import React from "react";
import PageLayout from "./pagelayout";
import { useNavigate } from "react-router-dom";


const CookingChallenge = () => {
    const navigate = useNavigate()
  return (
    <PageLayout
      title="Take the Cooking Challenge"
      image="https://images.unsplash.com/photo-1504754524776-8f4f37790ca0"
    >
      <p>
        Ready to test your cooking skills? Join our exciting cooking challenges and bring out the chef in you!  
        From recreating classic dishes to experimenting with limited ingredients, each challenge is designed to boost your creativity in the kitchen.  
        Compete with friends or set personal milestones — and don’t forget to share your success stories with the community.  
      </p>
       <button id="bh" onClick={() => navigate(-1)}> 🔙 Back</button>
    </PageLayout>
  );
};

export default CookingChallenge;
