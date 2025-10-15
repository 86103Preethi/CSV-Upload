import { useState } from "react";
import UploadCSV from "./components/UploadCSV.jsx";
import BookTable from "./components/BookTable.jsx";
import Toolbar from "./components/Toolbar.jsx";
import Pagination from "./components/Pagination.jsx";

function App() {
  const [books, setBooks] = useState([]);
  const [originalBooks, setOriginalBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 100;

  return (
    <div className="min-h-screen bg-white">
      {/* Header - fixed at top */}
      <header className="fixed top-0 left-0 w-full bg-white shadow-md border-b z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center h-16">
            <h1 className="text-xl md:text-2xl font-bold text-gray-800 flex items-center gap-2">
              📚 Book CSV Editor
            </h1>
          </div>
        </div>
      </header>

      {/* Main content - starts below header */}
      <div className="pt-16">
        <div className="p-5">
          <UploadCSV 
            setBooks={setBooks} 
            setOriginalBooks={setOriginalBooks} 
            setLoading={setLoading} 
          />

          {books.length > 0 && (
            <>
              <Toolbar 
                books={books} 
                setBooks={setBooks} 
                originalBooks={originalBooks} 
              />

              <BookTable 
                books={books} 
                setBooks={setBooks} 
                originalBooks={originalBooks} 
                totalData={books.length} 
                currentPage={currentPage}  
                rowsPerPage={rowsPerPage}  
              />
    
              <Pagination 
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                rowsPerPage={rowsPerPage}
                books={books}
              />
            </>
          )}

          {loading && <p className="text-center mt-4">Loading CSV...</p>}
        </div>
      </div>
    </div>
  );
}

export default App;