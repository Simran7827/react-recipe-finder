import React from 'react';
import RecipeCard from './RecipeCard';
import './bf.css';
import pana from './pc.jpeg';
import tiramisu from './tiramisu.jpeg';
import cheesecake from './cheesecake.jpeg';
import apple from './applepie.jpeg';
import choco from './chocolava.jpeg';
import rasMalai from './rasmalai.jpeg';
import gulabJamun from './gulab.jpeg';
import gajarHalwa from './halwa.jpeg'
import { useNavigate } from 'react-router';

export const dessertRecipes = [
  {
    id: 17,
    title: 'Tiramisu',
    description: 'A classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cheese.',
    image: tiramisu,
    ingredients: `
  Strong coffee
  Egg yolks
  Sugar
  Mascarpone cheese
  Ladyfingers
  Cocoa powder`,
    method: `1. Brew strong coffee and let it cool.
2. Whisk egg yolks and sugar until creamy.
3. Fold in mascarpone cheese.
4. Dip ladyfingers in coffee and layer in a dish.
5. Spread mascarpone mixture over ladyfingers.
6. Repeat layers and refrigerate for at least 4 hours.
7. Dust with cocoa powder before serving.`
  },
  {
    id: 18,
    title: 'Cheesecake',
    description: 'A rich and creamy cheesecake with a graham cracker crust.',
    image: cheesecake,
    ingredients: `
  Graham cracker crumbs
  Melted butter
  Cream cheese
  Sugar
  Eggs
  Vanilla extract`,
    method: `1. Preheat oven to 325°F (160°C).
2. Mix graham cracker crumbs with melted butter and press into the bottom of a pan.
3. Beat cream cheese until smooth, then add sugar, eggs, and vanilla extract.
4. Pour mixture over crust and bake for 50-60 minutes.
5. Let cool completely and chill in the refrigerator.
6. Top with fruit or chocolate sauce if desired.`
  },
  {
    id: 19,
    title: 'Apple Pie',
    description: 'A classic dessert with a flaky crust and spiced apple filling.',
    image: apple,
    ingredients: `
 Pie dough
 Apples
 Sugar
 Cinnamon
 Lemon juice`,
    method: `1. Preheat oven to 425°F (220°C).
2. Roll out pie dough and place in a pie dish.
3. Toss sliced apples with sugar, cinnamon, and lemon juice.
4. Fill pie crust with apple mixture and top with a second crust.
5. Bake for 45-50 minutes until crust is golden and filling is bubbly.
6. Cool before serving.`
  },
  {
    id: 20,
    title: 'Chocolate volcano Cake',
    description: 'Decadent chocolate cakes with a gooey molten center.',
    image: choco,
    ingredients: `
  Butter
  Chocolate
  Eggs
  Sugar
  Flour`,
    method: `1. Preheat oven to 425°F (220°C).
2. Melt butter and chocolate together.
3. Whisk in eggs and sugar until smooth.
4. Stir in flour until just combined.
5. Pour batter into greased ramekins.
6. Bake for 12-14 minutes until edges are set but centers are still soft.
7. Let cool for 1 minute before inverting onto plates.`
  },
  {
    id: 21,
    title: 'Panna Cotta',
    description: 'A creamy Italian dessert made with sweetened cream and gelatin.',
    image: pana,
    ingredients: `
  Cream
  Sugar
  Vanilla extract
  Gelatin
  Fresh berries or berry sauce`,
    method: `1. Heat cream and sugar in a saucepan until sugar dissolves.
2. Stir in vanilla extract and gelatin until dissolved.
3. Pour mixture into ramekins and refrigerate for at least 4 hours.
4. Serve with fresh berries or a berry sauce.`
  },
  {
    id: 22,
    title: 'Ras Malai',
    description: 'Soft paneer discs soaked in sweet, flavored milk with cardamom.',
    image: rasMalai,
    ingredients: `
  Paneer
  Milk 
  Cardamom 
  Saffron
  Nuts (pistachios, almonds)
    `,
    method: `1. Make paneer and form into small, flat discs.
2. Prepare a milk syrup by simmering milk with cardamom and saffron.
3. Cook the paneer discs in the milk syrup until they absorb the flavors.
4. Chill in the refrigerator for a few hours.
5. Garnish with chopped nuts like pistachios or almonds before serving.`
  },
  {
    id: 23,
    title: 'Gajar ka Halwa',
    description: 'Sweet carrot pudding cooked with milk, sugar, and nuts.',
    image: gajarHalwa,
    ingredients: `
  Carrots
  Ghee
  Milk
  Sugar
  Nuts and dry fruits`,
   method: `1. Grate carrots and cook in a pan with ghee until tender.
2. Add milk and continue cooking until the mixture thickens.
3. Stir in sugar and cook for a few more minutes.
4. Garnish with chopped nuts and dry fruits.
5. Serve warm or at room temperature.`
  },
  {
    id: 24,
    title: 'Gulab Jamun',
    description: 'Soft milk-based balls soaked in a fragrant sugar syrup.',
    image: gulabJamun,
    ingredients: `
  Khoya
  Flour
  Baking powder
  Ghee
  Sugar
  Cardamom
  Rose water`,
    method: `1. Make dough from khoya, flour, and a pinch of baking powder.
2. Shape the dough into small balls.
3. Deep fry the balls in ghee until golden brown.
4. Prepare sugar syrup flavored with cardamom and rose water.
5. Soak the fried balls in the warm syrup for a few hours.
6. Serve warm or at room temperature.`
  }
];


const DessertPage = () => {
  const navigate = useNavigate();
  return (
    <>
  <button id="bh" onClick={() => navigate('/')}>Back to home</button>

    <div className="app">
      <h1>Dessert </h1>
      <div className="recipes-container">
      {dessertRecipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          id={recipe.id} 
          title={recipe.title}
          description={recipe.description}
          image={recipe.image}
        />
        ))}
      </div>
    </div>
    </>
  );
}

export default DessertPage;
