import React, { useCallback } from 'react';
import { ReactFlow, Background, Controls, applyNodeChanges, applyEdgeChanges } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

const initialNodes = [
  { id: '1', position: { x: 50, y: 150 }, data: { label: 'Siebel UI / View' }, style: { background: '#1e293b', color: '#f3f4f6', border: '1px solid #38bdf8', borderRadius: '8px', padding: '10px 20px' } },
  { id: '2', position: { x: 250, y: 50 }, data: { label: 'Applet (Open UI)' }, style: { background: '#1e293b', color: '#f3f4f6', border: '1px solid #475569', borderRadius: '8px' } },
  { id: '3', position: { x: 250, y: 250 }, data: { label: 'Business Component' }, style: { background: '#1e293b', color: '#f3f4f6', border: '1px solid #475569', borderRadius: '8px' } },
  { id: '4', position: { x: 450, y: 150 }, data: { label: 'Workflow Process' }, style: { background: '#1e293b', color: '#f3f4f6', border: '1px solid #f59e0b', borderRadius: '8px', padding: '10px 20px' } },
  { id: '5', position: { x: 650, y: 50 }, data: { label: 'Java Business Service (JBS)' }, style: { background: '#1e293b', color: '#f3f4f6', border: '1px solid #10b981', borderRadius: '8px' } },
  { id: '6', position: { x: 650, y: 250 }, data: { label: 'EAI REST/SOAP' }, style: { background: '#1e293b', color: '#f3f4f6', border: '1px solid #10b981', borderRadius: '8px' } },
  { id: '7', position: { x: 850, y: 150 }, data: { label: 'Oracle Database' }, style: { background: '#1e293b', color: '#f3f4f6', border: '1px solid #ef4444', borderRadius: '8px', padding: '10px 20px' } },
  { id: '8', position: { x: 850, y: 50 }, data: { label: 'External Microservices' }, style: { background: '#1e293b', color: '#f3f4f6', border: '1px solid #8b5cf6', borderRadius: '8px' } },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: '#94a3b8' } },
  { id: 'e1-3', source: '1', target: '3', animated: true, style: { stroke: '#94a3b8' } },
  { id: 'e2-4', source: '2', target: '4', style: { stroke: '#94a3b8' } },
  { id: 'e3-4', source: '3', target: '4', style: { stroke: '#94a3b8' } },
  { id: 'e4-5', source: '4', target: '5', animated: true, style: { stroke: '#38bdf8' } },
  { id: 'e4-6', source: '4', target: '6', animated: true, style: { stroke: '#38bdf8' } },
  { id: 'e5-8', source: '5', target: '8', animated: true, style: { stroke: '#f59e0b' } },
  { id: 'e6-7', source: '6', target: '7', style: { stroke: '#ef4444' } },
  { id: 'e3-7', source: '3', target: '7', style: { stroke: '#ef4444' }, label: 'SQL Query' },
];

const SystemArchitecture = () => {
  const [nodes, setNodes] = React.useState(initialNodes);
  const [edges, setEdges] = React.useState(initialEdges);

  const onNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );
  const onEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  return (
    <section id="architecture" className="py-24 bg-background border-t border-surfaceHover relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Architecture Visualization</h2>
          <p className="text-textMuted text-lg max-w-2xl">
            Interactive view of a typical Siebel to External System integration flow. Try dragging the nodes.
          </p>
        </div>
        
        <div className="h-[500px] w-full rounded-xl border border-surfaceHover overflow-hidden bg-surface/30">
          <ReactFlow 
            nodes={nodes} 
            edges={edges} 
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            fitView
            colorMode="dark"
          >
            <Background gap={16} size={1} color="#334155" />
            <Controls className="bg-surface border-surfaceHover fill-textMain" />
          </ReactFlow>
        </div>
      </div>
    </section>
  );
};

export default SystemArchitecture;
