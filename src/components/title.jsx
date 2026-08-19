import React from 'react'

function Title({Title,description}) {
  return (
    <div><h3 className='text-3xl sm:text-5xl font-medium m-6'>{Title}</h3>
    <p className='max-w-lg text-center text-gray-500 dark:text-white/50 mb-6 font-medium' >{description}</p>

    </div>
  )
}

export default Title