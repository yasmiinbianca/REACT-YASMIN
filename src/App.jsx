import { useState } from 'react'
import './App.css'
import Verde from './assets/verde.png'
import Perfil from './assets/perfil.png'
import Globo from './assets/globo.png'
import D from './assets/d.png'


export default function App() {

  return (
    <>
    <main>
      <header>
        <p>I can search new contacts</p>
        <h1>What Can I Do For <br /> You Today?</h1>
      </header>
      <div>
        <img src={Verde} alt="Imagem de um homem com um notebook" />
      </div>
      <footer>
        <a href="">  Use Keyboard</a>
        <button id='b1'>
          <img src={Globo} alt="" />
        </button>
        <button id='b2'>
          <img src={Verde} alt="" />
        </button>
        <button id='b3'>
          <img src={D} alt="" />
        </button>
      </footer>
    </main>
    </>
  )
}


