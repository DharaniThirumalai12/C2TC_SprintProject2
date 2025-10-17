import React from 'react';
import './CertificateList.css';

const CertificateList = ({ certificates, fetchCertificates, setEditingCertificate }) => {
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/certificate/${id}`, { method: 'DELETE' });
      fetchCertificates();
    } catch (error) {
      console.error('Error deleting certificate:', error);
    }
  };

  return (
    <div className="certificate-list-container">
      <h2>Certificate Records</h2>
      {certificates.length === 0 ? (
        <p className="no-data">No certificates available.</p>
      ) : (
        <div className="certificate-grid">
          {certificates.map((cert) => (
            <div key={cert.id} className="certificate-card">
              <div className="certificate-details">
                <h3>{cert.studentName}</h3>
                <p><strong>Roll No:</strong> {cert.rollNo}</p>
                <p><strong>Course:</strong> {cert.course}</p>
                <p><strong>Branch:</strong> {cert.branch}</p>
                <p><strong>Company:</strong> {cert.company}</p>
                <p><strong>Issue Date:</strong> {cert.issueDate}</p>
                <p><strong>Grade:</strong> {cert.grade}</p>
              </div>
              <div className="card-buttons">
                <button className="edit-btn" onClick={() => setEditingCertificate(cert)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => handleDelete(cert.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CertificateList;
