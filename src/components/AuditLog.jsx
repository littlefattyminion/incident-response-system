import React, { useState } from 'react';
import { Card, Label, SevBadge, Avatar, TlDot } from './UI';
import { DOT_COLOR, nowTime } from '../data';

const INCIDENTS = [
  {
    id:'INC-0041', sev:'P1', title:'Payment service timeout — Europe region',
    service:'payment-service', region:'EU-West', users:'12,000', revenue:'$4k/min',
    opened:'09:41:02', resolved:'10:12:44', duration:'31m 42s',
    approvers:[
      { name:'Alex Kim',    initials:'AK', color:'#7c6af7', action:'Approved', time:'09:46:11' },
      { name:'Sarah Chen',  initials:'SC', color:'#ef4444', action:'Approved', time:'09:51:33' },
      { name:'Marcus Reid', initials:'MR', color:'#f59e0b', action:'Approved', time:'09:58:02' },
    ],
    flags:['payment-eu-killswitch → OFF', 'checkout-v2-eu → OFF', 'retry-limit → 3'],
    timeline:[
      { dot:'blue',  event:'Signal ingested from PagerDuty',                       time:'09:41:02' },
      { dot:'blue',  event:'AI classified P1 — confidence 87%',                    time:'09:41:08' },
      { dot:'green', event:'Alex Kim approved (Eng Lead)',                          time:'09:46:11' },
      { dot:'green', event:'Sarah Chen approved (VP Eng)',                          time:'09:51:33' },
      { dot:'green', event:'Marcus Reid approved (Finance)',                        time:'09:58:02' },
      { dot:'blue',  event:'Feature flags toggled via LaunchDarkly',               time:'09:58:15' },
      { dot:'green', event:'Error rate returned to baseline (0.2%)',               time:'10:04:38' },
      { dot:'green', event:'Incident resolved — all channels synced',              time:'10:12:44' },
    ],
  },
  {
    id:'INC-0040', sev:'P2', title:'Auth latency spike — US-East',
    service:'auth-service', region:'US-East', users:'3,200', revenue:'Unknown',
    opened:'09:30:14', resolved:'09:58:07', duration:'27m 53s',
    approvers:[
      { name:'Alex Kim', initials:'AK', color:'#7c6af7', action:'Approved', time:'09:35:22' },
    ],
    flags:['auth-rate-limit-east → 500rps', 'login-fallback → ON'],
    timeline:[
      { dot:'blue',  event:'Signal ingested from monitoring tool',                 time:'09:30:14' },
      { dot:'blue',  event:'AI classified P2 — confidence 74%',                   time:'09:30:20' },
      { dot:'green', event:'Alex Kim approved (Eng Lead)',                         time:'09:35:22' },
      { dot:'blue',  event:'Rate limit flag applied via LaunchDarkly',            time:'09:35:40' },
      { dot:'green', event:'p99 latency back to 130ms',                           time:'09:52:14' },
      { dot:'green', event:'Incident resolved',                                    time:'09:58:07' },
    ],
  },
  {
    id:'INC-0038', sev:'P3', title:'Dashboard load degradation',
    service:'analytics-ui', region:'Global', users:'~200', revenue:'None',
    opened:'08:55:33', resolved:'11:30:00', duration:'2h 34m',
    approvers:[
      { name:'Jamie Park', initials:'JP', color:'#22c55e', action:'Approved', time:'09:10:45' },
    ],
    flags:['analytics-cache → WARM', 'lazy-load-charts → ON'],
    timeline:[
      { dot:'blue',  event:'Signal ingested from email alert',                    time:'08:55:33' },
      { dot:'blue',  event:'AI classified P3 — confidence 91%',                   time:'08:55:39' },
      { dot:'green', event:'Jamie Park approved (Team Lead)',                      time:'09:10:45' },
      { dot:'blue',  event:'Cache warm flag toggled',                              time:'09:11:02' },
      { dot:'green', event:'Load time improved to 2.1s',                          time:'10:44:18' },
      { dot:'green', event:'Incident resolved',                                    time:'11:30:00' },
    ],
  },
];

export default function AuditLog() {
  const [selected, setSelected] = useState(INCIDENTS[0].id);
  const inc = INCIDENTS.find(i => i.id === selected);

  return (
    <div>
      {/* Incident list */}
      <Card style={{ marginBottom:12 }}>
        <Label>Resolved incidents</Label>
        {INCIDENTS.map(inc => (
          <div key={inc.id} onClick={() => setSelected(inc.id)} style={{
            display:'flex', alignItems:'center', gap:10, padding:'10px 0',
            borderBottom:'1px solid var(--border)', cursor:'pointer',
            transition:'opacity 0.15s',
            opacity: selected===inc.id ? 1 : 0.6,
          }}>
            <SevBadge sev={inc.sev} />
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:600, color:'var(--text)' }}>{inc.title}</div>
              <div style={{ fontSize:10, color:'var(--text3)', fontFamily:'var(--font-mono)' }}>{inc.id} · {inc.service} · {inc.duration}</div>
            </div>
            {selected===inc.id && (
              <span style={{ fontSize:10, padding:'2px 8px', borderRadius:20, background:'rgba(124,106,247,0.15)', color:'var(--accent2)', fontFamily:'var(--font-mono)' }}>viewing</span>
            )}
          </div>
        ))}
        {/* last row no border */}
        <div style={{ height:1 }} />
      </Card>

      {inc && (
        <>
          {/* Summary metrics */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10, marginBottom:12 }}>
            {[
              ['Severity', <SevBadge sev={inc.sev} key="s" />],
              ['Duration', inc.duration],
              ['Users affected', inc.users],
              ['Revenue impact', inc.revenue],
            ].map(([l,v]) => (
              <Card key={l} style={{ textAlign:'center' }}>
                <div style={{ fontSize:10, color:'var(--text3)', fontFamily:'var(--font-mono)', marginBottom:6 }}>{l}</div>
                <div style={{ fontSize:14, fontWeight:700, color:'var(--text)' }}>{v}</div>
              </Card>
            ))}
          </div>

          {/* Approvals + Flags */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:12 }}>
            <Card>
              <Label>Approval chain</Label>
              {inc.approvers.map((a,i) => (
                <div key={i} style={{
                  display:'flex', alignItems:'center', gap:8, padding:'8px 0',
                  borderBottom: i < inc.approvers.length-1 ? '1px solid var(--border)' : 'none',
                }}>
                  <Avatar initials={a.initials} color={a.color} size={28} />
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:12, fontWeight:600, color:'var(--text)' }}>{a.name}</div>
                    <div style={{ fontSize:10, color:'var(--text3)', fontFamily:'var(--font-mono)' }}>{a.time}</div>
                  </div>
                  <span style={{ fontSize:10, padding:'2px 8px', borderRadius:20, background:'rgba(34,197,94,0.15)', color:'#22c55e', fontFamily:'var(--font-mono)' }}>{a.action}</span>
                </div>
              ))}
            </Card>

            <Card>
              <Label>Feature flags toggled</Label>
              {inc.flags.map((f,i) => (
                <div key={i} style={{
                  padding:'7px 10px', borderRadius:8, background:'var(--surface2)',
                  marginBottom:6, fontSize:12, color:'var(--text)', fontFamily:'var(--font-mono)',
                  border:'1px solid var(--border)',
                }}>
                  {f}
                </div>
              ))}
            </Card>
          </div>

          {/* Full timeline */}
          <Card>
            <Label>Full audit timeline — {inc.id}</Label>
            {inc.timeline.map((t,i) => (
              <div key={i} style={{
                display:'flex', gap:10, padding:'8px 0',
                borderBottom: i < inc.timeline.length-1 ? '1px solid var(--border)' : 'none',
                alignItems:'flex-start',
              }}>
                <TlDot color={DOT_COLOR[t.dot] || '#4a4a66'} />
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:12, color:'var(--text)' }}>{t.event}</div>
                  <div style={{ fontSize:10, color:'var(--text3)', fontFamily:'var(--font-mono)' }}>{t.time}</div>
                </div>
              </div>
            ))}
            <div style={{ paddingTop:12, marginTop:4, borderTop:'1px solid var(--border)', display:'flex', gap:8 }}>
              <button onClick={() => window.print()} style={{
                padding:'6px 14px', borderRadius:8, border:'1px solid var(--border2)',
                background:'transparent', color:'var(--text2)', fontSize:11,
                cursor:'pointer', fontFamily:'var(--font-display)',
              }}>Export report</button>
              <span style={{ fontSize:11, color:'var(--text3)', alignSelf:'center', fontFamily:'var(--font-mono)' }}>
                Opened {inc.opened} → Resolved {inc.resolved}
              </span>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
