import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import AbsoluteBasics from './pages/absoluteBasics/AbsoluteBasics'
import HelloWorld from './pages/absoluteBasics/HelloWorld'
import Counter from './pages/basics/Counter'
import ColorChanger from './pages/basics/ColorChanger'
import BasicTodo from './pages/basics/BasicTodo'
import HideShowText from './pages/basics/HideShowText'
import LikeButton from './pages/basics/LikeButton'
import DigitalClock from './pages/basics/DigitalClock'
import QuoteGenerator from './pages/basics/QuoteGenerator'
import Basics from './pages/basics/Basics'
import ShowNameYear from './pages/absoluteBasics/ShowNameYear'
import Greeting from './pages/absoluteBasics/Greeting'
import MultipleGreeting from './pages/absoluteBasics/MultipleGreetings'
import InlineStyling from './pages/absoluteBasics/InlineStyling'
import ButtonProps from './pages/absoluteBasics/ButtonProps'
import CardProps from './pages/absoluteBasics/CardProps'
import StaticCounter from './pages/absoluteBasics/StaticCounter'
import DynamicList from './pages/absoluteBasics/DynamicList'
import DynamicMsg from './pages/absoluteBasics/DynamicMsg'
import InputMirror from './pages/basics/InputMirror'
import Calculator from './pages/basics/Calculator'
import ShoppingList from './pages/basics/ShoppingList'
import StudentList from './pages/basics/StudentList'
import DiceRoller from './pages/basics/DiceRoller'
import EmojiPicker from './pages/basics/EmojiPicker'

function App() {

  return (
    <>
      <BrowserRouter basename='/react-mini-projects'>
        <Routes>
          <Route path='/' element={<Home />} />
          {/* Absolute-Basics-Routes */}
          <Route path='/absolute-basics' element={<AbsoluteBasics />} />
          <Route path='/hello-app' element={<HelloWorld />} />
          <Route path='/show-name-year-app' element={<ShowNameYear />} />
          <Route path='/greeting-app' element={<Greeting />} />
          <Route path='/multiple-greeting-app' element={<MultipleGreeting />} />
          <Route path='/inline-styling-app' element={<InlineStyling />} />
          <Route path='/button-props-app' element={<ButtonProps />} />
          <Route path='/card-props-app' element={<CardProps />} />
          <Route path='/static-counter-app' element={<StaticCounter />} />
          <Route path='/dynamic-list-app' element={<DynamicList />} />
          <Route path='/dynamic-msg-app' element={<DynamicMsg />} />
          {/* Basics-Routes */}
          <Route path='/basics' element={<Basics />} />
          <Route path='/counter-app' element={<Counter />} />
          <Route path='/color-changer-app' element={<ColorChanger />} />
          <Route path='/todo-app' element={<BasicTodo />} />
          <Route path='/hide-show-text-app' element={<HideShowText />} />
          <Route path='/like-button-app' element={<LikeButton />} />
          <Route path='/digital-clock-app' element={<DigitalClock />} />
          <Route path='/quote-generator-app' element={<QuoteGenerator />} />
          <Route path='/input-mirror-app' element={<InputMirror />} />
          <Route path='/calculator-app' element={<Calculator />} />
          <Route path='/shopping-list-app' element={<ShoppingList />} />
          <Route path='/student-list-app' element={<StudentList />} />
          <Route path='/dice-roller-app' element={<DiceRoller />} />
          <Route path='/emoji-picker-app' element={<EmojiPicker />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
