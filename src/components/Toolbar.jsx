import { CSVLink } from "react-csv";

export default function Toolbar({ books, setBooks, originalBooks }) {
  const handleReset = () => {
    console.log("Resetting edits...",originalBooks);
    setBooks(originalBooks);
  };

  return (
    <div className="flex justify-between items-center mb-4">
      <button
        onClick={handleReset}
        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
      >
        Reset All Edits
      </button>

      <CSVLink
        data={books}
        filename={"edited_books.csv"}
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
      >
        Download CSV
      </CSVLink>
    </div>
  );
}
