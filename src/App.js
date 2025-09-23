import { useState } from "react";
import UploadCSV from "./components/UploadCSV.jsx";
import BookTable from "./components/BookTable.jsx";
import Toolbar from "./components/Toolbar.jsx";

function App() {
  const [books, setBooks] = useState([]);          // Current book data
  const [originalBooks, setOriginalBooks] = useState([]); // Original CSV copy
  const [loading, setLoading] = useState(false);   // Loading state
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 100; // show 1000 rows per page


  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-4 text-center">
        📚 Book CSV Editor
      </h1>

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
            // books={books} 
            books={books.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)} 
            setBooks={setBooks} 
          />
        </>
      )}

      {loading && <p className="text-center mt-4">Loading CSV...</p>}


      <div className="flex justify-center gap-4 my-2">
        <button 
          disabled={currentPage === 1} 
          onClick={() => setCurrentPage(prev => prev - 1)}
          className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
        >
          Previous
        </button>

        <span className="px-4 py-2">Page {currentPage}</span>

        <button 
          disabled={currentPage * rowsPerPage >= books.length} 
          onClick={() => setCurrentPage(prev => prev + 1)}
          className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>


    </div>
  );
}

export default App;
