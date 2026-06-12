import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightCard from './RightCard'

const RightContent = (props) => {

  return (
    <div id="right" className='h-full flex flex-nowrap shrink-0 overflow-x-auto gap-10 w-2/3 p-6 '>
        {props.users.map(function(elem,idx){
            return <RightCard
                        id={idx}
                        img={elem.img}
                        bio={elem.bio}
                        text={elem.text}
                        color={elem.color}
                    />
        })}
    </div>
  )
}

export default RightContent