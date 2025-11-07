import React, { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Bootgrid from './components/Bootgrid';
import { Button, Carousel } from 'react-bootstrap';
import Buttons from './components/Buttons';
import Alerteg from './components/Alerteg';
import VillansCarousel from './components/VillansCarousel.jsx';
import UseEffect from './components/UseEffect.jsx';
import EffectSample from './components/Effectsample.jsx';
import Simple from './components/Simple.jsx';
import Todo from './components/Todo.jsx';
import Propchild from './components/Propchild.jsx';
import Contextsample from './components/Contextsample.jsx';
import { myContext } from './components/Context';
import Displayproducts from './components/Displayproducts.jsx';
import { products } from './components/Prdlist.jsx';

function App() {
  const username = "Kusmose"
  const [product, setProduct]=useState(products);
  

  return (
  
    <myContext.Provider value={{username, product, setProduct}}>
      <BrowserRouter>
        <Routes>
          <Route path="/bootgrid" element={<Bootgrid />} />
          <Route path="/button" element={<Buttons />} />
          <Route path="/alert" element={<Alerteg />} />
          <Route path="/VillansCarousel" element={<VillansCarousel />} />
          <Route path="/useeffect" element={<UseEffect />} />
          <Route path="/Effectsample" element={<EffectSample />} />
           <Route path="/Simple" element={<Simple />} />
           <Route path="/Todo" element={<Todo />} />
           <Route path="/Propchild" element={<Propchild name={username} />} />
           <Route path="/Contextsample" element={<Contextsample/>} />
           <Route path="/Displayproducts" element={<Displayproducts/>} />
        </Routes>
      </BrowserRouter>
      </myContext.Provider>
  );
}

export default App;
  