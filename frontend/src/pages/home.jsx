import { useEffect, useState } from 'react';

function Home() {
  const [documents, setDocuments] = useState([]);

  useEffect(() => {
    // Make sure this is HTTP and the port matches your backend
    fetch('http://localhost:4000/api/documents')
      .then(response => response.json())
      .then(data => {
        console.log("Data loaded into React:", data);
        setDocuments(data);
      })
      .catch(err => console.error("Fetch error:", err));
  }, []);

  return (
    <div>
      <h1>Documents</h1>
      {documents.length === 0 ? <p>Loading...</p> : (
        documents.map(document => (
          <div key={document._id}>
            <h4>{document.name}</h4>
            <h3>{document.title}</h3>
            <p>{document.year}</p>
            <p>{document.types}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Home;