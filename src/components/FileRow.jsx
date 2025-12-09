import React from "react";

const FileRow = ({ doc, refresh }) => {
  const downloadFile = () => {
    window.location.href = `http://localhost:1212/documents/${doc.id}`;
  };

  const deleteFile = async () => {
    await fetch(`http://localhost:1212/documents/${doc.id}`, {
      method: "DELETE",
    });
    refresh();
  };

  return (
    <tr style={styles.row}>
      <td style={styles.td}>{doc.id}</td>
      <td style={styles.td}>{doc.filename}</td>
      <td style={styles.td}>{(doc.filesize / 1024).toFixed(2)} KB</td>
      <td style={styles.td}>{doc.createdAt.replace("T", " ").slice(0, 19)}</td>
      <td style={styles.td}>
        <button onClick={downloadFile} style={styles.download}>
          Download
        </button>
        <button onClick={deleteFile} style={styles.delete}>
          Delete
        </button>
      </td>
    </tr>
  );
};

const styles = {
  row: {
    borderBottom: "1px solid #ddd",
  },
  td: {
    padding: "12px",
    textAlign: "center",
  },
  download: {
    marginRight: "10px",
    padding: "6px 12px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  delete: {
    padding: "6px 12px",
    background: "#dc2626",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default FileRow;
