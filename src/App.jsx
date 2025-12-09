import React, { useEffect, useState } from "react";
import FileUpload from "./components/FileUpload";
import FileTable from "./components/FileTable";

const App = () => {
  const [files, setFiles] = useState([]);

  const loadFiles = async () => {
    const res = await fetch("http://localhost:1212/documents");
    const data = await res.json();
    setFiles(data);
  };

  useEffect(() => {
    loadFiles();
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Document Manager</h1>

      <FileUpload refresh={loadFiles} />

      <FileTable files={files} refresh={loadFiles} />
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: "#eef2ff",
    minHeight: "100vh",
    padding: "30px",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },
};

export default App;
