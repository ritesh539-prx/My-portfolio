import React from 'react'
const projects = [
  { title: "Mobile UI Design & Branding", desc: "Modern mobile design system and brand identity.", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80" },
  { title: "Dashboards & Web Applications", desc: "SaaS analytics platform dashboard design.", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80" },
  { title: "Fitness App Development", desc: "Cross-platform mobile application interface.", img: "https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=600&q=80" }
]

function Portfolio() {
  return (
    <div className='py-16 px-4 max-w-6xl text-center mx-auto '>
        <h3 className="text-2xl sm:text-3xl font-semibold text-gray-900 dark:text-white/80 ">Our latest work</h3>
        <p className='text-xs sm:text-sm text-gray-500 mt-2 mb-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe, voluptas! Tempora, placeat.</p>
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-6 text-left'>
            {projects.map(()=>(
                <div className="cursor-pointer"></div>
            ))}

        </div>

    </div>
  )
}

export default Portfolio