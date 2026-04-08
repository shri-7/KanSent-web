import React, { useCallback, useState } from 'react';
import { UploadCloud, File, Loader2 } from 'lucide-react';

export default function FileUpload({ onUpload, isLoading }) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.name.endsWith('.csv')) {
        setSelectedFile(file);
        onUpload(file);
      } else {
        alert("Please upload a CSV file");
      }
    }
  }, [onUpload]);

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      onUpload(e.target.files[0]);
    }
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ marginBottom: '2rem', animationDelay: '0.1s' }}>
      <h2 style={{ marginBottom: '1rem' }} className="text-gradient">Batch Processing</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
        Upload a CSV file containing a "text" column for bulk sentiment analysis.
      </p>

      <form 
        className={`file-upload-wrapper ${dragActive ? "dragover" : ""}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input 
          type="file" 
          accept=".csv" 
          onChange={handleChange}
          disabled={isLoading}
        />
        
        {isLoading ? (
           <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
             <Loader2 size={40} className="text-gradient" style={{ animation: 'spin 1s linear infinite' }} />
             <p style={{ fontWeight: '500' }}>Processing your dataset...</p>
           </div>
        ) : selectedFile ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <File size={40} color="var(--primary)" />
            <p style={{ fontWeight: '500' }}>{selectedFile.name}</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Click or drag a new file to replace</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <UploadCloud size={40} color="var(--primary)" />
            <p style={{ fontWeight: '500', color: "white" }}>Drag & Drop your CSV file here</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>or click to browse</p>
          </div>
        )}
      </form>
    </div>
  );
}
