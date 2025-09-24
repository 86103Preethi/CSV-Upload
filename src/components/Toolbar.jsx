import { CSVLink } from "react-csv";
import { ArrowDownFromLine,ListRestart } from 'lucide-react';

export default function Toolbar({ books, setBooks, originalBooks }) {
  const handleReset = () => {
    console.log("Resetting edits...",originalBooks);
    setBooks(originalBooks);
  };

  return (
    <div className="flex gap-4 items-center mb-4 text-xs">
      <button
        onClick={handleReset}
        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
      >
        <span className="flex gap-2"><ListRestart size={16}/>Reset All Edits</span>
      </button>

      <CSVLink
        data={books}
        filename={"edited_books.csv"}
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
      >
        <span className="flex gap-2"><ArrowDownFromLine size={16}/>CSV</span>
      </CSVLink>
    </div>
  );
}
