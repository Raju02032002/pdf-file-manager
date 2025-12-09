import React, { useState } from "react";

const FileUpload = ({ refresh }) => {
  const [file, setFile] = useState(null);

  const upload = async (e) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    await fetch("http://localhost:1212/documents/upload", {
      method: "POST",
      body: formData,
    });

    setFile(null);
    refresh();
  };

  return (
    <form onSubmit={upload} style={styles.form}>
      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => setFile(e.target.files[0])}
        style={styles.input}
      />

      <button type="submit" style={styles.button}>
        Upload PDF
      </button>
    </form>
  );
};

const styles = {
  form: {
    marginBottom: "25px",
    textAlign: "center",
  },
  input: {
    marginRight: "10px",
  },
  button: {
    padding: "6px 15px",
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default FileUpload;
