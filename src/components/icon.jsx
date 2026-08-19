import React from 'react'
import assests from '../assets/assets'


function Icon_section({theme}) {
  return (
    <div className='flex flex-col items-center gap-6 py-20 px-4 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-hidden text-gray-700 z-1 dark:text-white'>
        <div className="inline-flex items-center gap-2 border border-gray-300 dark:border-primary p-1.5 pl-4 pr-4 rounded-full">
            <img src={theme==='dark'? (assests.teammember_dark):(assests.teammember_light)} alt="" srcset=""  />
            <p className='text-sm font-medium'>trusted by 10K people</p>
        </div>

        
            <h1 className='text-4xl sm:text-5xl md:text-6xl xl:text-[84px] font-medium xl:leading-[95px] max-w-5xl z-1 m-8'>Orewa Tensei no oi <span className='bg-gradient-to-r from-[#ffffff] to-[#000000] bg-clip-text text-transparent z-1'>Onepiece</span> is real.</h1>
            <p className='text-sm sm:text-lg font-small text-gray-500 dark:text-white/50 max-w-4/5 sm:max-w-lg p-3 z-1'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam odsdam nobis dolorum sapiente maxime .</p>
        <div className="relative  ">
            <img src='https://images.unsplash.com/photo-1621478374422-35206faeddfb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' alt="" srcset="" className='w-full max-w-6xl rounded-4xl relative z-1' />
            <img src={theme === 'dark'?(assests.Bg_blur_dark):(assests.Bg_blur_light)} alt="" className='absolute -top-40 -right-40 sm:-top-50 sm:-right-70 z-0 object-cover blur-[64px] '/>
        </div>

    </div>
  )
}

export default Icon_section