'use client';

import { useEffect, useRef, useState } from 'react';
import type { GraphData, GraphNode } from '@/types/agency';

interface GraphClientProps {
  data: GraphData;
}

export function GraphClient({ data }: GraphClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    let cleanup = false;

    import('react-force-graph-2d').then((mod) => {
      if (cleanup || !containerRef.current) return;

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const ForceGraph2D = (mod.default || mod) as any;
      container.innerHTML = '';

      /* eslint-disable @typescript-eslint/no-explicit-any */
      ForceGraph2D(container)
        .graphData(data)
        .nodeId((n: any) => n.id)
        .nodeLabel((n: any) => `${n.emoji} ${n.name}`)
        .backgroundColor('rgba(0,0,0,0)')
        .linkColor(() => 'rgba(255,255,255,0.08)')
        .linkWidth(1.5)
        .linkDirectionalParticles(3)
        .linkDirectionalParticleWidth(2)
        .linkDirectionalParticleColor(() => 'rgba(0,212,255,0.6)')
        .nodeCanvasObjectMode(() => 'replace')
        .nodeCanvasObject((node: any, ctx: CanvasRenderingContext2D, globalScale: number) => {
          const nodeR = node.type === 'agent' ? 10 : 7;

          ctx.shadowBlur = 15;
          ctx.shadowColor = node.color;

          ctx.beginPath();
          ctx.arc(node.x ?? 0, node.y ?? 0, nodeR, 0, 2 * Math.PI);
          ctx.fillStyle = `${node.color}33`;
          ctx.fill();
          ctx.strokeStyle = node.color;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.shadowBlur = 0;

          ctx.font = `${Math.max(12 / globalScale, 5)}px serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(node.emoji, node.x ?? 0, node.y ?? 0);

          if (globalScale > 0.6) {
            const fontSize = Math.max(11 / globalScale, 3);
            ctx.font = `${fontSize}px JetBrains Mono, monospace`;
            ctx.fillStyle = node.color;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            ctx.fillText(node.name, node.x ?? 0, (node.y ?? 0) + nodeR + 2);
          }
        })
        .onNodeClick((node: any) => {
          setSelectedNode((prev: GraphNode | null) => prev?.id === node.id ? null : node as GraphNode);
        })
        .width(width)
        .height(height);
      /* eslint-enable @typescript-eslint/no-explicit-any */
    });

    return () => {
      cleanup = true;
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [mounted, data]);

  return (
    <div style={{ position: 'relative' }}>
      <div
        className="graph-container"
        ref={containerRef}
        id="agency-graph"
        style={{ cursor: 'grab' }}
      >
        {!mounted && (
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            height: '100%', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)',
            fontSize: 13,
          }}>
            <span>Initializing graph engine</span>
            <span className="terminal-cursor" style={{ marginLeft: 8 }} />
          </div>
        )}
      </div>

      {selectedNode && (
        <div style={{
          position: 'absolute', top: 16, right: 16, width: 260,
          background: 'rgba(11,11,24,0.95)', backdropFilter: 'blur(20px)',
          border: `1px solid ${selectedNode.color}30`,
          borderRadius: 'var(--radius-md)', padding: '20px',
          boxShadow: `0 0 30px ${selectedNode.color}15`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: selectedNode.color, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              {selectedNode.type}
            </div>
            <button
              onClick={() => setSelectedNode(null)}
              style={{ color: 'var(--text-muted)', fontSize: 16, lineHeight: 1 }}
              aria-label="Close panel"
            >
              ×
            </button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <span style={{ fontSize: 28 }}>{selectedNode.emoji}</span>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>
              {selectedNode.name}
            </div>
          </div>
          <a
            href={`/${selectedNode.type === 'agent' ? 'agents' : 'skills'}/${selectedNode.id.split(':')[1]}`}
            style={{
              display: 'block', textAlign: 'center', padding: '8px 14px',
              borderRadius: 'var(--radius-sm)', fontSize: 12, fontFamily: 'var(--font-mono)',
              background: `${selectedNode.color}15`, border: `1px solid ${selectedNode.color}30`,
              color: selectedNode.color,
            }}
          >
            View Full Profile →
          </a>
        </div>
      )}
    </div>
  );
}
