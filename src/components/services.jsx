import React from 'react'
import Title from './title'
import assests, { companies } from '../assets/assets'
import Servicecard from './servicecard'
function Services() {
    const services_data = [{
        title:'content writing',
        description:'hello guys thsis is testing ',
        icon:companies[0]
    },{
        title:'content writing',
        description:'hello guys thsis is testing ',
        icon:companies[1]
    },{
        title:'content writing',
        description:'hello guys thsis is testing ',
        icon:companies[2]
    },{
        title:'content writing',
        description:'hello guys thsis is testing ',
        icon:companies[3]
    }]
  return (
    <div id='Services' className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white/75'>
        <Title Title={'We always  with you '} description={'lorem hif hgi hdgabjao isudm ccjdfv sovuv nv dhusns '}/>
        <div className="grid grid-cols-1 sm:grid-cols-2 text-left  gap-6 m-8">
            {services_data.map((data,index)=>(
                <Servicecard key={index} img={data.icon} title={data.title} desc={data.description}/>

            ))}
        </div>


    </div>
  )
}

export default Services