import React from 'react'

export default function Bai5() {
  return (
      <div className='box-border h-[400px] w-[400px] border-radius-[8px] bg-blue-300 relative'>  
          <div className='absolute top-10 left-10 bg-blue-600 h-[300px] w-[300px] '>
             
          </div>
           <button className=' absolute top-90 left-0 bg-blue-900 h-[40px] w-[200px]'>Absoluted child</button>
    </div>
  )
}
