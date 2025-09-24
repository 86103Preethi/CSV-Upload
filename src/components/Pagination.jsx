import React from 'react';
import { ChevronLeft,ChevronRight } from 'lucide-react';

const Pagination = ({ currentPage, setCurrentPage, rowsPerPage, books }) => {

  return (
   <>
    <div className="flex justify-center gap-4 my-10">
        <button 
            disabled={currentPage === 1} 
            onClick={() => setCurrentPage(prev => prev - 1)}
            className="px-1 py-1 bg-gray-300 rounded disabled:opacity-50"
        >
            <ChevronLeft size={18}/>
        </button>

        <span className="px-4 py-1">{currentPage}</span>

        <button 
            disabled={currentPage * rowsPerPage >= books.length} 
            onClick={() => setCurrentPage(prev => prev + 1)}
            className="px-1 py-1 bg-gray-300 rounded disabled:opacity-50"
        >
            <ChevronRight size={18}/>
        </button>
    </div>
   </>
  )
}

export default Pagination