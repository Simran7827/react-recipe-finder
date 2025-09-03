// import React from 'react';
// import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
// import ChocolatePage from './components/pages/choco';
// import SandwichPage from './components/pages/sandwich';
// import MeatPage from './components/pages/meat';

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import VeganPage from './components/pages/vegan';
import RecipeDetail from './components/pages/recipedetail';
import Main from './components/main';
import MeatPage from './components/pages/meat';
import BF from './components/pages/bf';
import SandwichPage from './components/pages/sandwich';
import ChocolatePage from './components/pages/choco';
import DessertPage from './components/pages/dessert';
import JoinCommunity from './components/pages/static/joincom';
import FindTaste from './components/pages/static/findtaste';
import CookWithWhatYouHave from './components/pages/static/cookwith';
import CookingChallenge from './components/pages/static/takechallenge';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Main/>}/>
        <Route path="/vegan" element={<VeganPage/>}/>
        <Route path="/recipe/:id" element={<RecipeDetail/>}/>
        <Route path='/meat' element={<MeatPage/>}/>
        <Route path='/breakfast' element={<BF/>}/>
        <Route path='/sandwich' element={<SandwichPage/>}/>
        <Route path='/chocolate' element={<ChocolatePage/>}/>
        <Route path='/dessert' element={<DessertPage/>}/>
        <Route path="/community" element={<JoinCommunity />} />
           <Route path="/find-taste" element={<FindTaste />} />
         <Route path="/challenge" element={<CookingChallenge/>} />
       <Route path="/cook-with-what-you-have" element={<CookWithWhatYouHave/>} />

        
        
  

      </Routes>
    </Router>
  );
}

export default App;

