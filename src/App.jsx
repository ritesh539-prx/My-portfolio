import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Icon_section from './components/icon'
import Companies from './components/companies'
import './App.css'
import Services from './components/services'
import Footer from './components/Footer'


function App() {

  const [theme, settheme] = useState((localStorage.getItem('theme')?localStorage.getItem('theme'):'light'));

  
  return (
    <div className='bg-white dark:bg-black relative '>
      <Navbar theme={theme} setTheme={settheme}/>
      <Icon_section theme={theme}/>
      <Companies/>
      <Services/>
      <Footer/>
    </div>
  )
}

export default App