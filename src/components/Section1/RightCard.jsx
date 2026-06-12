import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className='h-full min-w-[300px] overflow-hidden relative bg-red-400 rounded-4xl'>
        <img className='h-full w-full object-cover' src={props.img} alt="" />
        <RightCardContent id={props.id} bio={props.bio} text={props.text} color={props.color}/>
    </div>
  ) 
}

export default RightCard