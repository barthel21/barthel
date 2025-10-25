import { useState } from 'react'


function Hero() {
  

  return (
    <>
      <section id='accueil' className='flex flex-col justify-center items-center h-screen gap-6'>
        <div className='text-center '>
            <h1 className='text-5xl font-bold mb-4'>Bienvenue sur mon site</h1>
            <p className='text-lg mb-4'>Je suis ravi de vous accueillir ici.</p>
            <button className='btn btn-primary'>Commencer</button>
        </div>
        
      </section>
    </>
  )
}

export default Hero
