import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ResultsDisplay({ singleResult, batchResult }) {
  
  if (!singleResult && !batchResult) return null;

  return (
    <div className="glass-panel animate-fade-in" style={{ marginBottom: '2rem', animationDelay: '0.2s' }}>
      <h2 style={{ marginBottom: '1.5rem' }} className="text-gradient">Analysis Results</h2>

      {singleResult && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.15)', borderRadius: '12px' }}>
            <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Input Text</h4>
            <p style={{ fontSize: '1.1rem' }}>"{singleResult.original_text}"</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.15)', borderRadius: '12px', textAlign: 'center' }}>
              <h4 style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>Detected Language</h4>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.1)'}}>{singleResult.detected_language}</span>
            </div>
            
            <div style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.15)', borderRadius: '12px', textAlign: 'center' }}>
              <h4 style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>Overall Sentiment</h4>
              <span className={`badge ${singleResult.sentiment}`}>
                {singleResult.sentiment} ({(singleResult.confidence * 100).toFixed(1)}%)
              </span>
            </div>
            
            <div style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.15)', borderRadius: '12px', textAlign: 'center' }}>
              <h4 style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>Resolution Method</h4>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.1)', fontWeight: 'normal' }}>
                {singleResult.method && singleResult.method.replace('_', ' ')}
              </span>
            </div>
          </div>
        </div>
      )}

      {batchResult && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: '100%', maxWidth: '300px' }}>
              <Pie 
                data={{
                  labels: ['Positive', 'Negative', 'Neutral'],
                  datasets: [{
                    data: [
                      batchResult.summary.positive || 0,
                      batchResult.summary.negative || 0,
                      batchResult.summary.neutral || 0
                    ],
                    backgroundColor: [
                      'rgba(45, 183, 90, 0.8)',
                      'rgba(230, 60, 88, 0.8)',
                      'rgba(100, 150, 200, 0.8)'
                    ],
                    borderColor: [
                      'rgba(45, 183, 90, 1)',
                      'rgba(230, 60, 88, 1)',
                      'rgba(100, 150, 200, 1)'
                    ],
                    borderWidth: 1
                  }]
                }}
                options={{
                  plugins: {
                    legend: { labels: { color: 'white' } }
                  }
                }}
              />
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.15)', borderRadius: '12px', textAlign: 'center' }}>
              <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Total Records Processed</h4>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>{batchResult.total_rows}</p>
            </div>
            
            <div style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.15)', borderRadius: '12px', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <button 
                className="btn-primary" 
                style={{ width: '100%' }}
                onClick={() => {
                  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(batchResult.data, null, 2));
                  const dlAnchorElem = document.createElement('a');
                  dlAnchorElem.setAttribute("href",     dataStr     );
                  dlAnchorElem.setAttribute("download", "sentiment_results.json");
                  dlAnchorElem.click();
                }}
              >
                Download JSON
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
