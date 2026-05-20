import React, { useState } from 'react';
import { WORKFLOWS, DOT_COLOR, nowTime } from '../data';
import { Card, Label, SevBadge, Avatar, TlDot } from './UI';

const NODE_STYLE = {
  done:    { bg:'rgba(34,197,94,0.12)',   border:'rgba(34,197,94,0.4)',   op:1   },
  active:  { bg:'rgba(124,106,247,0.12)', border:'rgba(124,106,247,0.6)', op:1   },
  pending: { bg:'var(--surface2)',        border:'var(--border)',          op:0.4 },
  rejected:{ bg:'rgba(239,68,68,0.12)',   border:'rgba(239,68,68,0.4)',   op:1   },
};

export default function ApprovalWorkflow({ defaultSev }) {
  const [sev, setSev]         = useState(defaultSev || 'P1');
  const [overrides, setOv]    = useState({ P1:{}, P2:{}, P3:{} });
  const [extraTl, setExtraTl] = useState({ P1:[], P2:[], P3:[] });

  const w  = WORKFLOWS[sev];
  const ov = overrides[sev];
  const tl = [...w.timeline, ...extraTl[sev]];

  const getNodeState = i => ov['node'+i] || w.steps[i].state;
  const getApvState  = i => ov['a'+i]    || w.approvers[i].state;

  function approve(idx) {
    const a = w.approvers[idx];
    const ni = idx + 2;
    const newOv = { ...ov, ['a'+idx]:'done', ['node'+ni]:'done' };
    const next = ni + 1;
    if (next < w.steps.length) newOv['node'+next] = 'active';

    const allDone = w.approvers.every((_,i) =>
      i === idx ? true : (newOv['a'+i] || w.approvers[i].state) === 'done');
    if (allDone) newOv['node'+(w.steps.length-1)] = 'active';

    setOv({ ...overrides, [sev]: newOv });
    setExtraTl({ ...extraTl, [sev]: [
      ...extraTl[sev],
      { dot:'green', event:`${a.name} approved — moving to next stage`, time: nowTime() },
      ...(allDone ? [{ dot:'blue', event:'All approvals complete — ready to execute', time: nowTime() }] : []),
    ]});
  }

  function reject(idx) {
    const a = w.approvers[idx];
    setOv({ ...overrides, [sev]: { ...ov, ['a'+idx]:'rejected', ['node'+(idx+2)]:'rejected' } });
    setExtraTl({ ...extraTl, [sev]: [
      ...extraTl[sev],
      { dot:'amber', event:`${a.name} rejected — escalating and re-routing`, time: nowTime() },
    ]});
  }

  return (
    <div>
      {/* Severity toggle */}
      <Card style={{ marginBottom:12 }}>
        <Label>Incident severity</Label>
        <div style={{ display:'flex', gap:8, marginBottom:16 }}>
          {['P1','P2','P3'].map(s => (
            <button key={s} onClick={() => setSev(s)} style={{
              padding:'6px 18px', borderRadius:20,
              border: sev===s ? '1px solid var(--accent)' : '1px solid var(--border)',
              background: sev===s ? 'rgba(124,106,247,0.15)' : 'transparent',
              color: sev===s ? 'var(--accent2)' : 'var(--text3)',
              fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'var(--font-mono)',
              transition:'all 0.15s',
            }}>{s} — {s==='P1'?'Critical':s==='P2'?'High':'Low'}</button>
          ))}
        </div>

        {/* Pipeline nodes */}
        <Label>Approval pipeline</Label>
        <div style={{ display:'flex', alignItems:'center', overflowX:'auto', paddingBottom:4, gap:0 }}>
          {w.steps.map((step, i) => {
            const st = getNodeState(i);
            const ns = NODE_STYLE[st] || NODE_STYLE.pending;
            return (
              <React.Fragment key={i}>
                <div style={{ display:'flex', flexDirection:'column', alignItems:'center', minWidth:96 }}>
                  <div style={{
                    width:76, height:76, borderRadius:12,
                    border: st==='active' ? `2px solid ${ns.border}` : `1px solid ${ns.border}`,
                    background: ns.bg, opacity: ns.op,
                    display:'flex', flexDirection:'column', alignItems:'center',
                    justifyContent:'center', gap:3,
                  }}>
                    <span style={{ fontSize:17 }}>{st==='done'?'✓':step.icon}</span>
                    <span style={{ fontSize:10, fontWeight:600, color:'var(--text)', textAlign:'center', lineHeight:1.2 }}>{step.label}</span>
                    <span style={{ fontSize:9, color:'var(--text3)', fontFamily:'var(--font-mono)' }}>
                      {st==='done'?'done':st==='rejected'?'rejected':step.sub}
                    </span>
                  </div>
                  <span style={{ fontSize:9, color:'var(--text3)', marginTop:5, fontFamily:'var(--font-mono)' }}>{i+1}</span>
                </div>
                {i < w.steps.length-1 && (
                  <svg width="28" height="14" viewBox="0 0 28 14" fill="none" style={{ margin:'0 2px', marginBottom:18, flexShrink:0 }}>
                    <path d="M0 7h22M17 2l5 5-5 5" stroke="var(--border2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </Card>

      {/* Approvers + Escalation */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:12 }}>
        <Card>
          <Label>Approver queue</Label>
          {w.approvers.map((a,i) => {
            const st = getApvState(i);
            return (
              <div key={i} style={{
                display:'flex', alignItems:'center', gap:10, padding:'10px 0',
                borderBottom: i < w.approvers.length-1 ? '1px solid var(--border)' : 'none',
              }}>
                <Avatar initials={a.initials} color={a.color} size={34} />
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, fontWeight:600, color:'var(--text)' }}>{a.name}</div>
                  <div style={{ fontSize:11, color:'var(--text2)' }}>{a.role}</div>
                  <div style={{ fontSize:10, color:'var(--text3)', fontFamily:'var(--font-mono)' }}>SLA: {a.sla}</div>
                </div>
                <div style={{ display:'flex', gap:5 }}>
                  {st==='done'    && <span style={{ padding:'3px 10px', borderRadius:20, background:'rgba(34,197,94,0.15)', color:'#22c55e', fontSize:10, fontFamily:'var(--font-mono)' }}>approved</span>}
                  {st==='rejected'&& <span style={{ padding:'3px 10px', borderRadius:20, background:'rgba(239,68,68,0.15)', color:'#ef4444', fontSize:10, fontFamily:'var(--font-mono)' }}>rejected</span>}
                  {st==='waiting' && <span style={{ padding:'3px 10px', borderRadius:20, background:'var(--surface2)', color:'var(--text3)', fontSize:10, fontFamily:'var(--font-mono)' }}>waiting</span>}
                  {st==='active'  && (
                    <>
                      <button onClick={()=>approve(i)} style={{ padding:'4px 10px', borderRadius:8, border:'1px solid rgba(34,197,94,0.4)', background:'rgba(34,197,94,0.12)', color:'#22c55e', fontSize:11, cursor:'pointer' }}>Approve</button>
                      <button onClick={()=>reject(i)}  style={{ padding:'4px 10px', borderRadius:8, border:'1px solid var(--border2)', background:'transparent', color:'var(--text2)', fontSize:11, cursor:'pointer' }}>Reject</button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </Card>

        <Card>
          <Label>Escalation rules</Label>
          {w.escalations.map((e,i) => (
            <div key={i} style={{
              display:'flex', gap:8, padding:'8px 10px', borderRadius:8,
              background:'var(--surface2)', marginBottom:6, fontSize:12, color:'var(--text2)',
            }}>
              <span style={{ fontSize:14, flexShrink:0 }}>{e.icon}</span>
              <span>{e.text}</span>
            </div>
          ))}
        </Card>
      </div>

      {/* Timeline */}
      <Card>
        <Label>Approval timeline</Label>
        {tl.map((t,i) => (
          <div key={i} style={{
            display:'flex', gap:10, padding:'8px 0',
            borderBottom: i < tl.length-1 ? '1px solid var(--border)' : 'none',
            alignItems:'flex-start',
          }}>
            <TlDot color={DOT_COLOR[t.dot] || '#4a4a66'} />
            <div>
              <div style={{ fontSize:12, color:'var(--text)' }}>{t.event}</div>
              <div style={{ fontSize:10, color:'var(--text3)', fontFamily:'var(--font-mono)' }}>{t.time}</div>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}
