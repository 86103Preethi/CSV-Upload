import { useState, useMemo } from "react";
import { Eye, Pencil, ChevronUp, ChevronDown } from "lucide-react";

export default function BookTable({ books, setBooks, originalBooks }) {
  const [search, setSearch] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [loading, setLoading] = useState(false);

  // Sorting
  const sortedBooks = useMemo(() => {
    let sortable = [...books];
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
  }, [books, sortConfig]);

  // Filtering
  const filteredBooks = useMemo(() => {
    setLoading(true);
    const result = sortedBooks.filter((book) =>
      Object.values(book).some((val) =>
        val.toString().toLowerCase().includes(search.toLowerCase())
      )
    );
    setTimeout(() => setLoading(false), 300); // simulate loading delay
    return result;
  }, [search, sortedBooks]);

  const handleSave = (updatedBook) => {
    const updatedBooks = books.map((book, i) =>
      i === updatedBook.index ? updatedBook.data : book
    );
    setBooks(updatedBooks);
    setSelectedBook(null);
  };

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key && prev.direction === "asc") {
        return { key, direction: "desc" };
      }
      return { key, direction: "asc" };
    });
  };

  const isModified = (book, index) => {
    if (!originalBooks) return false;
    return JSON.stringify(book) !== JSON.stringify(originalBooks[index]);
  };

  return (
    <div className="space-y-4">
      {/* Search + row count */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
        <input
          type="text"
          placeholder="Search records..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 rounded w-full md:w-1/3"
        />
        <p className="text-sm text-gray-600">
          Showing {filteredBooks.length} of {books.length} records
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded shadow text-sm md:text-base">
          <thead className="bg-gray-200">
            <tr>
              {["Title", "Author", "Genre", "PublishedYear", "ISBN"].map((col) => (
                <th
                  key={col}
                  className="px-4 py-2 text-left cursor-pointer select-none"
                  onClick={() => handleSort(col)}
                >
                  <div className="flex items-center gap-1">
                    {col}
                    {sortConfig.key === col &&
                      (sortConfig.direction === "asc" ? (
                        <ChevronUp size={14} />
                      ) : (
                        <ChevronDown size={14} />
                      ))}
                  </div>
                </th>
              ))}
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="text-center py-6">
                  <span className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-600 inline-block"></span>
                  <p className="text-gray-600 text-sm mt-2">Loading...</p>
                </td>
              </tr>
            ) : (
              filteredBooks.map((book, i) => (
                <tr
                  key={i}
                  className={`border-t ${
                    isModified(book, i) ? "bg-yellow-100" : ""
                  }`}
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
                      <Eye size={16} /> View
                    </button>
                    <button
                      onClick={() => {
                        setSelectedBook({ index: i, data: book });
                        setIsEditing(true);
                      }}
                      className="flex items-center gap-1 bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                    >
                      <Pencil size={16} /> Edit
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {selectedBook && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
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
