import React from 'react'

const Supplier = () => {
    return (
        <div>
            <h1 className='font-bold text-3xl text-center m-3'>Supplier</h1>
            <div className='bg-blue-200 w-[95%]  m-auto p-5 rounded'>
                <form action="" className='m-'>
                <div className='flex justify-between mt-10'>
                        <div className='w-1/2 mr-3'>
                            <label htmlFor="" className='font-semibold'>Supplier Name</label>
                            <input className='w-full p-2 mt-1 rounded outline-none' type="text" placeholder='Enter supplier Name' />
                            <p className='text-gray-600'>Max 50 character</p>
                        </div>
                        <div className='w-1/2'>
                            <label htmlFor="" className='font-semibold'>Comany Name</label>
                            <input className='w-full p-2 mt-1 rounded outline-none' type="text" placeholder='Enter Company name' />
                            <p className='text-gray-600'>Max 50 character</p>
                        </div>

                    </div>
                    <div className='flex justify-between mt-10'>
                        <div className='w-1/2 mr-3'>
                            <label htmlFor="" className='font-semibold'>Country</label>
                           <select className='w-full p-2 mt-1 rounded outline-none' name="Country" id="">
                            <option value="">USA</option>
                            <option value="">India</option>
                           </select>
                            <p className='text-gray-600'>Numeric Value</p>
                        </div>
                        <div className='w-1/2'>
                            <label htmlFor=" " className='font-semibold'>State</label>
                            <select className='w-full p-2 mt-1 rounded outline-none' name="Country" id="">
                            <option value="">Florida</option>
                            <option value="">Madhya Pradesh</option>
                           </select>
                            <p className='text-gray-600'>Select state from list</p>
                        </div>

                    </div>
                    <div className='flex justify-between mt-10'>
                        <div className='w-1/2 mr-3'>
                            <label htmlFor="" className='font-semibold'>City</label>
                            <input className='w-full p-2 mt-1 rounded outline-none' type="number" placeholder='Enter City' />
                            <p className='text-gray-600'>MAx 50 character</p>
                        </div>
                        <div className='w-1/2'>
                            <label htmlFor="" className='font-semibold'>Email</label>
                            <input className='w-full p-2 mt-1 rounded outline-none' type="email" placeholder='Enter email address' />
                            <p className='text-gray-600'>valid email address</p>
                        </div>

                    </div>
                    <div className='flex justify-between mt-10'>
                        <div className='w-1/2 mr-3'>
                            <label htmlFor="" className='font-semibold'>Email address</label>
                            <input className='w-full p-2 mt-1 rounded outline-none' type="email" placeholder='Enter Unit Price' />
                            <p className='text-gray-600'>valid email formte</p>
                        </div>
                        

                    </div>
                </form>
            </div>
        </div>
    )
}

export default Supplier
