import React, { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

export default function TextInput({ onSubmit, isLoading }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onSubmit(text);
    }
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ marginBottom: '2rem' }}>
      <h2 style={{ marginBottom: '1rem' }} className="text-gradient">Quick Analysis</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
        Enter a single sentence in Kannada or Code-mixed English/Kannada to instantly analyze its sentiment.
      </p>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '12px' }}>
        <input 
          type="text" 
          placeholder="e.g. ನಾನು ತುಂಬಾ ಸಂತೋಷವಾಗಿದ್ದೇನೆ (I am very happy)" 
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={isLoading}
        />
        <button 
          type="submit" 
          className="btn-primary" 
          disabled={!text.trim() || isLoading}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '120px', justifyContent: 'center' }}
        >
          {isLoading ? <Loader2 size={18} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} /> : <Send size={18} />}
          Analyze
        </button>
      </form>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}} />
    </div>
  );
}
