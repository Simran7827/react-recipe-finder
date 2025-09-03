import React from "react";
import coverart from  './assets/coverart.png'
import breakfast from './assets/breakfast.png'
import chocolate from './assets/chocolate.png'
import dessert from './assets/dessert.png'
import sandwich from './assets/sandwich.png'
import vegan from './assets/vegan.png'
import meat from './assets/meat.png'
import chef from './assets/chef.png'
import ladka from './assets/ladka.png'
import ladki1 from './assets/ladki-1.png'
import ladki2 from './assets/ladki-2.png'
import './main.css'
import rating from './assets/rating.png'
import fb from './assets/fb.png';
import instagram from './assets/Instagram.png';
import twitter from './assets/TwitterX.png'
import { Link,Outlet } from "react-router-dom";
import { recipes } from "./pages/bf";
import { veganRecipes } from "./pages/vegan";
import { dessertRecipes } from "./pages/dessert";
import { meatRecipes } from "./pages/meat";
import { chocolateRecipes } from "./pages/choco";
import { sandwichRecipes } from "./pages/sandwich";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Main() {
  const allRecipes = [
    ...recipes,
    ...veganRecipes,
    ...chocolateRecipes,
    ...sandwichRecipes,
    ...meatRecipes,
    ...dessertRecipes
  ];
   const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const filteredRecipes = allRecipes.filter(recipe =>
    recipe.title.toLowerCase().includes(searchTerm.toLowerCase())
  ); return(
        <>
        <div class="main">
        <div class="box1">
        <img id="one" src={coverart} ></img>    
        <div id="cook"  >
        <h1 >COOKED</h1>
        <h3>&nbsp;Cooking.Made.Easy</h3>
        <input   type="text"
        placeholder="🔍 Search for a dish or a cuisine"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}/>
        <p id="sr">
        {searchTerm && filteredRecipes.length > 0 && (
          filteredRecipes.map((recipe) => (
            <Link key={recipe.title} to={`recipe/${recipe.id}`}>
             <p>{recipe.title}</p>
            </Link>
            
          ))
        )}
        </p>
        </div>  
        </div>
    
     
       
    
      
       <div id="two">
  <Link to="/breakfast">
    <img id='bf' src={breakfast} alt="Breakfast" />
  </Link>
      <Link to="/vegan">
        <img id='bf' src={vegan} alt="Vegan" />
      </Link>
      <Link to="/meat">
        <img id='bf' src={meat} alt="Meat" />
      </Link>
      <Link to="/dessert">
        <img id='bf' src={dessert} alt="Dessert" />
      </Link>
      <Link to="/sandwich">
        <img id='bf' src={sandwich} alt="Sandwich" />
      </Link>
      <Link to="/chocolate">
        <img id='bf' src={chocolate} alt="Chocolate" />
      </Link>
    </div>
        <div class="three">
        <div id="inner-3">
        <div id="pink">
        <h4>Diverse Cuisine</h4>
        <h5>Discover recipes from<br></br>
           around the globe and <br/>
           unleash your inner foodie.</h5>
        </div>
        <div id='white'>  <h4>Healthy Choices</h4>
        <h5>Find nutritious and delicious<br/>
        meal options tailored to<br/>
        your needs.</h5></div>
        <div id="yellow">  <h4>Step-By-Step Guides</h4>
        <h5>Become a master chef with 
        easy-to-follow instructions.</h5></div>
        
        </div>
        <img id="chef" src={chef}/>
        </div>
        <div id="main-2">
        <div id="four">
        <p id="small">Artificial Intelligence</p>
        <p id="head"> Personalized Recipe Recommendations</p>
       <p id='summary'> Unleash the power of culinary AI.<br/> 
        Our app learns your tastes and dietary preferences, <br/>
        delivering handpicked recipes that match your unique palate. <br/>
        Say goodbye to endless scrolling and hello to personalized <br/>
        perfection!
        </p>
        <button id="bt" onClick={()=>navigate('/find-taste')}>Discover Your Taste</button>
        </div>
        <div id="five">
        <p id='small'>Community</p>

        <p id="head"> Recipe Exchange</p>
        <p id='summary'>Become part of a vibrant community of home cooks and chefs.<br/>
        Share your culinary masterpieces, discover new recipes, and <br/>
        exchange tips with like-minded food enthusiasts. Together, <br/>
        we make cooking an art
         </p>
        <button id="bt" onClick={()=>navigate('/community')}>Join Our Cullinary Community</button>
        </div>  
          <div id="six">
          <p id='small'>Challenges</p>

          <p id="head">Cooking Challenges and Rewards</p>
          <p id='summary'> Add a dash of excitement to your culinary journey. Engage in cooking<br/>
          challenges, earn badges, and unlock rewards. It's not just about cooking;<br/>
           it's about cooking with a purpose!
           </p>
        <button id="bt" onClick={()=>navigate('/challenge')}>Take Cooking Challenges</button>
        </div>
           <div id="seven"> 
           <p id="small">Ingredient Substitutions</p>
          <p id="head">AI-Generated Ingredient Substitutions</p>
           <p id='summary'>Adapt recipes effortlessly to what's in your pantry. Our AI suggests ingredient<br/>
           swaps to accommodate your preferences and what you have on hand. No <br/>
           more last-minute grocery runs!
            </p>
        <button id="bt" onClick={()=>navigate('/cook-with-what-you-have')}>Cook With What You Have</button>
        </div>
          <div id="eight"> 
          <p id="head1">Customer's Choice</p>
            <div id="l-cont">
            <div id="t-1"><img src ={ladka}  id="tt"/>
            <div id="dibba"><img src ={rating} id="rat"/>
            <p id="rati">I’ve discovered so many<br/> amazing recipes!<br/> Cooking has become<br/> so much fun!</p>
            <p id="nam">Sophie Turner</p>
            </div>
            </div>
            <div id="t-1"><img src ={ladki1}  id="tt"/>
            <div id="dibba"><img src ={rating} id="rat"/>
            <p id="rati">This app has changed<br/> the way I view food – <br/>
            it's a total game-<br/>changer.</p>
            <p id="nam">Alex Mason</p>
            </div></div>
            <div id="t-1"><img src ={ladki2} id="tt"/>
            <div id="dibba"><img src ={rating} id="rat"/>
            <p id="rati">Without a doubt, the <br/> best recipe app out<br/> there.<br/>
            I'm hooked!</p>
            <p id="nam">Jasmine Patel</p>
            </div></div>

            </div>


        </div>
        <div id="last">
        <p id="last-h">Stay Hungry. Stay Creative.</p>
       <p id="last-s"> Subscribe for mouth-watering recipes, cooking tips, <br/>
       <span id="first"> and exclusive offers! You've got nothing to lose, <br/></span>
       <span id="second"> but a whole lot of flavor to gain.</span></p>
       <div id="inp"> <input type="text" placeholder="name@email.com" id="inpu"/><button id="inp-btn">Subscribe</button></div>
       <div>
       <div id="sma"><img src={twitter} id="sa"/> <img src={fb} id="sa"/><img src={instagram} id="sa"/></div>
     <div id="td"> <p id="d1"> © 2023 Cooked Inc. All rights reserved.</p><span id="d2">Created on October 23, 2023</span></div></div>
        </div>
    
        </div>
        </div>
        </>
    )
}
    export default Main;