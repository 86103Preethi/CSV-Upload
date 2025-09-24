import { useState, useMemo } from "react";
import { Eye, Pencil, ChevronUp, ChevronDown, Search, ListFilter, X } from "lucide-react";

export default function BookTable({ books, setBooks, originalBooks, totalData, currentPage, rowsPerPage }) {
  const [search, setSearch] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [loading, setLoading] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({ Title: "", Author: "", Genre: "", PublishedYear: "", ISBN: "" });

  // Get current page books for display
  const currentPageBooks = useMemo(() => {
    return books.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);
  }, [books, currentPage, rowsPerPage]);

  // Sorting - apply to current page books
  const sortedBooks = useMemo(() => {
    let sortable = [...currentPageBooks];
    if (sortConfig.key) {
      sortable.sort((a, b) => {
        const valA = a[sortConfig.key]?.toString().toLowerCase();
        const valB = b[sortConfig.key]?.toString().toLowerCase();
        if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
        if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }
    return sortable;
  }, [currentPageBooks, sortConfig]);

  // Apply filters to sorted books
  const filteredBooks = useMemo(() => {
    setLoading(true);
    
    let result = sortedBooks;
    
    // Apply column filters if any are set
    const activeFilters = Object.entries(filters).filter(([_, value]) => value.trim() !== "");
    
    if (activeFilters.length > 0) {
      result = result.filter((book) =>
        activeFilters.every(([key, value]) =>
          book[key]?.toString().toLowerCase().includes(value.toLowerCase())
        )
      );
    }
    
    // Apply global search if exists
    if (search.trim() !== "") {
      result = result.filter((book) =>
        Object.values(book).some((val) =>
          val.toString().toLowerCase().includes(search.toLowerCase())
        )
      );
    }
    
    setTimeout(() => setLoading(false), 300);
    return result;
  }, [search, sortedBooks, filters]);

  const handleSave = (updatedBook) => {
    // Calculate the real index in the full dataset
    const realIndex = (currentPage - 1) * rowsPerPage + updatedBook.index;
    
    // Update the full books array
    const updatedBooks = [...books];
    updatedBooks[realIndex] = updatedBook.data;
    
    setBooks(updatedBooks);
    setSelectedBook(null);
  };

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        // Toggle direction if same column is clicked
        return { 
          key, 
          direction: prev.direction === "asc" ? "desc" : "asc" 
        };
      }
      // New column, start with ascending
      return { key, direction: "asc" };
    });
  };

  const handleFilterChange = (column, value) => {
    setFilters(prev => ({
      ...prev,
      [column]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      Title: "",
      Author: "",
      Genre: "",
      PublishedYear: "",
      ISBN: ""
    });
  };

  const getActiveFilterCount = () => {
    return Object.values(filters).filter(value => value.trim() !== "").length;
  };

  // Fixed isModified function - use the displayed books index, not the original dataset index
  // const isModified = (book, index) => {
  //   if (!originalBooks || originalBooks.length === 0) return false;
    
  //   // Use the index from the displayed books (current page books)
  //   const displayedBookIndex = (currentPage - 1) * rowsPerPage + index;
    
  //   // If the index is out of bounds, return false
  //   if (displayedBookIndex >= originalBooks.length) return false;
    
  //   // Compare the current book with the original book at the same position
  //   const originalBook = originalBooks[displayedBookIndex];
  //   return JSON.stringify(book) !== JSON.stringify(originalBook);
  // };
  // Fixed isModified function - compare by unique identifier instead of index
const isModified = (book) => {
  if (!originalBooks || originalBooks.length === 0) return false;
  
  // Find the original book by a unique identifier (ISBN)
  const originalBook = originalBooks.find(original => original.ISBN === book.ISBN);
  
  // If no original book found (shouldn't happen normally), return false
  if (!originalBook) return false;
  
  // Compare the current book with the original book
  return JSON.stringify(book) !== JSON.stringify(originalBook);
};

  // Function to get sort icon for each column
  const getSortIcon = (column) => {
    if (sortConfig.key === column) {
      return sortConfig.direction === "asc" ? <ChevronUp size={14} /> : <ChevronDown size={14} />;
    }
    // Show both icons faded when not active
    return (
      <div className="flex flex-col">
        <ChevronUp size={12} className="text-gray-400 -mb-1" />
        <ChevronDown size={12} className="text-gray-400" />
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Search + row count + Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
        <p className="text-sm text-gray-600">
          Showing {filteredBooks.length} of {totalData} records
        </p>
        
        <div className="flex gap-2 items-center">
          <div 
            className={`border p-2 rounded cursor-pointer bg-white relative ${
              getActiveFilterCount() > 0 ? "bg-blue-100 border-blue-300" : ""
            }`}
            onClick={() => setShowFilter(true)}
          >
            <ListFilter size={20} />
            {getActiveFilterCount() > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
                {getActiveFilterCount()}
              </span>
            )}
          </div>
          
          <div className="relative w-full md:w-64 lg:w-80">
            <span className="absolute inset-y-0 left-3 flex items-center focus:outline-none">
              <Search size={18} />
            </span>
            <input
              type="text"
              placeholder="Search records..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border pl-10 pr-3 py-2 rounded-md w-full focus:ring focus:ring-blue-200"
            />  
          </div>
        </div>
      </div>

      {/* Filter Modal */}
      {showFilter && (
        <div className="absolute top-30 right-5 text-sm bg-white border rounded shadow p-4 z-50 w-64">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Filter Records</h2>
              <button 
                onClick={() => setShowFilter(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="space-y-4">
              {Object.keys(filters).map((column) => (
                <div key={column}>
                  <label className="block font-medium mb-1">{column} Filter</label>
                  <input
                    type="text"
                    placeholder={`Filter by ${column}...`}
                    value={filters[column]}
                    onChange={(e) => handleFilterChange(column, e.target.value)}
                    className="w-full border rounded px-2 py-1 focus:ring focus:ring-blue-200"
                  />
                </div>
              ))}
            </div>
            
            <div className="flex justify-between mt-4">
              <button
                onClick={clearFilters}
                className="bg-gray-400 text-white px-2 py-2 rounded hover:bg-gray-500"
              >
                Clear All Filters
              </button>
              
              <div className="flex gap-2">
                <button
                  onClick={() => setShowFilter(false)}
                  className="bg-blue-500 text-white px-2 py-2 rounded hover:bg-blue-600"
                >
                  Apply Filters
                </button>
              </div>
            </div>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto h-[500px] flex flex-col">
        <table className="min-w-full bg-white border shadow-xl text-sm md:text-base">
          <thead className="bg-gray-200 sticky top-0 z-10">
            <tr>
              {["Title", "Author", "Genre", "PublishedYear", "ISBN"].map((col) => (
                <th
                  key={col}
                  className="px-4 py-2 text-left cursor-pointer select-none"
                  onClick={() => handleSort(col)}
                >
                  <div className="flex items-center gap-1">
                    {col}
                    {getSortIcon(col)}
                  </div>
                </th>
              ))}
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="overflow-y-auto">
            {loading ? (
              <tr>
                <td colSpan="6" className="text-center py-6">
                  <span className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-600 inline-block"></span>
                  <p className="text-gray-600 text-sm mt-2">Loading...</p>
                </td>
              </tr>
            ) :
            filteredBooks.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-8">
                  <div className="flex flex-col items-center justify-center text-gray-500">
                    <Search size={48} className="mb-2 opacity-50" />
                    <p className="text-lg font-medium">No matching records found</p>
                    <p className="text-sm mt-1">
                      {search.trim() !== "" || getActiveFilterCount() > 0 
                        ? "Try adjusting your search or filters" 
                        : "No data available"}
                    </p>
                  </div>
                </td>
              </tr>
            ) :
             (
              filteredBooks.map((book, i) => (
                <tr
                  key={i}
                  className={`border-t ${isModified(book) ? "bg-yellow-100" : ""}`}
                >
                  {Object.keys(book).map((field) => (
                    <td key={field} className="px-4 py-2">
                      {book[field]}
                    </td>
                  ))}
                  <td className="px-4 py-2 flex flex-col sm:flex-row gap-2">
                    <button
                      onClick={() => {
                        setSelectedBook({ index: i, data: book });
                        setIsEditing(false);
                      }}
                      className="flex items-center gap-1 bg-gray-500 text-white px-2 py-1 rounded hover:bg-gray-600"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={() => {
                        setSelectedBook({ index: i, data: book });
                        setIsEditing(true);
                      }}
                      className="flex items-center gap-1 bg-blue-400 text-white px-2 py-1 rounded hover:bg-blue-500"
                    >
                      <Pencil size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Book View/Edit Modal */}
      {selectedBook && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-11/12 md:w-1/2 p-6">
            <h2 className="text-xl font-bold mb-4">
              {isEditing ? "Edit Book" : "View Book"}
            </h2>

            <div className="space-y-3">
              {Object.keys(selectedBook.data).map((field) => (
                <div key={field}>
                  <label className="block font-medium">{field}</label>
                  {isEditing ? (
                    <input
                      className="w-full border rounded px-2 py-1"
                      value={selectedBook.data[field]}
                      onChange={(e) =>
                        setSelectedBook({
                          ...selectedBook,
                          data: {
                            ...selectedBook.data,
                            [field]: e.target.value,
                          },
                        })
                      }
                    />
                  ) : (
                    <p className="p-2 border rounded bg-gray-100">
                      {selectedBook.data[field]}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setSelectedBook(null)}
                className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
              >
                Close
              </button>

              {isEditing && (
                <button
                  onClick={() => handleSave(selectedBook)}
                  className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                >
                  Save
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}