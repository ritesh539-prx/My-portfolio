import React, { useState } from 'react'
import assests from '../assets/assets'
import Modetoggler from './modetoggler'


function Navbar({theme,setTheme}) {
  
  const [menubar, setmenubar] = useState(false)

  return (
    <div className='flex justify-between w-full items-center px-4 sm:px-12 lg:px-24 xl:px-40 py-4 sticky top-0 z-20 backdrop-blur-xl font-medium bg-white/50 dark:bg-gray-900/70'>
        <img src={ theme === "dark"?assests.logo_dark:assests.logo} alt="" className='w-32 sm:w-40 object contain cursor-pointer' />

        <div className={`text-gray-700 dark:text-white sm:text-sm ${!menubar?'max-sm:w-0 overflow-hidden':'max-sm:w-60 max-sm:pl-10'} max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen max-sm:h-full max-sm:flex-col max-sm:bg-primary max-sm:text-white max-sm:pt-20 flex sm:items-center gap-5 transition-all`}>

        <img src={assests.close_icon} alt="" srcset="" className='w-6 absolute top-8 right-8 sm:hidden' onClick={()=>setmenubar(false)}/>

        <a href="#" className='sm:hover:border-b border-primary 'onClick={()=>setmenubar(false)}>Home</a>
        <a href="#Services" className='sm:hover:border-b border-primary'onClick={()=>setmenubar(false)}>Services</a>
        <a href="#our-work" className='sm:hover:border-b border-primary'onClick={()=>setmenubar(false)}>Our Work</a>
        <a href="#contact-us" className='sm:hover:border-b border-primary'onClick={()=>setmenubar(false)}>Contact us</a>
        </div>


        <div className='flex items-center gap-2 sm:gap-4'>
          
          <Modetoggler theme={theme} settheme={setTheme} />

          <img src={assests.menu} alt="" srcset="" className='w-8 sm:hidden' onClick={()=>setmenubar(true)}/>


            <a href="" className="text-sm max-sm:hidden sm:flex  items-center gap-2 bg-primary text-white px-6 py-2 rounded-full cursor-pointer hover:scale-103 transition-all">Connect us
                 <img src={assests.arrow} alt="" className='w-4' />
            </a>
        </div>
        
    </div>
  )
}

export default Navbar