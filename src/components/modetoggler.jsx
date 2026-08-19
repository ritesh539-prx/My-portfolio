import React, { useEffect } from 'react'
import assests from '../assets/assets'


function Modetoggler({theme,settheme}) {
    useEffect(()=>{
    const deviceTheme = window.matchMedia('(prefer-color-scheme: dark)').matches;
    settheme(theme||(deviceTheme?'dark':'light'));

  },[])

  useEffect(()=>{
    if ( theme === 'dark'){
      document.documentElement.classList.add('dark');
    }else{
      document.documentElement.classList.remove('dark');
    }localStorage.setItem('theme',theme);
    },[theme])
  return (
    <div>
        {(theme === "dark") ? 
        (
            <img onClick={()=>settheme("light")} src={assests.lightmode} alt="" srcset="" className='size-8.5 p-1.5 border border-gray-500 rounded-full' />
        )
        :(
            <img src={assests.darkmode} alt="" srcset="" onClick={()=>settheme("dark")} className='size-8.5 p-1.5 border border-gray-500 rounded-full'/>
        )}
    </div>
  )
}

export default Modetoggler