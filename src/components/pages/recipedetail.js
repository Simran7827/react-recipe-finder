import React from 'react';
import './recipedetail.css'
import { useNavigate, useParams } from 'react-router-dom';
import { veganRecipes } from './vegan';
import { recipes } from './bf';
import { chocolateRecipes } from './choco';
import { sandwichRecipes } from './sandwich';
import { meatRecipes } from './meat';
import { dessertRecipes } from './dessert';

const RecipeDetail = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
 
  const allRecipes = [
    ...recipes,
    ...veganRecipes,
    ...chocolateRecipes,
    ...sandwichRecipes,
    ...meatRecipes,
    ...dessertRecipes
  ];

 

  const recipe = allRecipes.find((recipe) => recipe.id === parseInt(id, 10));


  if (!recipe) {
    return <div>Recipe not found</div>;
  }

  return (
    <>
  <button onClick={() => navigate('/')} id="bh">Back to home</button>
  

    <div className="recipe-detail">
      <img
        src={recipe.image}
        alt={recipe.title}
        className="recipe-detail-image"
      />
      <h2>{recipe.title}</h2>
      <p >{recipe.description}</p>
      <h3>Ingredient</h3>
      <pre>{recipe.ingredients}</pre>
      <h3>Method:</h3>
      <pre>{recipe.method}</pre>
    </div>
    </>
  );
};

export default RecipeDetail;
