import React from 'react'

const Itemdetail = () => {
    return (
        <div>
            <form >
                <h1 className='text-[40px]  text-center font-bold mt-2'>Item details</h1>
                <div className='w-[95%] p-5 m-5 bg-blue-200 rounded shadow-black'>
                    <div className='flex justify-between'>
                        <div className='w-1/2 mr-5'>
                            <label className='bold' htmlFor="">Item Name</label>
                            <input className='w-full p-2 mt-1  rounded outline-none' type="text" placeholder='Enter name' />
                            <p className='text-gray-600 text-sm font-mono'>Max 50 character</p>
                        </div>
                        <div className='w-1/2'>
                            <label htmlFor="">Quantity</label>
                            <input className='w-full p-2 mt-1 rounded outline-none' type="number" placeholder='Enter quantity' />
                            <p className='text-gray-600'>Numeric Value</p>
                        </div>

                    </div>

                    <div className='flex justify-between mt-10'>
                        <div className='w-1/2 mr-3'>
                            <label htmlFor="">Unit Price</label>
                            <input className='w-full p-2 mt-1 rounded outline-none' type="number" placeholder='Enter Unit Price' />
                            <p className='text-gray-600'>Numeric Value</p>
                        </div>
                        <div className='w-1/2'>
                            <label htmlFor="">date</label>
                            <input className='w-full p-2 mt-1 rounded outline-none' type="date" placeholder='Select Date' />
                            <p className='text-gray-600'>Formate: MM/DD/YYYY</p>
                        </div>

                    </div>


                </div>
            </form>
        </div>
    )
}

export default Itemdetail
