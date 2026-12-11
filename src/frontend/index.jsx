import React, { useEffect, useState } from 'react';
import ForgeReconciler, { Text, Heading, Select, SectionMessage, Stack, Strong, Tag } from '@forge/react';
import { invoke } from '@forge/bridge';

function App() {
  const [scenario, setScenario] = useState('database');
  const [incident, setIncident] = useState(null);
  useEffect(() => { invoke('getIncident', { scenario }).then(setIncident).catch(() => setIncident(null)); }, [scenario]);
  return <Stack space="space.200">
    <Heading as="h2">OpsProof · Incident response</Heading>
    <Text>基于合成回放的证据链、Runbook 匹配与策略门控。面板不会执行生产操作。</Text>
    <Select label="Replay scenario" value={scenario} onChange={e => setScenario(e.target.value)} options={[{label:'Database latency',value:'database'},{label:'Payments backlog',value:'payments'},{label:'Storage pressure',value:'storage'}]} />
    {incident ? <>
      <SectionMessage appearance="information"><Text><Strong>假设：</Strong>{incident.hypothesis} 置信度 {incident.confidence}% · Runbook {incident.runbook}</Text></SectionMessage>
      <Heading as="h3">Evidence ledger</Heading>{incident.evidence.map(e => <Text key={e.id}><Strong>{e.id}</Strong> · {e.claim} ({e.source})</Text>)}
      <Heading as="h3">Recovery plan</Heading>{incident.actions.map(a => <Text key={a.title}>{a.blocked ? '⛔ BLOCKED' : '✓ REVIEW'} · {a.title} · {a.risk}</Text>)}
      <Tag text="Synthetic data · dry run" />
    </> : <Text>无法载入演示数据。</Text>}
  </Stack>;
}
ForgeReconciler.render(<App />);
