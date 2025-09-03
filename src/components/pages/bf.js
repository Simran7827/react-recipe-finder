import React from 'react';
import RecipeCard from './RecipeCard';
import './bf.css';
import french from './frenchToast.jpg';
import omelette from './omlete.jpg';
import smoothy from './smoothie.jpg';
import toast from './avacado.jpg';
import pancake from './pancake.jpg';
import alooParatha from './aloo.jpeg';
import poha from './poha.jpeg';
import masalaDosa from './masalaDosa.jpg'
import { useNavigate } from 'react-router';

export const recipes = [
  {
    id: 1,
    title: 'Pancakes',
    description: 'Fluffy pancakes with syrup and butter.',
    image: pancake,
    ingredients: `
  1 cup flour
  2 tablespoons sugar
  2 teaspoons baking powder
  1 cup milk
  1 egg
  2 tablespoons melted butter
  Syrup and butter for serving
    `,
    method: `1. Mix flour, sugar, and baking powder in a bowl.
      2. In another bowl, whisk milk, eggs, and melted butter.
      3. Combine wet and dry ingredients and stir until smooth.
      4. Heat a pan and pour batter to form pancakes.
      5. Cook until bubbles form, then flip and cook until golden brown.
      6. Serve with syrup and butter.`
  },
  {
    id: 2,
    title: 'Omelette',
    description: 'Cheese and veggie omelette.',
    image: omelette,
    ingredients: `
  3 eggs
  Salt and pepper to taste
  1 tablespoon butter
  1/4 cup shredded cheese
  Your choice of veggies (e.g., bell peppers, onions, tomatoes)
    `,
    method: `1. Whisk eggs with salt and pepper.
      2. Heat a pan and add butter.
      3. Pour in the eggs and cook until they start to set.
      4. Add cheese and your choice of veggies.
      5. Fold the omelette in half and cook until cheese is melted.
      6. Serve hot.`
  },
  {
    id: 3,
    title: 'Smoothie Bowl',
    description: 'Healthy smoothie with fresh fruits and nuts.',
    image: smoothy,
    ingredients: `
  1 cup frozen fruits (e.g., berries, mango)
  1/2 cup yogurt
  1 tablespoon honey
  Fresh fruits for topping
  Granola for topping
  Nuts for topping
    `,
    method: `1. Blend frozen fruits, yogurt, and a bit of honey until smooth.
      2. Pour into a bowl.
      3. Top with fresh fruits, granola, and nuts.
      4. Serve immediately.`
  },
  {
    id: 4,
    title: 'French Toast',
    description: 'Crispy french toast with honey and berries.',
    image: french,
    ingredients: `
  2 eggs
  1/2 cup milk
  1 teaspoon vanilla extract
  1/2 teaspoon cinnamon
  4 slices of bread
  Butter for cooking
  Honey and fresh berries for serving
    `,
    method: `1. Whisk eggs, milk, vanilla, and cinnamon together.
      2. Dip slices of bread in the egg mixture.
      3. Heat a pan and add butter.
      4. Cook bread slices until golden brown on both sides.
      5. Serve with honey and fresh berries.`
  },
  {
    id: 5,
    title: 'Avocado Toast',
    description: 'Smashed avocado on whole-grain toast.',
    image: toast,
    ingredients: `
  2 slices of whole-grain bread
  1 ripe avocado
  Salt and pepper to taste
  Optional toppings: cherry tomatoes, poached egg
    `,
    method: `1. Toast slices of whole-grain bread.
      2. Mash ripe avocado with a fork.
      3. Spread mashed avocado on toasted bread.
      4. Season with salt, pepper, and optional toppings like cherry tomatoes or a poached egg.
      5. Serve immediately.`
  },
  {
    id: 6,
    title: 'Aloo Paratha',
    description: 'Stuffed paratha with spiced potato filling.',
    image: alooParatha,
    ingredients: `
  2 large potatoes
  1 teaspoon cumin seeds
  1 teaspoon coriander powder
  1 teaspoon chili powder
  2 cups wheat flour
  Water (for dough)
  Salt to taste
  Ghee or oil for cooking
    `,
    method: `1. Boil and mash potatoes, then mix with cumin seeds, coriander powder, and chili powder.
      2. Prepare dough by mixing wheat flour with water and a pinch of salt.
      3. Roll out a small ball of dough, add potato filling, and seal it.
      4. Roll out the filled dough into a flat disc.
      5. Cook on a hot griddle with ghee until both sides are golden brown.
      6. Serve hot with yogurt and pickle.`
  },
  {
    id: 7,
    title: 'Masala Dosa',
    description: 'Crispy dosa with a spicy potato filling.',
    image: masalaDosa,
    ingredients: `
  1 cup rice
  1/4 cup urad dal
  1/2 teaspoon mustard seeds
  1/2 teaspoon cumin seeds
  1/2 teaspoon turmeric powder
  1 cup mashed potatoes
  1/4 cup curry leaves
  Salt to taste
  Oil for cooking
  Coconut chutney and sambar for serving
    `,
    method: `1. Soak rice and urad dal for a few hours, then grind to make a batter.
      2. Ferment the batter overnight.
      3. Prepare the filling by sautéing mustard seeds, curry leaves, and spiced mashed potatoes.
      4. Heat a tawa, spread the batter thinly to form a dosa, and cook until crispy.
      5. Add the potato filling and fold the dosa.
      6. Serve with coconut chutney and sambar.`
  },
  {
    id: 8,
    title: 'Poha',
    description: 'Flattened rice cooked with spices, onions, and peanuts.',
    image: poha,
    ingredients: `
  1 cup poha (flattened rice)
  1/4 cup peanuts
  1 onion, chopped
  2 green chilies, chopped
  1/2 teaspoon mustard seeds
  1/2 teaspoon turmeric powder
  Salt to taste
  Fresh coriander leaves for garnish
  Lemon juice for garnish
  Sev (optional)
    `,
    method: `1. Rinse poha in water and drain it.
      2. Heat oil in a pan, add mustard seeds, curry leaves, and green chilies.
      3. Sauté onions until golden, then add peanuts and turmeric powder.
      4. Add the soaked poha and mix well with the spices.
      5. Cook for a few minutes, garnish with coriander leaves and lemon juice.
      6. Serve hot with a sprinkle of sev on top.`
  }
];

const BF = () => {
  const navigate = useNavigate();
  return (
    <>
  <button id="bh" onClick={() => navigate('/')}>Back to home</button>

    <div className="app">
      <h1>Breakfast</h1>
      <div className="recipes-container">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            id={recipe.id}  
            title={recipe.title}
            description={recipe.description}
            image={recipe.image}
            ingredients={recipe.ingredients} 
          />
        ))}
      </div>
    
    </div>
    </>
  );
};

export default BF;
