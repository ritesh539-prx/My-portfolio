import React from 'react'

function Servicecard({key,img,title,desc}) {
  return (
    <div key={key} className='flex items-start gap-6 p-6 rounded-2xl bg-gray-100 border border-gray-100 dark:boder-gray-800 dark:bg-gray-800 backdrop-blur-sm hover:shadow-lg hover:border-primary transition-all duration-300'>
        <div className="w-24 h-24 rounded-xl bg-blue-50 dark:bg-gray-900 flex items-center justify-center text-xl shrink-0">
          <img src={img} alt="" className='size-10'/>

        </div>
        <div className="">
          <h3 className='font-semibold text-gray-800 dark:text-white'>{title}</h3>
          <p className='text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed'>{desc}</p>
        </div>

    </div>
  )
}

export default Servicecard