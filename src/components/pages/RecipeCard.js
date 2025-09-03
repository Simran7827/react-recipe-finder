import React from 'react';
import { useNavigate } from 'react-router-dom';
import './recipeCard.css';

const RecipeCard = ({ id, title, description, image }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/recipe/${id}`);
  };

  return (
    <>
    <div className="recipe-card" onClick={handleClick}>
      <img src={image} alt={title} className="recipe-image" />
      <h2 className="recipe-title">{title}</h2>
      <p className="recipe-description">{description}</p>
      
    
    </div>
    </>
  );
};

export default RecipeCard;


