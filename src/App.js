import React, { useState } from 'react';
import './index.css';
import AIAnalysis from './components/AIAnalysis';
import ApprovalWorkflow from './components/ApprovalWorkflow';
import AuditLog from './components/AuditLog';

const TABS = [
  { id:'ai',       label:'AI Analysis',       icon:'🧠', desc:'Classify & assess' },
  { id:'approval', label:'Approval Workflow',  icon:'✅', desc:'Route & approve'   },
  { id:'audit',    label:'Audit Log',          icon:'🔒', desc:'Evidence & trace'  },
];

const LIVE_STATS = [
  { dot:'#22c55e', label:'3 active incidents'    },
  { dot:'#f59e0b', label:'2 awaiting approval'   },
  { dot:'#ef4444', label:'1 P1 critical'         },
  { dot:'#7c6af7', label:'AI classifier online'  },
];

export default function App() {
  const [tab, setTab] = useState('ai');
  const [lastResult, setLastResult] = useState(null);

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', color:'var(--text)' }}>

      {/* ── Top bar ─────────────────────────────────────────────────────── */}
      <div style={{
        borderBottom:'1px solid var(--border)',
        background:'var(--surface)',
        padding:'0 2rem',
        position:'sticky', top:0, zIndex:100,
      }}>
        <div style={{ maxWidth:1100, margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'space-between', height:56 }}>
          {/* Logo */}
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <div style={{
              width:30, height:30, borderRadius:8,
              background:'rgba(124,106,247,0.2)', border:'1px solid rgba(124,106,247,0.4)',
              display:'flex', alignItems:'center', justifyContent:'center', fontSize:16,
            }}>⚡</div>
            <div>
              <div style={{ fontSize:14, fontWeight:800, letterSpacing:'-0.02em', color:'var(--text)' }}>IRS</div>
              <div style={{ fontSize:9, color:'var(--text3)', fontFamily:'var(--font-mono)', letterSpacing:'0.1em', marginTop:-2 }}>INCIDENT RESPONSE</div>
            </div>
          </div>

          {/* Live stats */}
          <div style={{ display:'flex', gap:16 }}>
            {LIVE_STATS.map(s => (
              <div key={s.label} style={{ display:'flex', alignItems:'center', gap:5 }}>
                <div style={{ width:6, height:6, borderRadius:'50%', background:s.dot }} />
                <span style={{ fontSize:11, color:'var(--text2)', fontFamily:'var(--font-mono)' }}>{s.label}</span>
              </div>
            ))}
          </div>

          {/* Structured / Smart / Traceable */}
          <div style={{ fontSize:10, color:'var(--text3)', fontFamily:'var(--font-mono)', letterSpacing:'0.1em' }}>
            STRUCTURED · SMART · TRACEABLE
          </div>
        </div>
      </div>

      {/* ── Page ──────────────────────────────────────────────────────────── */}
      <div style={{ maxWidth:1100, margin:'0 auto', padding:'2rem' }}>

        {/* Pipeline overview strip */}
        <div style={{
          display:'flex', gap:0, marginBottom:'2rem', overflow:'hidden',
          borderRadius:14, border:'1px solid var(--border)', background:'var(--surface)',
        }}>
          {['Signal received','AI analysis','Human approval','Execute','Complete'].map((step,i) => (
            <div key={i} style={{
              flex:1, padding:'12px 14px', textAlign:'center',
              borderRight: i < 4 ? '1px solid var(--border)' : 'none',
              background: i < 2 ? 'rgba(34,197,94,0.06)' : i === 2 ? 'rgba(124,106,247,0.06)' : 'transparent',
            }}>
              <div style={{ fontSize:9, fontFamily:'var(--font-mono)', color:'var(--text3)', marginBottom:3 }}>0{i+1}</div>
              <div style={{ fontSize:11, fontWeight:700, color: i<2 ? '#22c55e' : i===2 ? 'var(--accent2)' : 'var(--text2)' }}>{step}</div>
            </div>
          ))}
        </div>

        {/* Tab bar */}
        <div style={{ display:'flex', gap:6, marginBottom:'1.5rem' }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              display:'flex', alignItems:'center', gap:8,
              padding:'10px 20px', borderRadius:10,
              border: tab===t.id ? '1px solid rgba(124,106,247,0.5)' : '1px solid var(--border)',
              background: tab===t.id ? 'rgba(124,106,247,0.12)' : 'var(--surface)',
              color: tab===t.id ? 'var(--accent2)' : 'var(--text2)',
              fontSize:13, fontWeight:700, cursor:'pointer', transition:'all 0.15s',
            }}>
              <span style={{ fontSize:15 }}>{t.icon}</span>
              <div style={{ textAlign:'left' }}>
                <div style={{ fontSize:12, fontWeight:700 }}>{t.label}</div>
                <div style={{ fontSize:10, fontFamily:'var(--font-mono)', color: tab===t.id ? 'rgba(167,139,250,0.6)' : 'var(--text3)', fontWeight:400 }}>{t.desc}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Tab content */}
        {tab === 'ai'       && <AIAnalysis onAnalyzed={r => { setLastResult(r); }} />}
        {tab === 'approval' && <ApprovalWorkflow defaultSev={lastResult?.verdict || 'P1'} />}
        {tab === 'audit'    && <AuditLog />}

        {/* Cross-module hint */}
        {tab === 'ai' && lastResult && (
          <div style={{
            marginTop:16, padding:'10px 16px', borderRadius:10,
            border:'1px solid rgba(124,106,247,0.3)', background:'rgba(124,106,247,0.07)',
            display:'flex', alignItems:'center', gap:10,
          }}>
            <span style={{ fontSize:13 }}>✅</span>
            <span style={{ fontSize:12, color:'var(--text2)' }}>
              Signal classified as <strong style={{ color:'var(--accent2)' }}>{lastResult.verdict}</strong> — switch to <strong style={{ color:'var(--accent2)' }}>Approval Workflow</strong> to route this incident.
            </span>
            <button onClick={() => setTab('approval')} style={{
              marginLeft:'auto', padding:'5px 12px', borderRadius:8,
              border:'1px solid rgba(124,106,247,0.4)', background:'rgba(124,106,247,0.15)',
              color:'var(--accent2)', fontSize:11, cursor:'pointer', fontFamily:'var(--font-display)', fontWeight:600,
            }}>Go ↗</button>
          </div>
        )}
      </div>
    </div>
  );
}
