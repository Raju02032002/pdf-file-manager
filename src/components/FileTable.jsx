import React from "react";
import FileRow from "./FileRow";

const FileTable = ({ files, refresh }) => {
  return (
    <table style={styles.table}>
      <thead>
        <tr>
          <th style={styles.th}>ID</th>
          <th style={styles.th}>Filename</th>
          <th style={styles.th}>Size</th>
          <th style={styles.th}>Uploaded At</th>
          <th style={styles.th}>Actions</th>
        </tr>
      </thead>

      <tbody>
        {files.map((doc) => (
          <FileRow key={doc.id} doc={doc} refresh={refresh} />
        ))}
      </tbody>
    </table>
  );
};

const styles = {
  table: {
    width: "95%",
    margin: "auto",
    borderCollapse: "collapse",
    background: "#fff",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  th: {
    padding: "12px",
    background: "#f3f4f6",
    fontWeight: "bold",
    textAlign: "center",
    borderBottom: "2px solid #ddd",
  },
};

export default FileTable;
