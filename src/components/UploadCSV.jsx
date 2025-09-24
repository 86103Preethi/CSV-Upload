import Papa from "papaparse";

export default function UploadCSV({ setBooks, setOriginalBooks, setLoading }) {

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        setBooks(results.data);
        setOriginalBooks(results.data);
        setLoading(false);
      },
    });
  };

  return (
    <div className="mb-4 text-center">
      {/* <label>Upload your CSV file here !!</label> */}
      <input 
        type="file" 
        accept=".csv" 
        onChange={handleFileUpload} 
        className="border p-2 rounded bg-white shadow-sm"
      />
    </div>
  );
}
