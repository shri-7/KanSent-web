import React, { useState } from 'react';
import TextInput from './components/TextInput';
import FileUpload from './components/FileUpload';
import ResultsDisplay from './components/ResultsDisplay';
import api from './api/axios';

export default function App() {
  const [isLoadingMain, setIsLoadingMain] = useState(false);
  const [isLoadingUpload, setIsLoadingUpload] = useState(false);
  const [singleResult, setSingleResult] = useState(null);
  const [batchResult, setBatchResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const handlePredict = async (text) => {
    setIsLoadingMain(true);
    setSingleResult(null);
    setBatchResult(null);
    setErrorMsg(null);
    try {
      const response = await api.post('/predict', { text });
      setSingleResult(response.data);
    } catch (error) {
      setErrorMsg(error.response?.data?.error || "Failed to communicate with the server");
    } finally {
      setIsLoadingMain(false);
    }
  };

  const handleUpload = async (file) => {
    setIsLoadingUpload(true);
    setSingleResult(null);
    setBatchResult(null);
    setErrorMsg(null);
    
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const response = await api.post('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setBatchResult(response.data);
    } catch (error) {
      setErrorMsg(error.response?.data?.error || "Failed to process the CSV file");
    } finally {
      setIsLoadingUpload(false);
    }
  };

  return (
    <div className="container animate-fade-in">
      <header style={{ textAlign: 'center', marginBottom: '3rem', paddingTop: '2rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '1rem', textShadow: '0 4px 20px rgba(138, 75, 255, 0.4)' }}>
          KanSent AI
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
          A highly accurate, hybrid Machine Learning and Transformer-based Sentiment Analysis Platform specialized for Kannada text.
        </p>
      </header>

      {errorMsg && (
        <div style={{ background: 'var(--negative-bg)', border: '1px solid var(--negative)', color: 'var(--negative)', padding: '1rem', borderRadius: '8px', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>
          {errorMsg}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <TextInput onSubmit={handlePredict} isLoading={isLoadingMain} />
          <FileUpload onUpload={handleUpload} isLoading={isLoadingUpload} />
        </div>
        
        <div>
          <ResultsDisplay singleResult={singleResult} batchResult={batchResult} />
        </div>
      </div>
    </div>
  );
}
