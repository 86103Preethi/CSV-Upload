import { useState } from "react";
import UploadCSV from "./components/UploadCSV.jsx";
import BookTable from "./components/BookTable.jsx";
import Toolbar from "./components/Toolbar.jsx";

function App() {
  const [books, setBooks] = useState([]);          // Current book data
  const [originalBooks, setOriginalBooks] = useState([]); // Original CSV copy
  const [loading, setLoading] = useState(false);   // Loading state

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
            books={books} 
            setBooks={setBooks} 
          />
        </>
      )}

      {loading && <p className="text-center mt-4">Loading CSV...</p>}
    </div>
  );
}

export default App;
