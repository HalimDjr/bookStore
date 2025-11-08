import React from 'react';

const Spinner = () => {
  return (
    <div className='flex justify-center items-center'>
      <div className='relative w-16 h-16'>
        {/* Cercle extérieur */}
        <div className='absolute inset-0 rounded-full border-4 border-gray-200'></div>
        
        {/* Cercle animé avec dégradé */}
        <div className='absolute inset-0 rounded-full border-4 border-transparent border-t-blue-600 border-r-purple-600 animate-spin'></div>
        
        {/* Point central pulsant */}
        <div className='absolute inset-0 flex items-center justify-center'>
          <div className='w-3 h-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 animate-pulse'></div>
        </div>
      </div>
    </div>
  );
};

export default Spinner;