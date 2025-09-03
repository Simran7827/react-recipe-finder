import React from 'react';
import RecipeCard from './RecipeCard';
import './bf.css'; 
import buddha from './buddha.jpeg';
import pancake from './veganpancake.jpeg';
import burri from './burrito.jpg';
import smoothie from './smoothie.jpeg';
import chickpea from './chickpea.jpeg';
import chickpeaCurry from './choley.jpeg';
import stirFry from './stirfry.jpeg';
import sweetPotatoTacos from './sweetpat.jpeg';
import { useNavigate } from 'react-router';

export const veganRecipes = [
  {
    id: 41,
    title: 'Vegan Burrito',
    description: 'A hearty vegan burrito filled with beans, rice, and veggies.',
    image: burri,
    ingredients: `
  1 cup cooked rice
  1 cup cooked beans
  1 onion, diced
  1 bell pepper, diced
  2 cloves garlic, minced
  1 teaspoon cumin
  1 teaspoon paprika
  1 teaspoon chili powder
  Tortillas
  Salsa and guacamole`,
    method: `1. Cook rice and beans as per package instructions.
2. Sauté onions, bell peppers, and garlic in a pan.
3. Add cooked rice and beans to the pan.
4. Season with cumin, paprika, and chili powder.
5. Fill tortillas with the mixture, and roll them up.
6. Serve with salsa and guacamole.`
  },
  {
    id: 42,
    title: 'Vegan Buddha Bowl',
    description: 'A colorful bowl with quinoa, roasted veggies, and tahini dressing.',
    image: buddha,
    ingredients: `
  1 cup quinoa
  2 cups water
  1 sweet potato, diced
  1 cup broccoli florets
  1 cup carrots, sliced
  2 tablespoons tahini
  1 tablespoon lemon juice
  1 avocado, sliced
  Sesame seeds`,
    method: `1. Cook quinoa as per package instructions.
2. Roast vegetables like sweet potatoes, broccoli, and carrots.
3. Arrange quinoa, roasted veggies, and fresh greens in a bowl.
4. Drizzle with tahini dressing.
5. Top with avocado slices and sesame seeds.`
  },
  {
    id: 43,
    title: 'Vegan Pancakes',
    description: 'Fluffy and light vegan pancakes perfect for breakfast.',
    image: pancake,
    ingredients: `
  1 cup flour
  2 tablespoons sugar
  1 tablespoon baking powder
  1/4 teaspoon salt
  1 cup almond milk
  1 tablespoon apple cider vinegar
  1 teaspoon vanilla extract`,
    method: `1. Mix flour, sugar, baking powder, and salt in a bowl.
2. In another bowl, mix almond milk, apple cider vinegar, and vanilla extract.
3. Combine wet and dry ingredients until smooth.
4. Heat a non-stick pan and pour batter to form pancakes.
5. Cook until bubbles form, then flip and cook until golden brown.
6. Serve with maple syrup and fresh fruit.`
  },
  {
    id: 44,
    title: 'Vegan Chickpea Salad',
    description: 'A refreshing salad with chickpeas, cucumber, and tomatoes.',
    image: chickpea,
    ingredients: `
  1 can chickpeas, drained
  1 cucumber, diced
  1 tomato, diced
  1/4 red onion, diced
  2 tablespoons lemon juice
  2 tablespoons olive oil
  Salt and pepper
  Fresh herbs (parsley or cilantro)`,
    method: `1. Rinse and drain chickpeas.
2. Dice cucumber, tomatoes, and red onion.
3. Toss chickpeas and veggies in a bowl.
4. Add lemon juice, olive oil, salt, and pepper to taste.
5. Garnish with fresh herbs like parsley or cilantro.
6. Chill before serving.`
  },
  {
    id: 45,
    title: 'Vegan Smoothie',
    description: 'A creamy and nutritious smoothie made with almond milk and fruits.',
    image: smoothie,
    ingredients: `
  2 bananas
  1 cup mixed berries
  1 cup almond milk
  A handful of spinach or kale (optional)
  Maple syrup or agave nectar (to taste)`,
    method: `1. Blend together bananas, berries, and almond milk until smooth.
2. Add a handful of spinach or kale if desired.
3. Sweeten with a bit of maple syrup or agave nectar.
4. Pour into glasses and serve immediately.`
  },
  {
    id: 46,
    title: 'Vegan Chickpea Curry',
    description: 'A hearty curry made with chickpeas and coconut milk.',
    image: chickpeaCurry,
    ingredients: `
  1 tablespoon oil
  1 teaspoon cumin seeds
  1 onion, chopped
  2 cloves garlic, minced
  1 tablespoon ginger, minced
  1 teaspoon turmeric
  1 teaspoon ground coriander
  1 teaspoon garam masala
  1 can diced tomatoes
  1 can chickpeas, drained
  1 can coconut milk
  Fresh coriander (for garnish)`,
    method: `1. Heat oil in a pot, add cumin seeds and chopped onions.
2. Sauté until golden, then add garlic, ginger, and spices like turmeric, coriander, and garam masala.
3. Add chopped tomatoes and cook until soft.
4. Add chickpeas and coconut milk, then simmer for 20 minutes.
5. Garnish with fresh coriander and serve with rice or naan.`
  },
  {
    id: 47,
    title: 'Vegan Stir-Fry',
    description: 'A colorful stir-fry with tofu and vegetables.',
    image: stirFry,
    ingredients: `
  1 block tofu
  pressed and cubed
  2 tablespoons soy sauce
  1 teaspoon grated ginger
  2 cloves garlic, minced
  1 bell pepper, sliced
  1 cup broccoli florets
  1 cup carrots, sliced
  2 tablespoons soy sauce
  1 tablespoon rice vinegar
  1 teaspoon maple syrup
  Cooked rice or noodles`,
    method: `1. Press and cube tofu, then marinate with soy sauce, ginger, and garlic.
2. Heat oil in a wok, add tofu, and stir-fry until golden. Set aside.
3. In the same wok, add vegetables like bell peppers, broccoli, and carrots.
4. Stir-fry until tender but still crisp, then add the tofu back in.
5. Toss with a sauce made from soy sauce, rice vinegar, and a touch of maple syrup.
6. Serve over steamed rice or noodles.`
  },
  {
    id: 48,
    title: 'Vegan Sweet Potato Tacos',
    description: 'Flavorful tacos filled with roasted sweet potatoes, black beans, and avocado.',
    image: sweetPotatoTacos,
    ingredients: `
  2 sweet potatoes, peeled and diced
  1 tablespoon olive oil
  1 teaspoon cumin
  1 teaspoon chili powder
  Tortillas
  1 can black beans, drained
  1 avocado, sliced
  Shredded lettuce
  Salsa
  Lime wedges`,
    method: `1. Preheat oven to 400°F (200°C). Peel and dice sweet potatoes, then toss with olive oil, cumin, and chili powder.
2. Spread the sweet potatoes on a baking sheet and roast for 25-30 minutes until tender and slightly crispy.
3. Warm tortillas on a skillet, then fill them with roasted sweet potatoes, black beans, and sliced avocado.
4. Add toppings like shredded lettuce, salsa, and a squeeze of lime.
5. Serve with a side of guacamole or vegan sour cream.`
  }
];

const VeganPage = () => {
  const navigate = useNavigate();
  return (
    <>
  <button id="bh" onClick={() => navigate('/')}>Back to home</button>

    <div className="app">
      <h1>Vegan Recipes</h1>
      <div className="recipes-container">
        {veganRecipes.map((recipe) => (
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
    </div></>
  );
};

export default VeganPage;
