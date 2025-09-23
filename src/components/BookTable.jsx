import { useState } from "react";

export default function BookTable({ books, setBooks }) {

  const handleEdit = (rowIndex, field, value) => {
    const updatedBooks = [...books];
    updatedBooks[rowIndex][field] = value;
    setBooks(updatedBooks);
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded shadow">
        <thead className="bg-gray-200">
          <tr>
            {["Title","Author","Genre","PublishedYear","ISBN"].map((col) => (
              <th key={col} className="px-4 py-2 text-left">{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {books.map((book, i) => (
            <tr key={i} className="border-t">
              {Object.keys(book).map((field) => (
                <td key={field} className="px-4 py-2">
                  <input 
                    className="w-full border rounded px-1 py-0.5"
                    value={book[field]}
                    onChange={(e) => handleEdit(i, field, e.target.value)}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
