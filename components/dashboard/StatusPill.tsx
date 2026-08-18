import { statusCfg, priorityCfg } from './data';

export function StatusPill({ status }: { status: string }) {
  const c = statusCfg[status];
  return (
    <span className="status-pill" style={{ background: c.bg, color: c.color }}>
      <span className="s-dot" style={{ background: c.dot }} />{c.label}
    </span>
  );
}

export function PriorityPill({ priority }: { priority: string }) {
  const c = priorityCfg[priority];
  return (
    <span className="pri-pill" style={{ background: c.bg, color: c.color }}>
      {priority === "express" && "⚡ "}{c.label}
    </span>
  );
}
