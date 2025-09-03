import React from 'react';
import RecipeCard from './RecipeCard';
import './bf.css';
import lamp from './lamp.jpeg';
import beef from './beef.jpeg';
import pasta from './alfredopasta.jpeg';
import burger from './burger.jpeg';
import BBQ from './BBq.jpeg';
import tandooriChicken from './tandoori.jpeg';
import butterChicken from './butter-ch.jpeg';
import muttonBiryani from './biryani.jpeg'
import { useNavigate} from 'react-router-dom';

export const meatRecipes = [ 
  {
    id: 25,
    title: 'Classic Beef Burger',
    description: 'Juicy beef burgers topped with cheese, lettuce, and tomato.',
    image: burger,
    ingredients: `
  Ground beef
  Salt, Pepper 
  Burger buns
  Cheese, Lettuce 
  Tomato, Condiments`,
    method: `1. Form ground beef into patties.
2. Season with salt and pepper.
3. Cook patties on a grill or pan until desired doneness.
4. Toast burger buns and assemble with cheese, lettuce, tomato, and condiments.
5. Serve with fries.`
  },
  {
    id: 26,
    title: 'Chicken Alfredo Pasta',
    description: 'Creamy Alfredo sauce with tender chicken pieces over pasta.',
    image: pasta,
    ingredients: `
  Pasta 
  Chicken breast 
  Butter, Cream 
  Parmesan cheese 
  Parsley`,
    method: `1. Cook pasta according to package instructions.
2. Sauté chicken breast pieces in a pan until cooked through.
3. Prepare Alfredo sauce with butter, cream, and Parmesan cheese.
4. Toss cooked pasta and chicken in the sauce.
5. Garnish with parsley and serve.`
  },
  {
    id: 27,
    title: 'Beef Stroganoff',
    description: 'Tender strips of beef in a creamy mushroom sauce.',
    image: beef,
    ingredients: `
  Beef strips,
  Onions
  Mushrooms 
  Beef broth 
  Sour cream`,
  method: `1. Sauté beef strips in a pan until browned.
2. Remove beef and cook onions and mushrooms in the same pan.
3. Add beef back to the pan and stir in beef broth and sour cream.
4. Simmer until the sauce thickens.
5. Serve over egg noodles or rice.`
  },
  {
    id: 28,
    title: 'Spicy BBQ Chicken Wings',
    description: 'Crispy chicken wings coated in a spicy barbecue sauce.',
    image: BBQ,
    ingredients: `
  Chicken wings,
  Olive oil,
  Seasonings,
  Spicy barbecue sauce,
  Ranch dressing`,
    method: `1. Preheat oven to 400°F (200°C).
2. Toss chicken wings with olive oil and seasonings.
3. Bake wings on a rack until crispy and cooked through.
4. Toss in spicy barbecue sauce and serve with ranch dressing.`
  },
  {
    id: 29,
    title: 'Lamb Chops with Rosemary',
    description: 'Grilled lamb chops seasoned with rosemary and garlic.',
    image: lamp,
    ingredients: `Lamb chops, Olive oil, Rosemary, Garlic, Salt, Pepper`,
    method: `1. Marinate lamb chops with olive oil, rosemary, garlic, salt, and pepper.
2. Grill lamb chops over medium-high heat to desired doneness.
3. Let rest before serving.
4. Serve with roasted vegetables or a fresh salad.`
  },
  {
    id: 30,
    title: 'Butter Chicken',
    description: 'Rich and creamy tomato-based curry with tender chicken pieces.',
    image: butterChicken,
    ingredients: `Chicken pieces, Yogurt, Ginger, Garlic, Spices (cumin, coriander, garam masala), Butter, Onions, Tomatoes, Cream, Fresh coriander, Naan or rice`,
    method: `1. Marinate chicken pieces in yogurt, ginger, garlic, and spices.
2. Cook the marinated chicken in a pan until partially done.
3. In the same pan, add butter, onions, and tomatoes, cooking until soft.
4. Blend the mixture into a smooth sauce, then add cream and cooked chicken.
5. Simmer until the chicken is tender and the sauce is rich.
6. Garnish with fresh coriander and serve with naan or rice.`
  },
  {
    id: 31,
    title: 'Tandoori Chicken',
    description: 'Spicy and flavorful grilled chicken marinated in yogurt and spices.',
    image: tandooriChicken,
    ingredients: `
  Chicken pieces,
  Yogurt
  Lemon juice, 
  Garlic, Ginger 
  Spices (turmeric, cumin, chili powder)`,
    method: `1. Marinate chicken pieces in yogurt, lemon juice, garlic, ginger, and spices like turmeric, cumin, and chili powder.
2. Let the chicken marinate for at least 2 hours or overnight for best results.
3. Preheat the grill or oven to high heat.
4. Cook the chicken on the grill or in the oven until fully cooked and slightly charred.
5. Brush with butter and serve hot with mint chutney and onion rings.`
  },
  {
    id: 32,
    title: 'Mutton Biryani',
    description: 'Aromatic and flavorful rice dish with tender mutton pieces.',
    image: muttonBiryani,
    ingredients: `
  Mutton
  Yogurt
  Ginger-garlic paste
  Basmati rice
  Saffron
  Fried onions
  Ghee
  Spices (bay leaf, cloves, cardamom)`,
    method: `1. Marinate mutton with yogurt, ginger-garlic paste, and spices for at least 2 hours.
2. Cook basmati rice until 70% done and set aside.
3. In a large pot, cook the marinated mutton until tender.
4. Layer the mutton and rice in the pot, adding saffron-infused milk, fried onions, and ghee between layers.
5. Seal the pot with dough and cook on low heat (dum) for 20-30 minutes.
6. Serve hot with raita and salad.`
  },
];


const MeatPage = () => {
  const navigate = useNavigate();
  return (
    <>
  <button id="bh" onClick={() => navigate('/')}>Back to home</button>

    <div className="app">

      <h1>Meat Recipes</h1>
      <div className="recipes-container">
      {meatRecipes.map((recipe) => (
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
}

export default MeatPage;
