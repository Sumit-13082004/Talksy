import React from 'react'
import { LoaderIcon } from 'lucide-react'


const PageLoader = () => {
return (
    <div className='min-h-screen flex items-center justify-center'>
        <LoaderIcon className="animate-spin m-auto mt-20 text-[#1E90FF]" size={48} />
    </div>
)
}

export default PageLoader
