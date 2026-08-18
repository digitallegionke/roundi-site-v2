'use client';

import { Icon } from './primitives';
import { StatusPill, PriorityPill } from './StatusPill';
import { statusCfg, type Delivery } from './data';

interface DetailDrawerProps {
  delivery: Delivery | null;
  onClose: () => void;
}

export function DetailDrawer({ delivery: d, onClose }: DetailDrawerProps) {
  const sc = d ? statusCfg[d.status] : null;
  const tl = d ? [
    { label: "Order Placed",       time: d.placed,                                                              done: true },
    { label: "Assigned to Driver", time: d.driver !== "Unassigned" ? "Verified" : "Pending",                    done: d.driver !== "Unassigned" },
    { label: "Picked Up",          time: d.status !== "pending" ? "Confirmed" : "Awaiting",                     done: d.status !== "pending" },
    { label: "In Transit",         time: ["in_transit","delivered"].includes(d.status) ? "Active" : d.status === "failed" ? "Failed" : "Pending", done: ["in_transit","delivered"].includes(d.status) },
    { label: "Delivered",          time: d.status === "delivered" ? "Completed ✓" : "Pending",                  done: d.status === "delivered" },
  ] : [];

  return (
    <>
      <div className={`drawer-bg ${d ? "open" : ""}`} onClick={onClose} />
      <aside className={`drawer ${d ? "open" : ""}`}>
        {d && sc && <>
          <div className="drawer-hd">
            <div><div className="drawer-title">{d.id}</div><div className="drawer-sub">Placed {d.placed}</div></div>
            <button className="close-btn" onClick={onClose}><Icon d="M6 18L18 6M6 6l12 12" size={15} /></button>
          </div>
          <div className="drawer-body">
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
              <StatusPill status={d.status} /><PriorityPill priority={d.priority} />
            </div>
            <div className="d-sec">
              <div className="d-sec-title">Customer</div>
              {([["Name", d.customer], ["Phone", d.phone], ["Address", d.address], ["Items", `${d.items} item${d.items > 1 ? "s" : ""}`], ["Value", d.value]] as const).map(([k, v]) => (
                <div className="d-row" key={k}><span className="d-key">{k}</span><span className="d-val">{v}</span></div>
              ))}
            </div>
            <div className="d-sec">
              <div className="d-sec-title">Delivery Details</div>
              {([["Driver", d.driver], ["Vehicle", d.vehicle], ["Distance", d.distance], ["ETA", d.eta]] as const).map(([k, v]) => (
                <div className="d-row" key={k}><span className="d-key">{k}</span><span className="d-val">{v}</span></div>
              ))}
            </div>
            <div className="d-sec">
              <div className="d-sec-title">Timeline</div>
              <div className="timeline">
                {tl.map((t, i) => (
                  <div className="tl-item" key={i}>
                    <div className="tl-line"><div className="tl-dot" style={{ background: t.done ? sc.dot : "#d1d5db" }} /><div className="tl-conn" /></div>
                    <div><div className="tl-label" style={{ color: t.done ? "var(--text)" : "var(--muted)" }}>{t.label}</div><div className="tl-time">{t.time}</div></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="drawer-ft">
            <button className="btn-ghost"><Icon d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" size={14} />Call Driver</button>
            <button className="btn-solid"><Icon d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" size={14} />Track Route</button>
          </div>
        </>}
      </aside>
    </>
  );
}
