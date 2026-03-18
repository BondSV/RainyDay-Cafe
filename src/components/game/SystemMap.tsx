import { systemConnections, systemNodes } from '../../data/nodeMap';
import { deriveNodeHealth } from '../../engine/deriveNodeHealth';
import { SystemNodeId, VisibleMetrics } from '../../types/game';
import { SystemMapConnection } from './SystemMapConnection';
import { SystemMapNode } from './SystemMapNode';

type SystemMapProps = {
  metrics: VisibleMetrics;
  previousMetrics?: VisibleMetrics;
  activeNodes?: SystemNodeId[];
  activeConnections?: string[];
};

export function SystemMap({ metrics, previousMetrics, activeNodes = [], activeConnections = [] }: SystemMapProps) {
  const coordinates = Object.fromEntries(systemNodes.map((node) => [node.id, { x: node.x, y: node.y }]));

  return (
    <section className="panel p-4">
      <div className="mb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">System Map</p>
        <h2 className="text-lg font-semibold text-text-primary">Visible Pressure Across the Café</h2>
      </div>

      <div className="rounded-xl border border-border bg-bg-alt p-2">
        <svg viewBox="0 0 100 100" className="h-[300px] w-full md:h-[360px]" role="img" aria-label="System map">
          {systemConnections.map((connection) => (
            <SystemMapConnection
              key={connection.id}
              connection={connection}
              coordinates={coordinates}
              active={activeConnections.includes(connection.id)}
            />
          ))}

          {systemNodes.map((node) => (
            <SystemMapNode
              key={node.id}
              node={node}
              health={deriveNodeHealth(node.id, metrics)}
              previousHealth={previousMetrics ? deriveNodeHealth(node.id, previousMetrics) : undefined}
              active={activeNodes.includes(node.id)}
            />
          ))}
        </svg>
      </div>
    </section>
  );
}
