import React from 'react';

const InfoCards = () => {
    return (
        <div className=" bg-black text-white font-mono">
            <div className='w-11/12 mx-auto flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8  py-8'>
                {/* Card 1 */}
                <div className="flex flex-col justify-center items-center p-8 rounded-lg border-2 border-gray-700 w-full md:w-1/3">
                    <h2 className="text-5xl font-bold">5M</h2>
                    <p className="mt-2 text-xl text-center">Business<br />Peoples</p>
                </div>

                {/* Card 2 */}
                <div className="flex flex-col justify-center items-center p-8 rounded-lg border-2 border-gray-700 w-full md:w-1/3">
                    <h2 className="text-5xl font-bold">30K+</h2>
                    <p className="mt-2 text-xl text-center">Project<br />completed</p>
                </div>

                {/* Card 3 */}
                <div className="flex flex-col justify-center items-center p-8 rounded-lg border-2 border-gray-700 w-full md:w-1/3">
                    <h2 className="text-5xl font-bold">10K+</h2>
                    <p className="mt-2 text-xl text-center">Happy<br />Customers</p>
                </div>
            </div>


        </div>
    );
};

export default InfoCards;