import React from 'react';
import RecipeCard from './RecipeCard';
import './bf.css';
import Blt from './BLT.jpeg';
import cheese from './cheesesandwich.jpeg';
import avacado from './ava.jpeg';
import hummus from './hummus.jpeg';
import caser from './caser.jpeg';
import chickenBiryani from './biryani.jpeg';
import choleBhature from './choley-bh.jpeg';
import paneerTikka from './paneert.jpeg';
import { useNavigate } from 'react-router';
export const sandwichRecipes = [
  {
    id: 33,
    title: 'Classic BLT Sandwich',
    description: 'A classic sandwich with bacon, lettuce, and tomato.',
    image: Blt,
    ingredients: 
 ` 4 slices of bacon
 2 slices of bread
 Lettuce leaves
 2 tomato slices
 Mayonnaise`
    ,
    method: `1. Cook bacon until crispy.
2. Toast bread slices.
3. Layer bacon, lettuce, and tomato on one slice of bread.
4. Spread mayonnaise on the other slice and top the sandwich.
5. Slice and serve.`
  },
  {
    id: 34,
    title: 'Grilled Cheese Sandwich',
    description: 'A melty and gooey grilled cheese sandwich.',
    image: cheese,
    ingredients: `
2 slices of bread,
2 tablespoons of butter,
2 slices of cheese`
    ,
    method: `1. Butter two slices of bread.
2. Place cheese between the slices.
3. Grill on a pan over medium heat until the bread is golden brown and the cheese is melted.
4. Slice and serve.`
  },
  {
    id: 35,
    title: 'Turkey and Avocado Sandwich',
    description: 'A healthy sandwich with turkey and creamy avocado.',
    image: avacado,
    ingredients: 

` 1 ripe avocado
 2 slices of bread
 4 slices of turkey
 Lettuce leaves
 2 tomato slices
 Mustard or mayonnaise`
    ,
    method: `1. Spread avocado on one slice of bread.
2. Layer turkey slices, lettuce, and tomato.
3. Spread mustard or mayonnaise on the other slice of bread.
4. Assemble the sandwich and slice.`
  },
  {
    id: 36,
    title: 'Chicken Caesar Wrap',
    description: 'A wrap filled with chicken Caesar salad.',
    image: caser,
    ingredients: 
`1 chicken breast
2 tablespoons Caesar dressing
1 cup romaine lettuce
2 tablespoons Parmesan cheese
1 tortilla wrap`,
    method: `1. Cook and slice chicken breast.
2. Toss chicken with Caesar dressing, romaine lettuce, and Parmesan cheese.
3. Place the mixture in a tortilla wrap and roll it up.
4. Slice in half and serve.`
  },
  {
    id: 37,
    title: 'Veggie Hummus Sandwich',
    description: 'A refreshing sandwich with hummus and fresh veggies.',
    image: hummus,
    ingredients: 
`4 tablespoons hummus
2 slices of bread
1 cucumber, sliced
1 bell pepper, sliced
1 tomato, sliced
A handful of spinach
Salt and pepper`
    ,
    method: `1. Spread hummus on both slices of bread.
2. Layer with sliced cucumbers, bell peppers, tomatoes, and spinach.
3. Sprinkle with salt and pepper.
4. Assemble the sandwich and cut in half.`
  },
  {
    id: 38,
    title: 'Paneer Tikka',
    description: 'Marinated paneer cubes grilled to perfection.',
    image: paneerTikka,
    ingredients: 
` 200g paneer cubes
 1/2 cup yogurt
 1 teaspoon turmeric
 1 teaspoon cumin powder
 1 teaspoon coriander powder
 1 teaspoon chili powder`
    ,
    method: `1. Marinate paneer cubes with yogurt, turmeric, cumin, coriander, and chili powder for at least 1 hour.
2. Skewer the marinated paneer and grill or bake until charred.
3. Serve with mint chutney and onion rings.`
  },
  {
    id: 39,
    title: 'Chicken Biryani',
    description: 'Aromatic rice dish layered with spicy chicken and fried onions.',
    image: chickenBiryani,
    ingredients: 
`500g chicken, marinated with yogurt and spices
1 cup basmati rice
Saffron milk
Fried onions`
    ,
    method: `1. Marinate chicken with yogurt and spices.
2. Cook basmati rice until 70% done and set aside.
3. In a pot, layer marinated chicken and partially cooked rice.
4. Add saffron milk and fried onions between layers.
5. Cook on low heat until fully done and serve with raita.`
  },
  {
    id: 40,
    title: 'Chole Bhature',
    description: 'Spicy chickpea curry served with fluffy deep-fried bread.',
    image: choleBhature,
    ingredients: 
`1 cup chickpeas
1 onion, chopped
2 tomatoes, chopped
Spices (cumin, coriander, garam masala)
2 cups flour
1/2 cup yogurt
1/2 teaspoon baking powder`
    ,
    method: `1. Prepare chole (chickpea curry) with spices like cumin, coriander, and garam masala.
2. For bhature, prepare a dough with flour, yogurt, and a pinch of baking powder.
3. Roll out the dough into circles and deep fry until puffed and golden.
4. Serve hot with the chole and sliced onions.`
  }
];


const SandwichPage = () => {
  
  const navigate = useNavigate();
    return (
      <>
  <button id="bh" onClick={() => navigate('/')}>Back to home</button>

      <div className="app">
        <h1>sandwich Recipes</h1>
        <div className="recipes-container">
          {sandwichRecipes.map((recipe) => (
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

export default SandwichPage;
