import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Logo from "./images/imangi-logo@2x.png";
import hero from "./images/hero_1920x700.jpg";
import t1 from "./images/Temp (1).png";
import t2 from "./images/Temp2.png";
import tp from "./images/Temp puzzle.png";
import tl from "./images/Temp legends.png";
import idol from "./images/golden-idol.png";
import monster from "./images/demonmonkey-home.png";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <nav className="w-full h-15 bg-black flex items-center justify-center">
        <img src={Logo} alt="Apple Logo" className="h-15" />
       <div className="w-[60%] h-full flex items-center justify-end bg-black">

           <ul className="flex gap-8 justify-end  text-white text text-sm font-bold">
      <li className="cursor-pointer">CAREERS</li>
      <li className="cursor-pointer">LICENSING</li>
      <li className="cursor-pointer">PRESS</li>
      <li className="cursor-pointer">FAQ</li>
      <li className="cursor-pointer">FUN</li>
      <li className="cursor-pointer">CONTACT</li>
    </ul>
        


        </div>
      </nav>

     <div
  className="w-full h-159 bg-cover bg-center flex items-center justify-center"
  style={{ backgroundImage: `url(${hero})` }}
>
<div className="w-120 h-30 flex flex-col justify-center  items-center">
   <h1 className="text-5xl font-bold">
      Imangi STUDIOS
    </h1>

    <p className="mt-2 text-lg ">
      Creators of Temple Run
    </p>
</div> 
</div> 

<section>
  <h2 className='text-center font-bold text-4xl py-20'>Our Games</h2>
</section>

    <div className="grid max-w-5xl mx-auto grid-cols-2 gap-16">

  {/* Card 1 */}
  <div className="flex flex-col items-center">
    <div className="w-full h-[320px] overflow-hidden rounded-2xl">
      <img
        src={t1}
        alt=""
        className="w-full h-full object-cover"
      />
    </div>
    <p className="mt-6 text-lg text-gray-600 text-center">
      Temple Run
    </p>
  </div>

  {/* Card 2 */}
  <div className="flex flex-col items-center">
    <div className="w-full h-[320px] overflow-hidden rounded-2xl">
      <img
        src={t2}
        alt=""
        className="w-full h-full object-cover"
      />
    </div>
    <p className="mt-6 text-lg text-gray-600 text-center">
      Temple Run 2
    </p>
  </div>

  {/* Card 3 */}
  <div className="flex flex-col items-center">
    <div className="w-full h-[320px] overflow-hidden rounded-2xl">
      <img
        src={tp}
        alt=""
        className="w-full h-full object-cover"
      />
    </div>
    <p className="mt-6 text-lg text-gray-600 text-center">
      Temple Run: Puzzle Adventure
    </p>
  </div>

  {/* Card 4 */}
  <div className="flex flex-col items-center">
    <div className="w-full h-[320px] overflow-hidden rounded-2xl">
      <img
        src={tl}
        alt=""
        className="w-full h-full object-cover"
      />
    </div>
    <p className="mt-6 text-lg text-gray-600 text-center">
      Temple Run: Legends
    </p>
  </div>

</div>

<section className='py-20 max-w-5xl mx-auto flex items-start flex-row'>
  <div className='w-1/2'>
  <h1 className='font-bold text-5xl leading-13'>We are <br/>Imangi Studios</h1>
  <p className='mt-6'><strong>IN THE BEGINNING</strong>… Imangi Studios was founded by husband and wife team Keith Shepherd and Natalia Luckyanova in 2008 with the goal of creating fun family-friendly games for everyone to enjoy! In 2011 the studio developed the mega-hit Temple Run and in 2013 developed another mega-hit Temple Run 2. Combined, these two games have been downloaded over 2.5 billion times. Imangi Studios has also developed Temple Run: Brave (with Pixar), Temple Run: Oz (with Disney), Max Adventure and Harbor Master.</p>
  <p className='mt-6'><strong>TODAY</strong>: Imangi has grown out of its startup phase and entered into its next phase, one of growth. Imangi is now led by a team of industry veterans and focused on publishing successful games, developing new Temple Run games, and forming partnerships with other companies.</p>
  <p className='mt-6'>This focus on growth has seen Imangi expand in terms of its team size, but also its strategy and scope. Imangi is focused on growing and developing the Temple Run brand through a variety of opportunities including new mobile games (both runner and non-runner) and beyond. Imangi is developing a team and culture that reflects the Temple Run mantra of Fun, Wonder, Danger, and Adventure!</p>
</div>

<div className='w-1/2 flex justify-center'>
<img src={idol} className='max-w-xs' alt="" />

</div>
</section>

<section className="bg-black w-full h-160  mt-1">
   <div className="  max-w-6xl mx-auto flex justify-between items-start h-130">

    <div className='w-1/2  relative  bg-amber-800'>
    <img  className='absolute top-[-70px] left--5' src={monster} alt="" />
    

    </div>

    <div className='w-1/2 mt-24 text-white '>
    <h1 className='font-bold text-5xl leading-13'>Carrers</h1>
    <p className='mt-3'>Come join the most exciting team in the industry!</p>
   <button className="bg-white text-gray-400 px-8 py-2 rounded-md font-semibold mt-6">See Carrers</button>
    </div>

   </div>

</section>

<footer className=' flex justify-center items-center bg-black text-white py-2'>COPYRIGHT © 2026 IMANGI STUDIOS, LLC. ALL RIGHTS RESERVED. | PRIVACY POLICY</footer>
    </>
  )
}

export default App
