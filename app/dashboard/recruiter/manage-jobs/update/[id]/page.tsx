import React from 'react';

const JobUpgradePage =async ({params}) => {
  const{id} =await params;
  return (
    <div className=' text-white'> 
       {id}
    </div>
  );
};

export default JobUpgradePage;