import React from 'react'
import { companies } from '../assets/assets'

function Companies() {
  return (
    <div className='flex flex-col items-center px-8 sm:px-12 lg:px-24 xl:px-40 gap-10 text-gray-700 dark:text-white/75'>
        <h3 className='font-semibold'>trusted by many companies</h3>
        <div className="flex items-center justify-center flex-wrap gap-10 m-4 ">
            {companies.map((items,index)=>(
                <div className="p-2 rounded-full dark:bg-primary">
                    <img key={index} src={items} alt="" className={`max-h-5 sm:max-h-6 dark:drop-shadow-xl `}/>
                </div>
                
            ))} 
        </div>

    </div>
  )
}

export default Companies