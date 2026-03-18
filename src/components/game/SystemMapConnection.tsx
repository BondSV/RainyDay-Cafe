import { SystemMapConnection as ConnectionType } from '../../types/game';

type SystemMapConnectionProps = {
  connection: ConnectionType;
  coordinates: Record<string, { x: number; y: number }>;
  active: boolean;
};

export function SystemMapConnection({ connection, coordinates, active }: SystemMapConnectionProps) {
  const from = coordinates[connection.from];
  const to = coordinates[connection.to];

  if (!from || !to) {
    return null;
  }

  return (
    <line
      x1={from.x}
      y1={from.y}
      x2={to.x}
      y2={to.y}
      className={active ? 'animate-connection-pulse' : ''}
      stroke="var(--border-default)"
      strokeWidth="1.5"
    />
  );
}
