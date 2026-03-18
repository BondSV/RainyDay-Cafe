import { SystemMapNode as NodeType } from '../../types/game';

type SystemMapNodeProps = {
  node: NodeType;
  health: number;
  previousHealth?: number;
  active: boolean;
};

function getNodeColors(health: number) {
  if (health >= 70) {
    return {
      border: 'var(--accent-green)',
      glow: 'var(--green-glow)',
      text: 'var(--accent-green)',
    };
  }

  if (health >= 40) {
    return {
      border: 'var(--accent-amber)',
      glow: 'var(--amber-glow)',
      text: 'var(--accent-amber)',
    };
  }

  return {
    border: 'var(--accent-red)',
    glow: 'var(--red-glow)',
    text: 'var(--accent-red)',
  };
}

export function SystemMapNode({ node, health, previousHealth, active }: SystemMapNodeProps) {
  const colors = getNodeColors(health);
  const improved = previousHealth !== undefined && health > previousHealth;
  const worsened = previousHealth !== undefined && health < previousHealth;

  return (
    <g
      className={active ? (improved ? 'animate-node-glow' : worsened ? 'animate-node-shake' : '') : ''}
      style={{ transformOrigin: `${node.x}% ${node.y}%` }}
    >
      <rect
        x={`${node.x - 11}%`}
        y={`${node.y - 8}%`}
        width="22%"
        height="16%"
        rx="10"
        fill="var(--bg-surface-alt)"
        stroke={colors.border}
        strokeWidth="2"
        style={{ filter: `drop-shadow(0 0 10px ${colors.glow})`, transition: 'all 400ms ease' }}
      />
      <text
        x={`${node.x}%`}
        y={`${node.y - 1.5}%`}
        textAnchor="middle"
        fontSize="12"
        fontWeight="600"
        fill="var(--text-primary)"
      >
        {node.label}
      </text>
      <text
        x={`${node.x}%`}
        y={`${node.y + 3.5}%`}
        textAnchor="middle"
        fontSize="11"
        fontFamily="JetBrains Mono"
        fill={colors.text}
      >
        {health}
      </text>
    </g>
  );
}
