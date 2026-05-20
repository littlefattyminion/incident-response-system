import React, { useState } from 'react';
import { classify, EXAMPLES } from '../data';
import { Card, Label, SevBadge, PriBadge, Avatar } from './UI';

const BAR_COLOR = { P1:'#ef4444', P2:'#f59e0b', P3:'#22c55e' };

export default function AIAnalysis({ onAnalyzed }) {
  const [input, setInput]   = useState('');
  const [result, setResult] = useState(null);
  const [exIdx, setExIdx]   = useState(0);

  function analyze() {
    if (!input.trim()) return;
    const r = classify(input);
    setResult(r);
    onAnalyzed && onAnalyzed(r);
  }

  function loadExample() {
    const txt = EXAMPLES[exIdx % EXAMPLES.length];
    setInput(txt);
    setExIdx(exIdx + 1);
    setResult(null);
  }

  return (
    <div>
      {/* Input */}
      <Card style={{ marginBottom: 12 }}>
        <Label>Paste incident signal</Label>
        <textarea
          value={input}
          onChange={e => { setInput(e.target.value); setResult(null); }}
          placeholder="e.g. PagerDuty alert: payment-service error rate exceeded 15% for 3 minutes. 12,000 users affected. Revenue impact $4k/min…"
          style={{
            width: '100%', minHeight: 88,
            background: 'var(--surface2)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '10px 14px', fontSize: 13, color: 'var(--text)',
            resize: 'vertical', outline: 'none', marginBottom: 12,
            fontFamily: 'var(--font-display)',
          }}
        />
        <div style={{ display:'flex', gap:8 }}>
          <button onClick={analyze} style={{
            padding:'8px 18px', borderRadius:8, border:'1px solid var(--accent)',
            background:'rgba(124,106,247,0.12)', color:'var(--accent2)', fontSize:13,
            fontWeight:600, cursor:'pointer', fontFamily:'var(--font-display)',
          }}>Analyze signal ↗</button>
          <button onClick={loadExample} style={{
            padding:'8px 18px', borderRadius:8, border:'1px solid var(--border2)',
            background:'transparent', color:'var(--text2)', fontSize:13,
            cursor:'pointer', fontFamily:'var(--font-display)',
          }}>Load example</button>
        </div>
      </Card>

      {result && (
        <>
          {/* Severity + Impact */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:12 }}>
            <Card>
              <Label>Severity classification</Label>
              {['P1','P2','P3'].map(p => (
                <div key={p} style={{ display:'flex', alignItems:'center', gap:8, marginBottom:9 }}>
                  <SevBadge sev={p} />
                  <div style={{ flex:1, height:5, background:'var(--surface2)', borderRadius:3, overflow:'hidden' }}>
                    <div style={{ width: result.confidence[p]+'%', height:'100%', background: BAR_COLOR[p], borderRadius:3, transition:'width 0.5s ease' }} />
                  </div>
                  <span style={{ fontSize:11, color:'var(--text3)', fontFamily:'var(--font-mono)', minWidth:32, textAlign:'right' }}>{result.confidence[p]}%</span>
                </div>
              ))}
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', paddingTop:10, borderTop:'1px solid var(--border)', marginTop:4 }}>
                <span style={{ fontSize:12, color:'var(--text2)' }}>Verdict</span>
                <SevBadge sev={result.verdict} large />
              </div>
            </Card>

            <Card>
              <Label>Impact assessment</Label>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
                {[['Users affected', result.impact.users], ['Revenue/min', result.impact.revenue],
                  ['Region', result.impact.region], ['Service', result.impact.service]].map(([l,v]) => (
                  <div key={l} style={{ background:'var(--surface2)', borderRadius:8, padding:'8px 10px' }}>
                    <div style={{ fontSize:10, color:'var(--text3)', marginBottom:3, fontFamily:'var(--font-mono)' }}>{l}</div>
                    <div style={{ fontSize:13, fontWeight:600, color:'var(--text)' }}>{v}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Keywords + Stakeholders */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:12 }}>
            <Card>
              <Label>Signal keywords detected</Label>
              <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
                {result.keywords.map(k => (
                  <span key={k} style={{
                    padding:'3px 10px', borderRadius:6, fontSize:11,
                    background:'rgba(124,106,247,0.12)', color:'var(--accent2)',
                    border:'1px solid rgba(124,106,247,0.25)',
                    fontFamily:'var(--font-mono)',
                  }}>{k}</span>
                ))}
              </div>
            </Card>

            <Card>
              <Label>Stakeholder routing</Label>
              <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
                {result.stakeholders.map((s,i) => (
                  <div key={i} style={{
                    display:'inline-flex', alignItems:'center', gap:6,
                    padding:'4px 10px', borderRadius:20,
                    border:'1px solid var(--border2)',
                    background:'var(--surface2)',
                  }}>
                    <Avatar initials={s.initials} color={s.color} size={22} />
                    <span style={{ fontSize:11, color:'var(--text)' }}>{s.name}</span>
                    <span style={{ fontSize:10, color:'var(--text3)' }}>{s.role}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Recommendations */}
          <Card>
            <Label>Recommended actions</Label>
            {result.recommendations.map((r,i) => (
              <div key={i} style={{
                display:'flex', alignItems:'flex-start', gap:10,
                padding:'9px 0', borderBottom: i < result.recommendations.length-1 ? '1px solid var(--border)' : 'none',
              }}>
                <span style={{ fontSize:10, color:'var(--text3)', fontFamily:'var(--font-mono)', minWidth:20, marginTop:2 }}>0{i+1}</span>
                <span style={{ fontSize:13, color:'var(--text)', flex:1, lineHeight:1.5 }}>
                  {r.action}<PriBadge pri={r.priority} />
                </span>
              </div>
            ))}
          </Card>
        </>
      )}
    </div>
  );
}
