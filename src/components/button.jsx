import React from 'react'

const Button = ({text, style}) => {
  return (
    <div className='button'>
      <button style={{backgroundColor: `${style}`}} className='buttons'>{text}</button>
    </div>
  )
}

export default Button
