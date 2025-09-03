import React from "react";
import PageLayout from "./pagelayout";
import { useNavigate } from "react-router-dom";

const CookWithWhatYouHave = () => {
    const navigate = useNavigate();
  return (
    <PageLayout
      title="Cook With What You Have"
      image="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
    >
      <p>
        Running out of ideas but have a few ingredients at home? We’ve got you covered!  
        Simply pick what’s already in your kitchen, and we’ll suggest quick and tasty recipes you can make right away.  
        No need for last-minute grocery runs — turn simple ingredients into extraordinary meals.  
      </p>
       <button id="bh" onClick={() => navigate(-1)}> 🔙 Back</button>
    </PageLayout>
  );
};

export default CookWithWhatYouHave;
