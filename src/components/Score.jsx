import React from 'react'

const Score = ({score, onRestart}) => {
  return (
    <div className='p-5 border hover:border-white rounded-xl'>
    <div className="btn btn-active btn-success">Your score is : {score}</div>
    <div className='mt-3'>
    <button className='p-2 bg-cyan-800 hover:border-white rounded-xl' onClick={onRestart}>Restart</button>
    </div>
    </div>
  )
}

export default Score