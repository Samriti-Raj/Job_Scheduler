
import { useState } from "react";

function App() {
  const [jobs, setJobs] = useState([]);
  const [job, setJob] = useState({ id: "", deadline: "", profit: "" });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const addJob = () => {
    if (!job.id || !job.deadline || !job.profit) {
      setError("Please fill all fields");
      return;
    }
    if (jobs.some(j => j.id === job.id)) {
      setError("Job ID already exists");
      return;
    }
    setJobs([...jobs, job]);
    setJob({ id: "", deadline: "", profit: "" });
    setError("");
  };

  const removeJob = (index) => {
    setJobs(jobs.filter((_, i) => i !== index));
    setResult(null);
  };

  const runScheduler = async () => {
    if (jobs.length === 0) {
      setError("Add at least one job");
      return;
    }
    
    setLoading(true);
    setError("");
    
    try {
      const res = await fetch("http://localhost:8080/schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobs }),
      });
      
      if (!res.ok) throw new Error("Backend error");
      
      const data = await res.json();
      setResult(data);
    } catch (e) {
      setError("Backend not reachable. Make sure backend is running on port 8080");
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const clearAll = () => {
    setJobs([]);
    setResult(null);
    setError("");
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1e293b 0%, #581c87 50%, #1e293b 100%)',
      color: 'white',
      padding: '2rem',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    },
    maxWidth: {
      maxWidth: '1000px',
      margin: '0 auto'
    },
    header: {
      textAlign: 'center',
      marginBottom: '3rem'
    },
    title: {
      fontSize: '3rem',
      fontWeight: 'bold',
      background: 'linear-gradient(to right, #c084fc, #f472b6)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      marginBottom: '0.5rem'
    },
    subtitle: {
      color: '#9ca3af',
      fontSize: '1rem'
    },
    card: {
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      borderRadius: '1rem',
      padding: '1.5rem',
      marginBottom: '1.5rem',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      boxShadow: '0 20px 50px rgba(0, 0, 0, 0.3)'
    },
    sectionTitle: {
      fontSize: '1.5rem',
      fontWeight: '600',
      marginBottom: '1rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    inputGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1rem',
      marginBottom: '1rem'
    },
    inputGroup: {
      display: 'flex',
      flexDirection: 'column'
    },
    label: {
      fontSize: '0.875rem',
      color: '#d1d5db',
      marginBottom: '0.5rem'
    },
    input: {
      width: '100%',
      background: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '0.5rem',
      padding: '0.75rem',
      color: 'white',
      fontSize: '1rem',
      outline: 'none'
    },
    button: {
      width: '100%',
      background: 'linear-gradient(to right, #a855f7, #ec4899)',
      color: 'white',
      fontWeight: '600',
      padding: '0.75rem',
      borderRadius: '0.5rem',
      border: 'none',
      cursor: 'pointer',
      fontSize: '1rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
      transition: 'transform 0.2s'
    },
    buttonGreen: {
      width: '100%',
      background: 'linear-gradient(to right, #10b981, #059669)',
      color: 'white',
      fontWeight: '600',
      padding: '1rem',
      borderRadius: '0.5rem',
      border: 'none',
      cursor: 'pointer',
      fontSize: '1rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
      marginTop: '1.5rem',
      transition: 'transform 0.2s'
    },
    error: {
      marginTop: '1rem',
      background: 'rgba(239, 68, 68, 0.2)',
      border: '1px solid rgba(239, 68, 68, 0.5)',
      borderRadius: '0.5rem',
      padding: '0.75rem',
      color: '#fca5a5'
    },
    jobItem: {
      background: 'rgba(255, 255, 255, 0.05)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '0.5rem',
      padding: '1rem',
      marginBottom: '0.75rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      transition: 'background 0.2s'
    },
    jobBadge: {
      background: 'rgba(168, 85, 247, 0.2)',
      borderRadius: '50%',
      width: '50px',
      height: '50px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'bold',
      color: '#d8b4fe'
    },
    jobInfo: {
      flex: 1,
      marginLeft: '1rem',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '1rem'
    },
    clearButton: {
      background: 'transparent',
      color: '#f87171',
      border: 'none',
      cursor: 'pointer',
      fontSize: '0.875rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.25rem'
    },
    deleteButton: {
      background: 'transparent',
      color: '#f87171',
      border: 'none',
      cursor: 'pointer',
      fontSize: '1.25rem',
      padding: '0.5rem'
    },
    resultCard: {
      background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.4), rgba(16, 185, 129, 0.4))',
      backdropFilter: 'blur(10px)',
      borderRadius: '1rem',
      padding: '1.5rem',
      border: '1px solid rgba(16, 185, 129, 0.3)',
      boxShadow: '0 20px 50px rgba(0, 0, 0, 0.3)'
    },
    resultGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '1.5rem',
      marginBottom: '1.5rem'
    },
    resultBox: {
      background: 'rgba(255, 255, 255, 0.1)',
      borderRadius: '0.75rem',
      padding: '1.5rem'
    },
    emptyState: {
      textAlign: 'center',
      padding: '3rem',
      color: '#9ca3af'
    },
    timeline: {
      background: 'rgba(255, 255, 255, 0.05)',
      borderRadius: '0.75rem',
      padding: '1rem',
      marginTop: '1.5rem'
    },
    timelineItem: {
      background: 'linear-gradient(135deg, #a855f7, #ec4899)',
      borderRadius: '0.5rem',
      padding: '0.5rem 1rem',
      fontWeight: 'bold',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      margin: '0.25rem',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.maxWidth}>
        
        {/* Header */}
        <div style={styles.header}>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <span style={{ fontSize: '3rem' }}>💼</span>
            <h1 style={styles.title}>Job Scheduler</h1>
          </div>
          <p style={styles.subtitle}>Optimize your job scheduling with greedy algorithm</p>
        </div>

        {/* Add Job Card */}
        <div style={styles.card}>
          <h2 style={styles.sectionTitle}>
            <span>➕</span>
            Add New Job
          </h2>
          
          <div style={styles.inputGrid}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Job ID</label>
              <input
                style={styles.input}
                placeholder="e.g., J1"
                value={job.id}
                onChange={(e) => setJob({ ...job, id: e.target.value.toUpperCase() })}
                onKeyPress={(e) => e.key === 'Enter' && addJob()}
              />
            </div>
            
            <div style={styles.inputGroup}>
              <label style={styles.label}>Deadline</label>
              <input
                type="number"
                min="1"
                style={styles.input}
                placeholder="Time units"
                value={job.deadline}
                onChange={(e) => setJob({ ...job, deadline: e.target.value })}
                onKeyPress={(e) => e.key === 'Enter' && addJob()}
              />
            </div>
            
            <div style={styles.inputGroup}>
              <label style={styles.label}>Profit</label>
              <input
                type="number"
                min="0"
                style={styles.input}
                placeholder="Amount"
                value={job.profit}
                onChange={(e) => setJob({ ...job, profit: e.target.value })}
                onKeyPress={(e) => e.key === 'Enter' && addJob()}
              />
            </div>
          </div>

          <button
            onClick={addJob}
            style={styles.button}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <span>➕</span>
            Add Job to Queue
          </button>

          {error && (
            <div style={styles.error}>
              ⚠️ {error}
            </div>
          )}
        </div>

        {/* Jobs List */}
        {jobs.length > 0 && (
          <div style={styles.card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 style={styles.sectionTitle}>
                <span>📋</span>
                Job Queue ({jobs.length})
              </h2>
              <button onClick={clearAll} style={styles.clearButton}>
                🗑️ Clear All
              </button>
            </div>

            <div>
              {jobs.map((j, i) => (
                <div
                  key={i}
                  style={styles.jobItem}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'}
                >
                  <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                    <div style={styles.jobBadge}>{j.id}</div>
                    <div style={styles.jobInfo}>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.25rem' }}>📅 Deadline</div>
                        <div style={{ fontWeight: '600' }}>{j.deadline} time units</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.25rem' }}>💰 Profit</div>
                        <div style={{ fontWeight: '600' }}>{j.profit}</div>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => removeJob(i)} style={styles.deleteButton}>
                    ❌
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={runScheduler}
              disabled={loading}
              style={{
                ...styles.buttonGreen,
                opacity: loading ? 0.6 : 1,
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
              onMouseEnter={(e) => !loading && (e.currentTarget.style.transform = 'scale(1.02)')}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              {loading ? (
                <>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTop: '2px solid white',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }} />
                  Processing...
                </>
              ) : (
                <>
                  <span>▶️</span>
                  Run Scheduler Algorithm
                </>
              )}
            </button>
          </div>
        )}

        {/* Results */}
        {result && (
          <div style={styles.resultCard}>
            <h2 style={{ ...styles.sectionTitle, color: '#6ee7b7' }}>
              <span>📊</span>
              Optimization Results
            </h2>
            
            <div style={styles.resultGrid}>
              <div style={styles.resultBox}>
                <div style={{ fontSize: '0.875rem', color: '#d1d5db', marginBottom: '0.5rem' }}>Optimal Job Order</div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                  {result.order || "None"}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.5rem' }}>
                  Jobs scheduled in sequence
                </div>
              </div>
              
              <div style={styles.resultBox}>
                <div style={{ fontSize: '0.875rem', color: '#d1d5db', marginBottom: '0.5rem' }}>Total Profit</div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#6ee7b7', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span>💵</span>
                  {result.profit}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.5rem' }}>
                  Maximum achievable profit
                </div>
              </div>
            </div>

            {result.order && (
              <div style={styles.timeline}>
                <div style={{ fontSize: '0.875rem', color: '#d1d5db', marginBottom: '0.75rem' }}>⏱️ Execution Timeline</div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {result.order.split(',').map((jobId, idx) => (
                    <div key={idx} style={styles.timelineItem}>
                      <span style={{ fontSize: '0.75rem', color: '#e9d5ff' }}>T{idx + 1}</span>
                      <span>{jobId}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Empty State */}
        {jobs.length === 0 && !result && (
          <div style={styles.emptyState}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📭</div>
            <p style={{ fontSize: '1.125rem' }}>No jobs in queue</p>
            <p style={{ fontSize: '0.875rem' }}>Add jobs above to start scheduling</p>
          </div>
        )}
      </div>
      
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default App;