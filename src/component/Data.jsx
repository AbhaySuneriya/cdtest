import React from 'react'

const Data = () => {
  return (
    <div>
      <div className='text-center'>
      <h1 className='font-bold text-3xl text-center m-3'>Submitted Data</h1>
      <p className='text-gray-600 text-center'>The data submitted by user will be displayed below</p>
      <button className='bg-[#007aff] mt-5 border m-auto pl-9 pt-4 pb-4 pr-9 rounded'>Save Changes</button>
      </div>
      <div className=' border-gray border-2 mt-5'>
        <div className='flex justify-between items-center mt-6 p-2'>
            <h3 className='font-semibold'>Upload Data</h3>
            <button className='font-semibold border-2 p-3 rounded'> Clear All</button>
        </div>
        <table className='w-full   ' class='table-auto'>
            <thead className='text-gray-500 text-sm'>
                <tr>
                    <input type="checkbox" name="" id="" />
                    <th className=' border-gray-500'>Supplier</th>
                    <th className=' border-gray-500'>Item Name</th>
                    <th className=' border-gray-500'>Quantity</th>
                    <th className=' border-gray-500'>City</th>
                    <th className=' border-gray-500'>Country</th>
                    <th className=' border-gray-500'>Email</th>
                    <th className=' border-gray-500'>Phone number</th>
                    
                </tr>
            </thead>
            <tbody className='text-center text-gray-500 text-sm'>
                <tr className=''>
                    <input type="checkbox" name="" id="" />
                    <td className='border-gray-500'>Supplier 1</td>
                    <td className='border-gray-500'>Item 1</td>
                    <td className='border-gray-500'>10</td>
                    <td className='border-gray-500'>City 1</td>
                    <td className='border-gray-500'>Country 1</td>
                    <td className='border-gray-500'>Email 1</td>
                    <td className='border-gray-500'>Phone 1</td>

                
                </tr>
                <tr>
                    <input type="checkbox" name="" id="" />
                    <td className='border-gray-500'>Supplier 1</td>
                    <td className='border-gray-500'>Item 1</td>
                    <td className='border-gray-500'>10</td>
                    <td className='border-gray-500'>City 1</td>
                    <td className='border-gray-500'>Country 1</td>
                    <td className='border-gray-500'>Email 1</td>
                    <td className='border-gray-500'>Phone 1</td>

                
                </tr>

            </tbody>
        </table>
      </div>
    </div>
  )
}

export default Data
