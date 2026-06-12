import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
            <h2 className='bg-white rounded-full h-14 w-14 flex justify-center items-center text-2xl font-bold'>{props.id+1}</h2>
            <div>
                <p className='text-s text-white mb-14 leading-normal'>{props.bio}</p>
                <div className='flex justify-between'>
                    <button style={{backgroundColor:props.color}} className='  text-white font-semibold px-8 py-2 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105'>{props.text}</button>
                    <button style={{backgroundColor:props.color}} className=' text-white font-semibold px-8 py-2 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105'><i class="ri-arrow-right-line"></i></button>
                </div>
            </div>
        </div>
  )
}

export default RightCardContent