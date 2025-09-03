import React from 'react';
import RecipeCard from './RecipeCard';
import './bf.css';
import chcochip from './chocochip.jpeg';
import fondue from './chocolatef.jpeg';
import chocolava from './chocolava.jpeg';
import chocomousse from './chocomousse.jpeg';
import chocobrowie from './chocobrowie.jpeg';
import chocolateBark from './bark.jpeg';
import chocolateCupcakes from './cupcake.jpeg';
import chocolateTruffles from './truffle.jpeg';
import { useNavigate } from 'react-router-dom';

export const chocolateRecipes = [
  {
    id: 9,
    title: 'Chocolate Chip Cookies',
    description: 'Classic chocolate chip cookies with gooey chocolate chunks.',
    image: chcochip,
    ingredients: `
  1 cup butter
  1 cup granulated sugar
  1 cup brown sugar
  2 eggs
  1 teaspoon vanilla extract
  3 cups all-purpose flour
  1 teaspoon baking soda
  1/2 teaspoon salt
  1 cup chocolate chips
    `,
    method: `1. Preheat oven to 350°F (175°C).
2. Cream butter and sugars together.
3. Add eggs and vanilla extract, mixing well.
4. Combine flour, baking soda, and salt, then gradually add to the butter mixture.
5. Fold in chocolate chips.
6. Scoop dough onto baking sheets and bake for 10-12 minutes.
7. Cool on wire racks.`
  },
  {
    id: 10,
    title: 'Chocolate Lava Cake',
    description: 'Decadent chocolate cakes with a gooey molten center.',
    image: chocolava,
    ingredients: `
  1/2 cup butter
  4 ounces chocolate (semisweet or bittersweet)
  2 large eggs
  2 large egg yolks
  1/4 cup granulated sugar
  1/4 cup all-purpose flour
    `,
    method: `1. Preheat oven to 425°F (220°C).
2. Melt butter and chocolate together.
3. Whisk in eggs and sugar until smooth.
4. Stir in flour until just combined.
5. Pour batter into greased ramekins.
6. Bake for 12-14 minutes until edges are set but centers are still soft.
7. Let cool for 1 minute before inverting onto plates.`
  },
  {
    id: 11,
    title: 'Chocolate Mousse',
    description: 'Rich and creamy chocolate mousse with a light texture.',
    image: chocomousse,
    ingredients: `
  6 ounces chocolate (semisweet or bittersweet)
  1 cup heavy cream
    `,
    method: `1. Melt chocolate and let it cool slightly.
2. Whip cream until soft peaks form.
3. Fold melted chocolate into whipped cream.
4. Spoon mixture into serving glasses.
5. Chill in the refrigerator for at least 1 hour.
6. Garnish with chocolate shavings or berries.`
  },
  {
    id: 12,
    title: 'Chocolate Brownies',
    description: 'Fudgy and chewy chocolate brownies with a rich flavor.',
    image: chocobrowie,
    ingredients: `
  1/2 cup butter
  1 cup granulated sugar
  2 large eggs
  1 teaspoon vanilla extract
  1/3 cup cocoa powder
  1/2 cup all-purpose flour
  1/4 teaspoon salt
    `,
    method: `1. Preheat oven to 350°F (175°C).
2. Melt butter and mix with sugar.
3. Add eggs and vanilla extract, mixing well.
4. Stir in cocoa powder, flour, and salt until combined.
5. Pour batter into a greased pan and bake for 20-25 minutes.
6. Let cool before cutting into squares.`
  },
  {
    id: 13,
    title: 'Chocolate Fondue',
    description: 'Creamy chocolate fondue for dipping fruits, marshmallows, and more.',
    image: fondue,
    ingredients: `
  8 ounces chocolate (semisweet or bittersweet)
  1 cup heavy cream
    `,
    method: `1. Melt chocolate with cream in a heatproof bowl over simmering water.
2. Stir until smooth and creamy.
3. Transfer to a fondue pot and keep warm.
4. Dip fruits, marshmallows, and other dippables into the fondue using skewers.
5. Enjoy!`
  },
  {
    id: 14,
    title: 'Chocolate Truffles',
    description: 'Rich and creamy chocolate balls coated with cocoa powder or nuts.',
    image: chocolateTruffles,
    ingredients: `
  1 cup heavy cream
  8 ounces chocolate (semisweet or bittersweet)
  Cocoa powder
  crushed nuts, or sprinkles for coating
    `,
    method: `1. Heat cream and pour over chopped chocolate.
2. Let sit for a few minutes, then stir until smooth.
3. Chill until firm, then roll into small balls.
4. Coat with cocoa powder, crushed nuts, or sprinkles.
5. Store in the refrigerator until ready to serve.`
  },
  {
    id: 15,
    title: 'Chocolate Bark',
    description: 'Simple treat made with melted chocolate and various toppings.',
    image: chocolateBark,
    ingredients: `
  12 ounces chocolate (semisweet or bittersweet)
  Various toppings: nuts, dried fruit, sea salt
    `,
    method: `1. Melt chocolate and spread onto a baking sheet lined with parchment paper.
2. Sprinkle with toppings like nuts, dried fruit, or sea salt.
3. Chill until set and break into pieces.
4. Store in an airtight container.`
  },
  {
    id: 16,
    title: 'Chocolate Cupcakes',
    description: 'Individual chocolate cakes topped with frosting.',
    image: chocolateCupcakes,
    ingredients: `
  1 cup all-purpose flour
  1/2 cup cocoa powder
  1 cup granulated sugar
  1 1/2 teaspoons baking powder
  1/2 teaspoon baking soda
  1/4 teaspoon salt
  1/2 cup milk
  1/4 cup vegetable oil
  1 large egg
  1 teaspoon vanilla extract
    `,
    method: `1. Preheat oven to 350°F (175°C) and line muffin tin with cupcake liners.
2. Mix flour, cocoa powder, sugar, baking powder, and baking soda.
3. Combine eggs, milk, vegetable oil, and vanilla extract.
4. Mix wet and dry ingredients together and fill cupcake liners.
5. Bake for 18-20 minutes and let cool before frosting.`
  }
];

const ChocolatePage = () => {
  const navigate = useNavigate();
  return (
    <>
  <button id="bh" onClick={() => navigate('/')}>Back to home</button>

    <div className="app">
      <h1>Chocolate</h1>
      <div className="recipes-container">
        {chocolateRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            id={recipe.id}
            title={recipe.title}
            description={recipe.description}
            image={recipe.image}
            ingredients={recipe.ingredients} // Pass the ingredients prop
          />
        ))}
      </div>
    </div>
    </>
  );
}

export default ChocolatePage;

