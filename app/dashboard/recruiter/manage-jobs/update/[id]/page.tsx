import React from 'react';

const updateDataPage =async ({params}:{params:string}) => {
  const {id}=await params as string
  return (
    <div>
       <h1 className=' text-white'>{id}</h1>
    </div>
  );
};

export default updateDataPage;
