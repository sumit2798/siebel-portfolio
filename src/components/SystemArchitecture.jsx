import React, { useCallback } from 'react';
import { ReactFlow, Background, Controls, applyNodeChanges, applyEdgeChanges, Handle, Position, MarkerType, MiniMap } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Monitor, Workflow, Database, Cpu, Activity, Box, Server, Globe } from 'lucide-react';

// Centralized icon map for nodes
const iconMap = {
  monitor: <Monitor className="w-5 h-5 text-blue-400" />,
  workflow: <Workflow className="w-5 h-5 text-orange-400" />,
  database: <Database className="w-5 h-5 text-red-400" />,
  cpu: <Cpu className="w-5 h-5 text-green-400" />,
  activity: <Activity className="w-5 h-5 text-teal-400" />,
  box: <Box className="w-5 h-5 text-purple-400" />,
  server: <Server className="w-5 h-5 text-gray-300" />,
  mongo: <Database className="w-5 h-5 text-green-500" />
};

// Custom Node Component for stunning UI
const CustomNode = ({ data }) => {
  return (
    <div className={`px-4 py-3 rounded-xl border shadow-2xl ${data.bgColor} ${data.borderColor} flex items-center gap-4 backdrop-blur-md bg-opacity-90 min-w-[220px]`}>
      <Handle type="target" position={Position.Left} className="!w-2 !h-2 !bg-primary !border-none" />
      <div className={`p-2.5 rounded-lg bg-background border border-surfaceHover flex items-center justify-center shadow-inner overflow-hidden relative`}>
        <div className="absolute inset-0 bg-primary/10 blur-xl"></div>
        {iconMap[data.iconType] || <Server className="w-5 h-5" />}
      </div>
      <div>
        <div className="font-bold text-sm text-textMain tracking-wide">{data.label}</div>
        <div className="text-xs text-textMuted mt-0.5">{data.sublabel}</div>
      </div>
      <Handle type="source" position={Position.Right} className="!w-2 !h-2 !bg-primary !border-none" />
    </div>
  );
};

const nodeTypes = {
  custom: CustomNode,
};

const initialNodes = [
  { id: '1', type: 'custom', position: { x: 50, y: 150 }, data: { label: 'Siebel Open UI', sublabel: 'Client Dashboard', borderColor: 'border-blue-500/30', bgColor: 'bg-surface', iconType: 'monitor' } },
  { id: '2', type: 'custom', position: { x: 350, y: 150 }, data: { label: 'Workflow Manager', sublabel: 'Business Logic & Rules', borderColor: 'border-orange-500/30', bgColor: 'bg-surface', iconType: 'workflow' } },
  { id: '3', type: 'custom', position: { x: 350, y: 350 }, data: { label: 'Oracle Database', sublabel: 'Relational Operations', borderColor: 'border-red-500/30', bgColor: 'bg-surface', iconType: 'database' } },
  { id: '4', type: 'custom', position: { x: 650, y: 50 }, data: { label: 'Java Business Service', sublabel: 'SQL & Backend Processes', borderColor: 'border-green-500/30', bgColor: 'bg-surface', iconType: 'cpu' } },
  { id: '5', type: 'custom', position: { x: 950, y: 50 }, data: { label: 'Apache NiFi', sublabel: 'Data Router & ETL', borderColor: 'border-teal-500/30', bgColor: 'bg-surface', iconType: 'activity' } },
  { id: '6', type: 'custom', position: { x: 950, y: 250 }, data: { label: 'ERP System', sublabel: 'Staffing Matrix', borderColor: 'border-purple-500/30', bgColor: 'bg-surface', iconType: 'box' } },
  { id: '7', type: 'custom', position: { x: 1250, y: 150 }, data: { label: 'Apache Kafka', sublabel: 'Event Streaming Engine', borderColor: 'border-gray-400/30', bgColor: 'bg-surface', iconType: 'server' } },
  { id: '8', type: 'custom', position: { x: 1550, y: 150 }, data: { label: 'MongoDB', sublabel: 'Vector / NoSQL Sink', borderColor: 'border-green-500/40', bgColor: 'bg-surface', iconType: 'mongo' } },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#3b82f6', strokeWidth: 2 } },
  { id: 'e2-3', source: '2', target: '3', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#ef4444', strokeWidth: 2 }, label: 'SQL Query', labelStyle: { fill: '#f3f4f6', fontWeight: 600 }, labelBgStyle: { fill: '#1f2937' } },
  { id: 'e2-4', source: '2', target: '4', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#10b981', strokeWidth: 2 } },
  { id: 'e4-5', source: '4', target: '5', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#14b8a6', strokeWidth: 2 }, label: 'REST API', labelStyle: { fill: '#f3f4f6', fontWeight: 600 }, labelBgStyle: { fill: '#1f2937' } },
  { id: 'e6-5', source: '6', target: '5', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#a855f7', strokeWidth: 2 }, label: 'Sync', labelStyle: { fill: '#f3f4f6', fontWeight: 600 }, labelBgStyle: { fill: '#1f2937' } },
  { id: 'e5-7', source: '5', target: '7', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#e5e7eb', strokeWidth: 2 }, label: 'Event Stream', labelStyle: { fill: '#f3f4f6', fontWeight: 600 }, labelBgStyle: { fill: '#1f2937' } },
  { id: 'e7-8', source: '7', target: '8', animated: true, markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: '#22c55e', strokeWidth: 2 }, label: 'Data Sink', labelStyle: { fill: '#f3f4f6', fontWeight: 600 }, labelBgStyle: { fill: '#1f2937' } },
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
    <section id="architecture" className="py-24 bg-background border-t border-surfaceHover relative overflow-hidden">
      {/* Background flare */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Pipeline Architecture Visualization</h2>
          <p className="text-textMuted text-lg max-w-2xl">
            An interactive topology of the custom event-driven streaming architecture developed to bridge native Siebel structures to modern distributed backends using Apache Kafka and NiFi.
          </p>
        </div>
        
        <div className="h-[600px] w-full rounded-2xl border border-surfaceHover overflow-hidden bg-surface/20 shadow-2xl backdrop-blur-sm">
          <ReactFlow 
            nodes={nodes} 
            edges={edges} 
            nodeTypes={nodeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            fitView
            colorMode="dark"
            minZoom={0.5}
            maxZoom={1.5}
          >
            <Background gap={20} size={1} color="#334155" />
            <Controls className="bg-surface border-surfaceHover fill-textMain shadow-md" />
            <MiniMap 
              className="bg-surface/80 border-surfaceHover !mask-none !rounded-xl overflow-hidden" 
              maskColor="rgba(10, 15, 29, 0.7)"
              nodeColor="#3b82f6" 
            />
          </ReactFlow>
        </div>
      </div>
    </section>
  );
};

export default SystemArchitecture;
