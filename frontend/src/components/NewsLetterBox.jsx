import React from 'react'

const NewsLetterBox = () => {
    const onSubmitHandler=(event) =>{
        event.preventDefault();

    }
  return (

   
    <div className='text-center'>
        <p className='text-2xl font-medium text-gray-800'>Subscribe now & Get 20% OFF</p>
        <p className='text-gray-400 mt-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem ut eligendi commodi 

        </p>
        <form  onSubmit={onSubmitHandler} className='w-full sm:w-1/2 flex item-center gap-6 mx-auto my-6 border pl-3'>
            <input  className='w-full sm:flex-1 outline-none' type="Email" placeholder='Enter Your Email'  required/>
            <button type="Submit" className='bg-black text-white text-xs py-4 px-10'>SUBSCRIBE</button>
        </form>
      
    </div>
  )
}

export default NewsLetterBox
