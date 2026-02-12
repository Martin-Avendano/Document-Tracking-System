import { useEffect, useState } from 'react';
import '../pages/home.css';

function Home() {
  const [documents, setDocuments] = useState([]);

  useEffect(() => {
    fetch('http://localhost:4000/api/documents')
      .then(response => response.json())
      .then(data => {
        setDocuments(data);
      })
      .catch(err => console.error("Fetch error:", err));
  }, []);

  return (
    <div className="p-6 md:p-12 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto bg-white shadow-md rounded-lg overflow-hidden border border-gray-200">
        
        {/* Header Section */}
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">ODRMS Documents</h1>
          <span className="bg-pop-red text-white text-xs font-bold px-3 py-1 rounded-full">
            {documents.length} Total
          </span>
        </div>

        {/* Table Section */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
                <th className="py-3 px-6 font-semibold">Document Name</th>
                <th className="py-3 px-6 font-semibold">Year</th>
                <th className="py-3 px-6 font-semibold">Category / Type</th>
                <th className="py-3 px-6 font-semibold text-center">Status</th>
              </tr>
            </thead>
            <tbody className="text-gray-700 text-sm font-light">
              {documents.length === 0 ? (
                <tr>
                  <td colSpan="4" className="py-10 text-center text-gray-500 italic">
                    Loading records from ODRMS database...
                  </td>
                </tr>
              ) : (
                documents.map((doc) => (
                  <tr key={doc._id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6 text-left whitespace-nowrap">
                      <span className="font-bold text-gray-900">{doc.name}</span>
                    </td>
                    <td className="py-4 px-6 text-left">
                      <span className="bg-blue-100 text-blue-700 py-1 px-3 rounded-full text-xs font-medium">
                        {doc.year}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-left font-medium">
                      {doc.types}
                    </td>
                    <td className="py-4 px-6 text-center">
                      <button className="text-pop-red hover:underline font-semibold">
                        View Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Home;