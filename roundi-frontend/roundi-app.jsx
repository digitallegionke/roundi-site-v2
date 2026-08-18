import { useState } from "react";

// ─── SHARED PRIMITIVES ────────────────────────────────────────────────────────
const Logo = ({ white = false }) => (
  <svg width="110" height="32" viewBox="0 0 120 32" fill="none">
    <path d="M8 6C8 6 4 10 4 16C4 22 8 26 8 26" stroke={white ? "white" : "#1a3a2a"} strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M14 4C14 4 8 10 8 16C8 22 14 28 14 28" stroke={white ? "white" : "#1a3a2a"} strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M20 6C20 6 16 10 16 16C16 22 20 26 20 26" stroke={white ? "rgba(183,228,199,0.9)" : "#52b788"} strokeWidth="2.5" strokeLinecap="round"/>
    <text x="28" y="22" fontFamily="'Playfair Display', Georgia, serif" fontSize="18" fontWeight="700" fill={white ? "white" : "#1a3a2a"}>Roundi</text>
  </svg>
);

const Icon = ({ d, size = 16, stroke = "currentColor", fill = "none", sw = 1.8 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

// ─── DELIVERY DATA ────────────────────────────────────────────────────────────
const deliveriesData = [
  { id:"DEL-8821", customer:"Kevin Njiru",    phone:"0723 482 342", address:"Umoja, Nairobi, Nairobi County",     driver:"Henry Nduati",    vehicle:"KCA 789C", status:"in_transit", eta:"2:15 PM", placed:"Today, 11:32 AM",      items:3, value:"KES 4,200",  distance:"8.2 km",  priority:"standard" },
  { id:"DEL-8820", customer:"Amina Osei",     phone:"0711 234 567", address:"Westlands, Nairobi",                 driver:"David Kipchoge",  vehicle:"KBZ 123A", status:"delivered",  eta:"1:48 PM", placed:"Today, 10:14 AM",      items:1, value:"KES 1,800",  distance:"4.1 km",  priority:"standard" },
  { id:"DEL-8819", customer:"James Mwenda",   phone:"0701 998 112", address:"Kasarani, Nairobi County",           driver:"Alice Mwangi",    vehicle:"KDG 456B", status:"delivered",  eta:"12:20 PM",placed:"Today, 9:05 AM",       items:5, value:"KES 9,600",  distance:"12.7 km", priority:"express"  },
  { id:"DEL-8818", customer:"Grace Wanjiku",  phone:"0733 876 543", address:"Athi River, Machakos County",        driver:"Brian Okoro",     vehicle:"KBW 901C", status:"pending",    eta:"4:00 PM", placed:"Today, 12:55 PM",      items:2, value:"KES 3,100",  distance:"28.4 km", priority:"express"  },
  { id:"DEL-8817", customer:"Samuel Kamau",   phone:"0722 345 678", address:"Kilimani, Nairobi",                  driver:"Franklin Kyalo",  vehicle:"KCA 789C", status:"in_transit", eta:"2:45 PM", placed:"Today, 12:10 PM",      items:4, value:"KES 7,500",  distance:"5.8 km",  priority:"standard" },
  { id:"DEL-8816", customer:"Fatuma Hassan",  phone:"0755 112 334", address:"South B, Nairobi",                   driver:"Unassigned",      vehicle:"—",        status:"failed",     eta:"—",       placed:"Today, 8:45 AM",       items:2, value:"KES 2,400",  distance:"6.3 km",  priority:"standard" },
  { id:"DEL-8815", customer:"Peter Ochieng",  phone:"0742 667 889", address:"Ruaka, Kiambu County",               driver:"Henry Nduati",    vehicle:"KCA 789C", status:"delivered",  eta:"11:10 AM",placed:"Today, 8:00 AM",       items:1, value:"KES 950",    distance:"18.6 km", priority:"standard" },
  { id:"DEL-8814", customer:"Lydia Cherono",  phone:"0731 002 445", address:"Langata, Nairobi",                   driver:"Eve Wambui",      vehicle:"KCC 234D", status:"pending",    eta:"3:30 PM", placed:"Today, 1:20 PM",       items:3, value:"KES 5,300",  distance:"9.1 km",  priority:"express"  },
  { id:"DEL-8813", customer:"Tobias Njoroge", phone:"0790 445 667", address:"Embakasi, Nairobi",                  driver:"David Otieno",    vehicle:"KBT 678E", status:"in_transit", eta:"2:00 PM", placed:"Today, 11:00 AM",      items:2, value:"KES 3,750",  distance:"11.2 km", priority:"standard" },
  { id:"DEL-8812", customer:"Monica Achieng", phone:"0718 334 556", address:"Thika Road Mall, Nairobi",           driver:"Alice Mwangi",    vehicle:"KDG 456B", status:"delivered",  eta:"10:45 AM",placed:"Yesterday, 4:30 PM",   items:6, value:"KES 12,800", distance:"14.3 km", priority:"express"  },
];

const statusCfg = {
  pending:    { label:"Pending",    color:"#92400e", bg:"#fffbeb", dot:"#d97706" },
  in_transit: { label:"In Transit", color:"#1e40af", bg:"#eff6ff", dot:"#3b82f6" },
  delivered:  { label:"Delivered",  color:"#14532d", bg:"#f0fdf4", dot:"#22c55e" },
  failed:     { label:"Failed",     color:"#7f1d1d", bg:"#fef2f2", dot:"#ef4444" },
};
const priorityCfg = {
  standard: { label:"Standard", color:"#374151", bg:"#f3f4f6" },
  express:  { label:"Express",  color:"#7c3aed", bg:"#f5f3ff" },
};

// ─── DRIVER DATA ──────────────────────────────────────────────────────────────
const driversData = [
  { id:1, name:"David Kipchoge", status:"active",      deliveries:8,  rating:4.9, lastActive:"26m ago", today:1 },
  { id:2, name:"Alice Mwangi",   status:"active",      deliveries:8,  rating:4.9, lastActive:"26m ago", today:1 },
  { id:3, name:"Brian Okoro",    status:"active",      deliveries:5,  rating:4.5, lastActive:"2h ago",  today:0 },
  { id:4, name:"Cynthia Njeri",  status:"blacklisted", deliveries:12, rating:4.8, lastActive:"1h ago",  today:3 },
  { id:5, name:"David Otieno",   status:"inactive",    deliveries:20, rating:4.6, lastActive:"30m ago", today:4 },
  { id:6, name:"Eve Wambui",     status:"inactive",    deliveries:2,  rating:4.3, lastActive:"5h ago",  today:0 },
  { id:7, name:"Franklin Kyalo", status:"dormant",     deliveries:15, rating:4.7, lastActive:"45m ago", today:2 },
  { id:8, name:"Grace Kamau",    status:"inactive",    deliveries:1,  rating:4.2, lastActive:"8h ago",  today:0 },
  { id:9, name:"Henry Nduati",   status:"active",      deliveries:25, rating:5.0, lastActive:"10m ago", today:5 },
];

// ─── ALL STYLES ───────────────────────────────────────────────────────────────
const styles = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --forest:      #1a3a2a;
  --forest-lt:   #234d38;
  --sage:        #52b788;
  --sage-pale:   #e8f5ed;
  --sage-border: #c3e6cb;
  --cream:       #f4f7f5;
  --text:        #1c3329;
  --text-mid:    #3d5a4a;
  --muted:       #7a9e8a;
  --border:      #dde8e2;
  --white:       #ffffff;
  --red:         #e53e3e;
  --amber:       #d97706;
  --radius:      12px;
  --sidebar-w:   220px;
  --ease:        0.18s ease;
}

html, body { height: 100%; }
body { font-family:'DM Sans',sans-serif; background:var(--cream); color:var(--text); }

/* ─── AUTH ─── */
.auth-layout { display:grid; grid-template-columns:1fr 1fr; min-height:100vh; }
.auth-hero {
  position:relative;
  background:linear-gradient(135deg,var(--forest) 0%,#2d6a4f 60%,#52b788 100%);
  display:flex; flex-direction:column; justify-content:space-between;
  padding:40px; overflow:hidden;
}
.hero-img-bg {
  position:absolute; inset:0;
  background:linear-gradient(135deg,rgba(26,58,42,.85) 0%,rgba(82,183,136,.4) 100%),
    repeating-linear-gradient(45deg,transparent,transparent 10px,rgba(255,255,255,.02) 10px,rgba(255,255,255,.02) 11px);
}
.auth-hero-content { position:relative; z-index:1; }
.auth-tagline { margin-top:auto; padding-top:60px; }
.auth-tagline h1 {
  font-family:'Playfair Display',serif;
  font-size:clamp(28px,4vw,48px); color:white; line-height:1.15; margin-bottom:32px;
}
.feature-grid { display:grid; grid-template-columns:1fr 1fr; gap:20px; }
.feature-item h3 { font-size:14px; font-weight:600; color:white; margin-bottom:4px; }
.feature-item p  { font-size:12px; color:rgba(255,255,255,.7); line-height:1.4; }
.auth-panel { background:white; display:flex; align-items:center; justify-content:center; padding:40px; }
.auth-form-wrap { width:100%; max-width:400px; }
.auth-form-wrap h2 { font-family:'Playfair Display',serif; font-size:clamp(24px,3vw,36px); color:var(--forest); margin-bottom:6px; }
.auth-subtitle { color:var(--muted); font-size:14px; margin-bottom:32px; }
.form-group { margin-bottom:18px; }
.form-group label { display:block; font-size:13px; font-weight:500; color:var(--text); margin-bottom:6px; }
.form-input {
  width:100%; padding:12px 14px;
  border:1.5px solid var(--border); border-radius:8px;
  font-family:'DM Sans',sans-serif; font-size:14px; color:var(--text);
  background:#fafafa; outline:none;
  transition:border-color .2s, box-shadow .2s;
}
.form-input:focus { border-color:var(--sage); box-shadow:0 0 0 3px rgba(82,183,136,.15); background:white; }
.form-input::placeholder { color:#b0c4ba; }
.input-wrap { position:relative; }
.input-wrap .form-input { padding-right:40px; }
.eye-btn { position:absolute; right:12px; top:50%; transform:translateY(-50%); background:none; border:none; cursor:pointer; color:var(--muted); padding:2px; }
.form-row { display:flex; align-items:center; justify-content:space-between; margin-bottom:20px; font-size:13px; }
.remember-wrap { display:flex; align-items:center; gap:8px; color:var(--text); }
.remember-wrap input { accent-color:var(--forest); }
.forgot-link { color:var(--sage); text-decoration:none; font-weight:500; }
.forgot-link:hover { color:var(--forest); }
.btn-auth {
  width:100%; padding:14px;
  background:var(--forest); color:white; border:none; border-radius:50px;
  font-family:'DM Sans',sans-serif; font-size:15px; font-weight:600;
  cursor:pointer; transition:background .2s,transform .1s; letter-spacing:.3px;
}
.btn-auth:hover { background:var(--forest-lt); transform:translateY(-1px); }
.btn-auth:active { transform:translateY(0); }
.auth-switch { text-align:center; margin-top:20px; font-size:13px; color:var(--muted); }
.auth-switch a { color:var(--sage); font-weight:600; text-decoration:none; cursor:pointer; }
.terms-text { font-size:12px; color:var(--muted); margin-bottom:18px; line-height:1.5; }
.terms-text a { color:var(--sage); text-decoration:none; font-weight:500; }

/* ─── SHELL / SIDEBAR ─── */
.shell { display:flex; min-height:100vh; }

.sidebar {
  width:var(--sidebar-w); background:white; border-right:1px solid var(--border);
  display:flex; flex-direction:column;
  position:fixed; top:0; left:0; bottom:0; z-index:200;
  transition:transform .28s cubic-bezier(.4,0,.2,1);
}
.sidebar.sb-closed { transform:translateX(-100%); }

.sb-overlay {
  display:none; position:fixed; inset:0;
  background:rgba(0,0,0,.38); z-index:199; backdrop-filter:blur(2px);
}
.sb-overlay.show { display:block; }

.sb-logo    { padding:22px 20px 14px; }
.sb-section { padding:4px 20px 8px; font-size:10.5px; font-weight:600; text-transform:uppercase; letter-spacing:.9px; color:var(--muted); }

.nav-item {
  display:flex; align-items:center; justify-content:space-between;
  padding:9px 20px; cursor:pointer; font-size:13.5px; color:var(--text-mid);
  transition:background var(--ease); border-right:3px solid transparent;
}
.nav-item:hover { background:#f2f7f4; }
.nav-item.active { background:var(--sage-pale); color:var(--forest); font-weight:600; border-right-color:var(--sage); }
.nav-left  { display:flex; align-items:center; gap:10px; }
.nav-badge { background:var(--forest); color:white; font-size:10px; font-weight:700; padding:1px 7px; border-radius:20px; }
.nav-badge.red { background:var(--red); }

.sb-foot { margin-top:auto; border-top:1px solid var(--border); padding:10px 0; }
.user-row { display:flex; align-items:center; gap:10px; padding:12px 20px; cursor:pointer; }
.u-avatar { width:34px; height:34px; border-radius:50%; background:linear-gradient(135deg,var(--forest),var(--sage)); display:flex; align-items:center; justify-content:center; color:white; font-size:12px; font-weight:700; flex-shrink:0; }
.u-name  { font-size:12.5px; font-weight:600; color:var(--text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.u-email { font-size:11px; color:var(--muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }

/* ─── MAIN AREA ─── */
.main { margin-left:var(--sidebar-w); flex:1; display:flex; flex-direction:column; min-height:100vh; }

.topbar {
  display:none; align-items:center; justify-content:space-between;
  padding:13px 16px; background:white; border-bottom:1px solid var(--border);
  position:sticky; top:0; z-index:100;
}
.burger {
  display:flex; align-items:center; justify-content:center;
  width:36px; height:36px; border:1px solid var(--border); border-radius:8px;
  background:white; cursor:pointer;
}

/* ─── PAGE HEADER ─── */
.page-head {
  padding:28px 32px 0;
  display:flex; align-items:flex-start; justify-content:space-between;
  flex-wrap:wrap; gap:14px;
}
.page-head h1 { font-family:'Playfair Display',serif; font-size:26px; color:var(--forest); line-height:1.1; }
.page-head p  { font-size:13px; color:var(--muted); margin-top:3px; }
.head-right { display:flex; gap:10px; flex-wrap:wrap; align-items:center; }

/* ─── BUTTONS ─── */
.btn-ghost {
  padding:9px 15px; border:1.5px solid var(--border); border-radius:8px;
  background:white; font-family:'DM Sans',sans-serif; font-size:13px; font-weight:500; color:var(--text-mid);
  cursor:pointer; display:flex; align-items:center; gap:6px;
  transition:border-color var(--ease),background var(--ease);
}
.btn-ghost:hover { border-color:var(--sage); background:var(--sage-pale); }
.btn-solid {
  padding:9px 18px; border:none; border-radius:8px;
  background:var(--forest); font-family:'DM Sans',sans-serif; font-size:13px; font-weight:600; color:white;
  cursor:pointer; display:flex; align-items:center; gap:6px;
  transition:background var(--ease),transform .1s;
}
.btn-solid:hover { background:var(--forest-lt); }
.btn-solid:active { transform:scale(.98); }

/* ─── KPI STRIP ─── */
.kpi-strip { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; padding:20px 32px 0; }
.kpi-card {
  background:white; border:1px solid var(--border); border-radius:var(--radius);
  padding:18px 20px; position:relative; overflow:hidden;
  transition:box-shadow var(--ease);
}
.kpi-card:hover { box-shadow:0 4px 20px rgba(26,58,42,.08); }
.kpi-stripe { position:absolute; top:0; left:0; width:3px; height:100%; }
.kpi-label { font-size:11.5px; color:var(--muted); font-weight:500; margin-bottom:8px; }
.kpi-value { font-family:'Playfair Display',serif; font-size:30px; color:var(--forest); line-height:1; }
.kpi-trend { display:flex; align-items:center; gap:3px; font-size:11px; margin-top:5px; }
.kpi-trend.up   { color:#16a34a; }
.kpi-trend.down { color:#dc2626; }

/* ─── TOOLBAR ─── */
.toolbar { padding:16px 32px 0; display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
.search-box {
  flex:1; min-width:200px; max-width:320px;
  display:flex; align-items:center; gap:8px; padding:9px 13px;
  border:1.5px solid var(--border); border-radius:8px; background:white;
  transition:border-color var(--ease);
}
.search-box:focus-within { border-color:var(--sage); }
.search-box input { border:none; background:none; font-family:'DM Sans',sans-serif; font-size:13px; color:var(--text); outline:none; flex:1; }
.search-box input::placeholder { color:#b0c9bc; }

.filter-tabs { display:flex; gap:4px; }
.tab-btn {
  padding:7px 14px; border-radius:20px; font-size:12.5px; font-weight:500;
  cursor:pointer; white-space:nowrap; border:1.5px solid transparent;
  color:var(--muted); background:transparent; font-family:'DM Sans',sans-serif;
  transition:all var(--ease);
}
.tab-btn:hover { background:var(--sage-pale); color:var(--forest); }
.tab-btn.active { background:var(--forest); color:white; border-color:var(--forest); }

.view-toggle { display:flex; border:1.5px solid var(--border); border-radius:8px; overflow:hidden; margin-left:auto; }
.view-btn { padding:7px 11px; border:none; background:white; cursor:pointer; color:var(--muted); display:flex; align-items:center; transition:all var(--ease); }
.view-btn.active { background:var(--forest); color:white; }
.view-btn:first-child { border-right:1px solid var(--border); }

/* ─── TABLE ─── */
.table-wrap { padding:14px 32px 32px; overflow-x:auto; }
.del-table {
  width:100%; border-collapse:collapse;
  background:white; border-radius:16px; overflow:hidden; border:1px solid var(--border);
}
.del-table thead tr { background:#f7faf8; border-bottom:1.5px solid var(--border); }
.del-table th {
  padding:11px 16px; text-align:left;
  font-size:11px; font-weight:600; text-transform:uppercase; letter-spacing:.7px;
  color:var(--muted); white-space:nowrap; user-select:none; cursor:pointer;
}
.del-table th:hover { color:var(--forest); }
.th-inner { display:flex; align-items:center; gap:5px; }
.del-table tbody tr {
  border-bottom:1px solid var(--border);
  transition:background var(--ease); cursor:pointer;
  animation:rowFade .3s ease both;
}
@keyframes rowFade { from{opacity:0;transform:translateY(4px)} to{opacity:1;transform:translateY(0)} }
.del-table tbody tr:last-child { border-bottom:none; }
.del-table tbody tr:hover   { background:#fafcfb; }
.del-table tbody tr.sel-row { background:var(--sage-pale); }
.del-table td { padding:13px 16px; font-size:13px; vertical-align:middle; }

.order-id   { font-size:12px; font-weight:700; color:var(--forest); letter-spacing:.3px; }
.cust-name  { font-weight:600; color:var(--text); font-size:13px; }
.cust-phone { font-size:11.5px; color:var(--muted); margin-top:1px; }
.addr-text  { font-size:12.5px; color:var(--text-mid); max-width:180px; line-height:1.35; }
.driver-cell{ display:flex; align-items:center; gap:8px; }
.drv-dot    { width:28px; height:28px; border-radius:50%; background:linear-gradient(135deg,var(--forest),var(--sage)); display:flex; align-items:center; justify-content:center; color:white; font-size:10px; font-weight:700; flex-shrink:0; }
.drv-name   { font-size:12.5px; font-weight:600; color:var(--text); }
.drv-plate  { font-size:11px; color:var(--muted); }

.status-pill { display:inline-flex; align-items:center; gap:5px; padding:4px 10px; border-radius:20px; font-size:11.5px; font-weight:600; white-space:nowrap; }
.s-dot       { width:6px; height:6px; border-radius:50%; flex-shrink:0; }
.pri-pill    { display:inline-flex; align-items:center; gap:4px; padding:3px 9px; border-radius:20px; font-size:11px; font-weight:600; }
.eta-val     { font-size:13px; font-weight:600; color:var(--text); white-space:nowrap; }
.eta-day     { font-size:11px; color:var(--muted); margin-top:1px; }

.act-cell { display:flex; gap:6px; }
.act-btn {
  padding:5px 10px; border-radius:6px; border:1px solid var(--border);
  background:white; font-family:'DM Sans',sans-serif; font-size:11.5px; font-weight:600; color:var(--text-mid);
  cursor:pointer; display:flex; align-items:center; gap:4px; transition:all var(--ease);
}
.act-btn:hover { border-color:var(--forest); color:var(--forest); background:var(--sage-pale); }

/* ─── CARD GRID ─── */
.card-grid { padding:14px 32px 32px; display:grid; grid-template-columns:repeat(auto-fill,minmax(290px,1fr)); gap:14px; }
.del-card {
  background:white; border:1px solid var(--border); border-radius:16px;
  padding:18px; cursor:pointer; position:relative; overflow:hidden;
  transition:box-shadow var(--ease),transform var(--ease);
  animation:rowFade .3s ease both;
}
.del-card:hover { box-shadow:0 6px 24px rgba(26,58,42,.1); transform:translateY(-2px); }
.del-card.sel-card { border-color:var(--sage); background:#fafffe; }
.card-stripe { position:absolute; top:0; left:0; right:0; height:3px; }
.card-top  { display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:12px; }
.card-id   { font-size:11.5px; font-weight:700; color:var(--forest); letter-spacing:.4px; }
.card-name { font-size:14px; font-weight:700; color:var(--text); margin-bottom:2px; }
.card-addr { font-size:12px; color:var(--muted); line-height:1.35; }
.card-hr   { border:none; border-top:1px solid var(--border); margin:12px 0; }
.card-row  { display:flex; align-items:center; justify-content:space-between; margin-bottom:8px; }
.card-row:last-of-type { margin-bottom:0; }
.cr-label  { font-size:11px; color:var(--muted); }
.cr-val    { font-size:12.5px; font-weight:600; color:var(--text); }
.card-foot { display:flex; gap:7px; margin-top:14px; }
.card-foot .act-btn { flex:1; justify-content:center; font-size:12px; }

/* ─── DETAIL DRAWER ─── */
.drawer-bg { display:none; position:fixed; inset:0; background:rgba(0,0,0,.3); z-index:300; backdrop-filter:blur(2px); }
.drawer-bg.open { display:block; }
.drawer {
  position:fixed; top:0; right:0; bottom:0; width:420px; max-width:95vw;
  background:white; border-left:1px solid var(--border); z-index:301;
  display:flex; flex-direction:column;
  transform:translateX(100%); transition:transform .3s cubic-bezier(.4,0,.2,1);
  overflow-y:auto;
}
.drawer.open { transform:translateX(0); }
.drawer-hd {
  padding:20px 24px; border-bottom:1px solid var(--border);
  display:flex; align-items:flex-start; justify-content:space-between;
  position:sticky; top:0; background:white; z-index:1;
}
.drawer-title { font-family:'Playfair Display',serif; font-size:20px; color:var(--forest); }
.drawer-sub   { font-size:12px; color:var(--muted); margin-top:2px; }
.close-btn {
  width:32px; height:32px; border-radius:8px; border:1px solid var(--border);
  background:white; cursor:pointer; display:flex; align-items:center; justify-content:center; color:var(--muted);
  flex-shrink:0; transition:all var(--ease);
}
.close-btn:hover { border-color:var(--forest); color:var(--forest); background:var(--sage-pale); }
.drawer-body { padding:20px 24px; flex:1; }
.d-sec { margin-bottom:22px; }
.d-sec-title { font-size:10.5px; font-weight:700; text-transform:uppercase; letter-spacing:.8px; color:var(--muted); margin-bottom:12px; }
.d-row { display:flex; align-items:flex-start; justify-content:space-between; padding:8px 0; border-bottom:1px solid #f0f5f2; }
.d-row:last-child { border-bottom:none; }
.d-key { font-size:12.5px; color:var(--muted); }
.d-val { font-size:13px; font-weight:600; color:var(--text); text-align:right; max-width:55%; }
.timeline { display:flex; flex-direction:column; }
.tl-item { display:flex; gap:12px; }
.tl-line { display:flex; flex-direction:column; align-items:center; }
.tl-dot  { width:10px; height:10px; border-radius:50%; flex-shrink:0; margin-top:3px; }
.tl-conn { width:2px; flex:1; background:var(--border); margin:3px 0; min-height:24px; }
.tl-item:last-child .tl-conn { display:none; }
.tl-label { font-size:12.5px; font-weight:600; }
.tl-time  { font-size:11px; color:var(--muted); margin-top:1px; padding-bottom:16px; }
.drawer-ft { padding:16px 24px; border-top:1px solid var(--border); display:flex; gap:10px; }
.drawer-ft .btn-solid { flex:1; justify-content:center; }
.drawer-ft .btn-ghost { flex:1; justify-content:center; }

/* ─── EMPTY STATE ─── */
.empty-wrap { display:flex; flex-direction:column; align-items:center; justify-content:center; padding:80px 20px; color:var(--muted); text-align:center; }
.empty-wrap h3 { font-size:16px; font-weight:600; color:var(--text-mid); margin-bottom:6px; margin-top:16px; }

/* ─── DRIVERS PAGE ─── */
.stats-row { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; padding:20px 32px; }
.stat-card { background:white; border-radius:var(--radius); padding:20px; border:1px solid var(--border); }
.stat-card .sc-label { font-size:12px; color:var(--muted); font-weight:500; margin-bottom:6px; }
.stat-card .sc-val   { font-family:'Playfair Display',serif; font-size:32px; color:var(--forest); line-height:1; }
.stat-card .sc-val.red { color:var(--red); }

.driver-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; padding:0 32px 32px; }
.drv-card { background:white; border-radius:var(--radius); border:1px solid var(--border); padding:18px; transition:box-shadow .2s; }
.drv-card:hover { box-shadow:0 4px 20px rgba(26,58,42,.08); }
.drv-card-hd { display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:12px; }
.drv-card-name { font-size:15px; font-weight:600; color:var(--forest); }
.drv-hd-right  { display:flex; align-items:center; gap:8px; }
.d-badge { padding:3px 10px; border-radius:20px; font-size:11px; font-weight:600; white-space:nowrap; }
.d-badge.active      { background:#e8f5ed; color:#1a5c35; }
.d-badge.inactive    { background:#f5f5f5; color:#666; }
.d-badge.blacklisted { background:#fef2f2; color:#c53030; }
.d-badge.dormant     { background:#fffbeb; color:#92400e; }
.menu-btn { background:none; border:none; cursor:pointer; color:var(--muted); padding:2px; }
.drv-info { display:flex; flex-direction:column; gap:5px; margin-bottom:14px; }
.info-row { display:flex; align-items:center; gap:7px; font-size:12px; color:var(--muted); }
.drv-stats { display:grid; grid-template-columns:repeat(4,1fr); gap:8px; margin-bottom:14px; padding:10px 0; border-top:1px solid var(--border); border-bottom:1px solid var(--border); }
.ds-item .ds-label { font-size:10px; color:var(--muted); margin-bottom:2px; }
.ds-item .ds-val   { font-size:13px; font-weight:600; color:var(--text); }
.drv-actions { display:flex; gap:8px; }
.btn-edit, .btn-call {
  flex:1; padding:9px; border:1.5px solid var(--border); border-radius:8px;
  background:white; font-family:'DM Sans',sans-serif; font-size:12px; font-weight:600; color:var(--text);
  cursor:pointer; display:flex; align-items:center; justify-content:center; gap:5px; transition:all .15s;
}
.btn-edit:hover { border-color:var(--forest); color:var(--forest); background:var(--sage-pale); }
.btn-call:hover { border-color:var(--sage);   color:var(--forest); background:var(--sage-pale); }

/* ─── ROUTE PAGE ─── */
.route-layout { display:flex; flex:1; position:relative; overflow:hidden; }
.route-panel { width:300px; background:white; border-right:1px solid var(--border); display:flex; flex-direction:column; overflow-y:auto; flex-shrink:0; }
.rp-header { padding:20px 20px 16px; border-bottom:1px solid var(--border); }
.back-btn { display:flex; align-items:center; gap:6px; font-size:12px; font-weight:600; color:var(--muted); background:none; border:none; cursor:pointer; margin-bottom:12px; letter-spacing:.5px; text-transform:uppercase; padding:0; }
.back-btn:hover { color:var(--forest); }
.route-name { font-family:'Playfair Display',serif; font-size:22px; color:var(--forest); margin-bottom:8px; }
.route-meta { display:flex; gap:14px; flex-wrap:wrap; }
.rm-item { display:flex; align-items:center; gap:5px; font-size:12px; color:var(--muted); }
.del-section { padding:16px 20px; }
.sec-title { font-size:12px; font-weight:600; color:var(--muted); text-transform:uppercase; letter-spacing:.5px; margin-bottom:10px; }
.rp-search { display:flex; align-items:center; gap:8px; padding:9px 12px; border:1.5px solid var(--border); border-radius:8px; margin-bottom:14px; background:#fafafa; }
.rp-search input { border:none; background:none; font-family:'DM Sans',sans-serif; font-size:13px; color:var(--text); outline:none; flex:1; }
.rp-search input::placeholder { color:#b0c4ba; }
.stop-card { border:1px solid var(--border); border-radius:10px; padding:14px; margin-bottom:10px; transition:box-shadow .2s; }
.stop-card:hover { box-shadow:0 2px 10px rgba(26,58,42,.07); }
.stop-card.completed   { background:#f8fff9; border-color:#c3e6cb; }
.stop-card.in-progress { background:white;   border-color:var(--sage); }
.stop-hd { display:flex; align-items:flex-start; gap:10px; margin-bottom:8px; }
.stop-num { width:26px; height:26px; border-radius:50%; border:2px solid var(--border); display:flex; align-items:center; justify-content:center; font-size:10px; font-weight:700; color:var(--text); flex-shrink:0; margin-top:2px; }
.stop-loc { font-size:13px; font-weight:600; color:var(--text); line-height:1.3; flex:1; }
.stop-badge { padding:3px 10px; border-radius:20px; font-size:10px; font-weight:700; white-space:nowrap; }
.stop-badge.completed   { background:#e8f5ed; color:#1a5c35; }
.stop-badge.in-progress { background:var(--forest); color:white; }
.stop-badge.up-next     { background:#7c3aed; color:white; }
.stop-time { font-size:11px; color:var(--muted); margin-bottom:6px; }
.prog-track { height:4px; background:var(--border); border-radius:2px; margin:8px 0; position:relative; overflow:visible; }
.prog-fill  { height:100%; background:linear-gradient(90deg,var(--sage),var(--forest)); border-radius:2px; width:55%; }
.prog-rider { position:absolute; top:50%; left:55%; transform:translate(-50%,-50%); font-size:16px; }
.stop-details { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:10px; padding-top:8px; border-top:1px solid var(--border); }
.sd-label { font-size:10px; color:var(--muted); margin-bottom:1px; }
.sd-val   { font-size:12px; font-weight:600; color:var(--text); }
.map-area { flex:1; background:#e8f0eb; position:relative; overflow:hidden; }
.map-bg   { width:100%; height:100%; background:linear-gradient(180deg,#e8f0eb 0%,#d4e6d9 100%); position:relative; display:flex; align-items:center; justify-content:center; }
.map-grid { position:absolute; inset:0; background-image:linear-gradient(rgba(26,58,42,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(26,58,42,.07) 1px,transparent 1px); background-size:40px 40px; }
.map-route { position:absolute; top:30%; left:20%; width:55%; height:40%; }
.map-route svg { width:100%; height:100%; }
.map-rider { position:absolute; top:38%; left:38%; width:40px; height:40px; background:var(--forest); border-radius:50%; border:3px solid white; box-shadow:0 4px 16px rgba(26,58,42,.4); display:flex; align-items:center; justify-content:center; font-size:18px; animation:pulse 2s infinite; }
@keyframes pulse { 0%,100%{box-shadow:0 4px 16px rgba(26,58,42,.4)} 50%{box-shadow:0 4px 24px rgba(82,183,136,.6),0 0 0 8px rgba(82,183,136,.15)} }
.map-label { position:absolute; background:white; border-radius:6px; padding:4px 10px; font-size:11px; font-weight:600; color:var(--text); box-shadow:0 2px 8px rgba(0,0,0,.12); white-space:nowrap; }

/* ─── RESPONSIVE ─── */
@media (max-width:1200px) {
  .del-table td.hxl,.del-table th.hxl { display:none; }
  .kpi-strip { grid-template-columns:repeat(2,1fr); }
}
@media (max-width:900px) {
  .del-table td.hlg,.del-table th.hlg { display:none; }
  .kpi-strip,.page-head,.toolbar,.table-wrap,.card-grid,.stats-row,.driver-grid { padding-left:20px; padding-right:20px; }
  .driver-grid { grid-template-columns:repeat(2,1fr); }
}
@media (max-width:768px) {
  .sidebar { transform:translateX(-100%); }
  .sidebar.sb-open { transform:translateX(0); }
  .main { margin-left:0; }
  .topbar { display:flex; }
  .page-head { padding:16px 16px 0; }
  .toolbar,.table-wrap,.card-grid,.stats-row,.driver-grid { padding-left:16px; padding-right:16px; }
  .kpi-strip { padding:12px 16px 0; }
  .del-table td.hmd,.del-table th.hmd { display:none; }
  .filter-tabs { overflow-x:auto; padding-bottom:2px; }
  .filter-tabs::-webkit-scrollbar { display:none; }
  .drawer { width:100%; max-width:100%; }
  .route-layout { flex-direction:column; }
  .route-panel { width:100%; max-height:55vh; border-right:none; border-bottom:1px solid var(--border); }
  .map-area { min-height:45vh; }
  .driver-grid { grid-template-columns:1fr; }
}
@media (max-width:480px) {
  .kpi-strip { grid-template-columns:1fr 1fr; }
  .stats-row { grid-template-columns:1fr 1fr; }
  .stats-row .stat-card:last-child { grid-column:span 2; }
  .drv-stats { grid-template-columns:repeat(2,1fr); }
  .head-right .btn-ghost { display:none; }
  .view-toggle { display:none; }
  .feature-grid { grid-template-columns:1fr; }
  .auth-panel { padding:32px 24px; }
  .auth-layout { grid-template-columns:1fr; }
  .auth-hero { display:none; }
}
`;

// ─── SHARED SIDEBAR ───────────────────────────────────────────────────────────
function Sidebar({ activePage, setPage, open, onClose }) {
  const items = [
    { key:"routes",     label:"Routes",            badge:"8",  icon:"M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" },
    { key:"deliveries", label:"Deliveries",        badge:"3",  badgeRed:true, icon:"M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
    { key:"drivers",    label:"Drivers",           icon:"M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zm11 4l-2-2m0 0l-2-2m2 2l2-2m-2 2l-2 2" },
    { key:"opt",        label:"Optimization",      icon:"M13 10V3L4 14h7v7l9-11h-7z" },
    { key:"collect",    label:"Collection Points", icon:"M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" },
  ];
  const pageMap = { routes:"route", deliveries:"deliveries", drivers:"drivers" };
  return (
    <>
      <div className={`sb-overlay ${open?"show":""}`} onClick={onClose} />
      <aside className={`sidebar ${open?"sb-open":"sb-closed"}`}>
        <div className="sb-logo"><Logo /></div>
        <div className="sb-section">Last Mile Delivery</div>
        {items.map(it => (
          <div key={it.key} className={`nav-item ${activePage===it.key?"active":""}`}
            onClick={()=>{ const p=pageMap[it.key]; if(p){setPage(p);onClose();} }}>
            <div className="nav-left"><Icon d={it.icon} size={15}/>{it.label}</div>
            {it.badge && <span className={`nav-badge ${it.badgeRed?"red":""}`}>{it.badge}</span>}
          </div>
        ))}
        <div className="sb-foot">
          <div className="nav-item"><div className="nav-left"><Icon d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" size={15}/>Support</div></div>
          <div className="nav-item"><div className="nav-left"><Icon d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z" size={15}/>Settings</div></div>
          <div className="user-row">
            <div className="u-avatar">RN</div>
            <div style={{flex:1,minWidth:0}}><div className="u-name">Raphael Ngongo</div><div className="u-email">olivia@untitledui.com</div></div>
            <Icon d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" size={13}/>
          </div>
        </div>
      </aside>
    </>
  );
}

function Topbar({ onMenu }) {
  return (
    <div className="topbar">
      <button className="burger" onClick={onMenu}><Icon d="M4 6h16M4 12h16M4 18h16" size={18}/></button>
      <Logo/>
      <div style={{width:36}}/>
    </div>
  );
}

// ─── AUTH PAGES ───────────────────────────────────────────────────────────────
function AuthHero() {
  return (
    <div className="auth-hero">
      <div className="hero-img-bg"/>
      <div className="auth-hero-content" style={{position:"relative",zIndex:1}}>
        <Logo white/>
        <div style={{display:"flex",gap:"24px",marginTop:"12px",alignItems:"center",flexWrap:"wrap"}}>
          {["Home","About","Blog"].map(l=><span key={l} style={{color:"rgba(255,255,255,.8)",fontSize:"14px",cursor:"pointer"}}>{l}</span>)}
          <button style={{background:"#b7e4c7",border:"none",borderRadius:"50px",padding:"8px 20px",fontFamily:"DM Sans,sans-serif",fontSize:"13px",fontWeight:"700",color:"var(--forest)",cursor:"pointer"}}>Talk to Us</button>
        </div>
      </div>
      <div className="auth-tagline auth-hero-content" style={{position:"relative",zIndex:1}}>
        <h1>Logistics that scales<br/>businesses</h1>
        <div className="feature-grid">
          {[["Smart Route Planning","AI-powered route optimization that reduces delivery time by up to 40%"],["Real-time Tracking","Live delivery tracking with customer notifications and updates"],["Driver Management","Comprehensive driver tracking, assignment, and performance monitoring"],["Analytics & Insights","Detailed reports on delivery performance, costs, and efficiency metrics"]].map(([h,p])=>(
            <div className="feature-item" key={h}><h3>{h}</h3><p>{p}</p></div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SignIn({ setPage }) {
  const [showPw, setShowPw] = useState(false);
  return (
    <div className="auth-layout">
      <AuthHero/>
      <div className="auth-panel">
        <div className="auth-form-wrap">
          <h2>Welcome back</h2>
          <p className="auth-subtitle">Login to your account to continue</p>
          <div className="form-group"><label>Email</label><input className="form-input" type="email" placeholder="Enter Email"/></div>
          <div className="form-group"><label>Password</label>
            <div className="input-wrap">
              <input className="form-input" type={showPw?"text":"password"} placeholder="Enter Password"/>
              <button className="eye-btn" onClick={()=>setShowPw(!showPw)}><Icon d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" size={16}/></button>
            </div>
          </div>
          <div className="form-row">
            <label className="remember-wrap"><input type="checkbox"/> Remember Me</label>
            <a href="#" className="forgot-link">Forgot Password?</a>
          </div>
          <button className="btn-auth" onClick={()=>setPage("drivers")}>Sign In</button>
          <p className="auth-switch">Don't have an account? <a onClick={()=>setPage("signup")}>Sign up</a></p>
        </div>
      </div>
    </div>
  );
}

function SignUp({ setPage }) {
  const [showPw, setShowPw] = useState(false);
  const [showCp, setShowCp] = useState(false);
  const eye = "M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z";
  return (
    <div className="auth-layout">
      <AuthHero/>
      <div className="auth-panel">
        <div className="auth-form-wrap">
          <h2>Get started today</h2>
          <p className="auth-subtitle">Create your account to start optimizing deliveries</p>
          <div className="form-group"><label>Full Name</label><input className="form-input" type="text" placeholder="Enter Full Name"/></div>
          <div className="form-group"><label>Email Address</label><input className="form-input" type="email" placeholder="Enter Email"/></div>
          <div className="form-group"><label>Phone Number</label><input className="form-input" type="tel" placeholder="+254 700 000 000"/></div>
          <div className="form-group"><label>Password</label><div className="input-wrap"><input className="form-input" type={showPw?"text":"password"} placeholder="Enter Password"/><button className="eye-btn" onClick={()=>setShowPw(!showPw)}><Icon d={eye} size={16}/></button></div></div>
          <div className="form-group"><label>Confirm Password</label><div className="input-wrap"><input className="form-input" type={showCp?"text":"password"} placeholder="Confirm Password"/><button className="eye-btn" onClick={()=>setShowCp(!showCp)}><Icon d={eye} size={16}/></button></div></div>
          <p className="terms-text">By continuing, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></p>
          <button className="btn-auth" onClick={()=>setPage("drivers")}>Create Account</button>
          <p className="auth-switch">Have an account? <a onClick={()=>setPage("signin")}>Login</a></p>
        </div>
      </div>
    </div>
  );
}

// ─── DELIVERIES PAGE ──────────────────────────────────────────────────────────
function StatusPill({ status }) {
  const c = statusCfg[status];
  return <span className="status-pill" style={{background:c.bg,color:c.color}}><span className="s-dot" style={{background:c.dot}}/>{c.label}</span>;
}
function PriorityPill({ priority }) {
  const c = priorityCfg[priority];
  return <span className="pri-pill" style={{background:c.bg,color:c.color}}>{priority==="express"&&"⚡ "}{c.label}</span>;
}
function DetailDrawer({ delivery:d, onClose }) {
  const sc = d ? statusCfg[d.status] : null;
  const tl = d ? [
    {label:"Order Placed",       time:d.placed,                                                              done:true},
    {label:"Assigned to Driver", time:d.driver!=="Unassigned"?"Verified":"Pending",                          done:d.driver!=="Unassigned"},
    {label:"Picked Up",          time:d.status!=="pending"?"Confirmed":"Awaiting",                           done:d.status!=="pending"},
    {label:"In Transit",         time:["in_transit","delivered"].includes(d.status)?"Active":d.status==="failed"?"Failed":"Pending", done:["in_transit","delivered"].includes(d.status)},
    {label:"Delivered",          time:d.status==="delivered"?"Completed ✓":"Pending",                        done:d.status==="delivered"},
  ] : [];
  return (
    <>
      <div className={`drawer-bg ${d?"open":""}`} onClick={onClose}/>
      <aside className={`drawer ${d?"open":""}`}>
        {d&&<>
          <div className="drawer-hd">
            <div><div className="drawer-title">{d.id}</div><div className="drawer-sub">Placed {d.placed}</div></div>
            <button className="close-btn" onClick={onClose}><Icon d="M6 18L18 6M6 6l12 12" size={15}/></button>
          </div>
          <div className="drawer-body">
            <div style={{display:"flex",gap:"8px",flexWrap:"wrap",marginBottom:"20px"}}><StatusPill status={d.status}/><PriorityPill priority={d.priority}/></div>
            <div className="d-sec">
              <div className="d-sec-title">Customer</div>
              {[["Name",d.customer],["Phone",d.phone],["Address",d.address],["Items",`${d.items} item${d.items>1?"s":""}`],["Value",d.value]].map(([k,v])=>(
                <div className="d-row" key={k}><span className="d-key">{k}</span><span className="d-val">{v}</span></div>
              ))}
            </div>
            <div className="d-sec">
              <div className="d-sec-title">Delivery Details</div>
              {[["Driver",d.driver],["Vehicle",d.vehicle],["Distance",d.distance],["ETA",d.eta]].map(([k,v])=>(
                <div className="d-row" key={k}><span className="d-key">{k}</span><span className="d-val">{v}</span></div>
              ))}
            </div>
            <div className="d-sec">
              <div className="d-sec-title">Timeline</div>
              <div className="timeline">
                {tl.map((t,i)=>(
                  <div className="tl-item" key={i}>
                    <div className="tl-line"><div className="tl-dot" style={{background:t.done?sc.dot:"#d1d5db"}}/><div className="tl-conn"/></div>
                    <div><div className="tl-label" style={{color:t.done?"var(--text)":"var(--muted)"}}>{t.label}</div><div className="tl-time">{t.time}</div></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="drawer-ft">
            <button className="btn-ghost"><Icon d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" size={14}/>Call Driver</button>
            <button className="btn-solid"><Icon d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" size={14}/>Track Route</button>
          </div>
        </>}
      </aside>
    </>
  );
}

function DeliveriesPage({ setPage, sbOpen, setSbOpen }) {
  const [filter, setFilter]     = useState("all");
  const [search, setSearch]     = useState("");
  const [viewMode, setViewMode] = useState("table");
  const [selected, setSelected] = useState(null);
  const [sortCol, setSortCol]   = useState("id");
  const [sortDir, setSortDir]   = useState("desc");

  const tabs = [{key:"all",label:"All"},{key:"pending",label:"Pending"},{key:"in_transit",label:"In Transit"},{key:"delivered",label:"Delivered"},{key:"failed",label:"Failed"}];

  const filtered = deliveriesData.filter(d => {
    const ok = filter==="all"||d.status===filter;
    const q  = search.toLowerCase();
    return ok && (!q||d.id.toLowerCase().includes(q)||d.customer.toLowerCase().includes(q)||d.address.toLowerCase().includes(q)||d.driver.toLowerCase().includes(q));
  });

  const sorted = [...filtered].sort((a,b)=>{
    let av=a[sortCol],bv=b[sortCol];
    if(typeof av==="string"){av=av.toLowerCase();bv=bv.toLowerCase();}
    return av<bv?(sortDir==="asc"?-1:1):av>bv?(sortDir==="asc"?1:-1):0;
  });

  const handleSort = col => { if(sortCol===col) setSortDir(d=>d==="asc"?"desc":"asc"); else{setSortCol(col);setSortDir("asc");} };
  const SortIco = ({col}) => <span style={{opacity:sortCol===col?1:.3,fontSize:"10px"}}>{sortCol===col?(sortDir==="asc"?"↑":"↓"):"↕"}</span>;
  const accent = s => ({pending:"#d97706",in_transit:"#3b82f6",delivered:"#22c55e",failed:"#ef4444"})[s]||"#9ca3af";

  const kpis = [
    {label:"Total Today",      value:deliveriesData.length, accent:"#52b788", trend:"+12% vs yesterday",  up:true},
    {label:"In Transit",       value:deliveriesData.filter(d=>d.status==="in_transit").length, accent:"#3b82f6", trend:"3 drivers on road",   up:true},
    {label:"Delivered",        value:deliveriesData.filter(d=>d.status==="delivered").length,  accent:"#22c55e", trend:"+8% success rate",    up:true},
    {label:"Failed / Pending", value:deliveriesData.filter(d=>d.status==="failed"||d.status==="pending").length, accent:"#ef4444", trend:"1 unassigned", up:false},
  ];

  return (
    <div className="shell">
      <Sidebar activePage="deliveries" setPage={setPage} open={sbOpen} onClose={()=>setSbOpen(false)}/>
      <div className="main">
        <Topbar onMenu={()=>setSbOpen(true)}/>
        <div className="page-head">
          <div><h1>Deliveries</h1><p>Track and manage all active and past deliveries</p></div>
          <div className="head-right">
            <button className="btn-ghost"><Icon d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" size={14}/>Export</button>
            <button className="btn-ghost"><Icon d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" size={14}/>Filter</button>
            <button className="btn-solid"><Icon d="M12 4v16m8-8H4" size={14}/>Add Delivery</button>
          </div>
        </div>

        <div className="kpi-strip">
          {kpis.map(k=>(
            <div className="kpi-card" key={k.label}>
              <div className="kpi-stripe" style={{background:k.accent}}/>
              <div className="kpi-label">{k.label}</div>
              <div className="kpi-value">{k.value}</div>
              <div className={`kpi-trend ${k.up?"up":"down"}`}><Icon d={k.up?"M13 7h8m0 0v8m0-8l-8 8-4-4-6 6":"M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"} size={11}/>{k.trend}</div>
            </div>
          ))}
        </div>

        <div className="toolbar">
          <div className="search-box">
            <Icon d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" size={14} stroke="var(--muted)"/>
            <input placeholder="Search deliveries, customers, drivers…" value={search} onChange={e=>setSearch(e.target.value)}/>
            {search&&<button onClick={()=>setSearch("")} style={{background:"none",border:"none",cursor:"pointer",color:"var(--muted)",padding:0}}><Icon d="M6 18L18 6M6 6l12 12" size={13}/></button>}
          </div>
          <div className="filter-tabs">
            {tabs.map(t=>(
              <button key={t.key} className={`tab-btn ${filter===t.key?"active":""}`} onClick={()=>setFilter(t.key)}>
                {t.label}{t.key!=="all"&&<span style={{marginLeft:"5px",opacity:.7,fontSize:"11px"}}>({deliveriesData.filter(d=>d.status===t.key).length})</span>}
              </button>
            ))}
          </div>
          <div className="view-toggle">
            <button className={`view-btn ${viewMode==="table"?"active":""}`} onClick={()=>setViewMode("table")}><Icon d="M3 10h18M3 14h18M10 4v16" size={14}/></button>
            <button className={`view-btn ${viewMode==="cards"?"active":""}`} onClick={()=>setViewMode("cards")}><Icon d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" size={14}/></button>
          </div>
        </div>

        {sorted.length===0 ? (
          <div className="empty-wrap"><div style={{fontSize:"48px",opacity:.4}}>📦</div><h3>No deliveries found</h3><p style={{fontSize:"13px"}}>Try adjusting your filters or search terms</p></div>
        ) : viewMode==="table" ? (
          <div className="table-wrap">
            <table className="del-table">
              <thead><tr>
                <th onClick={()=>handleSort("id")}><div className="th-inner">Order <SortIco col="id"/></div></th>
                <th onClick={()=>handleSort("customer")}><div className="th-inner">Customer <SortIco col="customer"/></div></th>
                <th className="hmd"><div className="th-inner">Address</div></th>
                <th className="hlg" onClick={()=>handleSort("driver")}><div className="th-inner">Driver <SortIco col="driver"/></div></th>
                <th onClick={()=>handleSort("status")}><div className="th-inner">Status <SortIco col="status"/></div></th>
                <th className="hxl"><div className="th-inner">Priority</div></th>
                <th className="hxl" onClick={()=>handleSort("eta")}><div className="th-inner">ETA <SortIco col="eta"/></div></th>
                <th className="hxl" onClick={()=>handleSort("value")}><div className="th-inner">Value <SortIco col="value"/></div></th>
                <th>Actions</th>
              </tr></thead>
              <tbody>
                {sorted.map((d,i)=>(
                  <tr key={d.id} className={selected?.id===d.id?"sel-row":""} style={{animationDelay:`${i*30}ms`}} onClick={()=>setSelected(d)}>
                    <td><div className="order-id">{d.id}</div><div style={{fontSize:"11px",color:"var(--muted)",marginTop:"2px"}}>{d.items} item{d.items>1?"s":""}</div></td>
                    <td><div className="cust-name">{d.customer}</div><div className="cust-phone">{d.phone}</div></td>
                    <td className="hmd"><div className="addr-text">{d.address}</div><div style={{fontSize:"11px",color:"var(--muted)",marginTop:"2px"}}>{d.distance}</div></td>
                    <td className="hlg"><div className="driver-cell"><div className="drv-dot">{d.driver!=="Unassigned"?d.driver.split(" ").map(w=>w[0]).join("").slice(0,2):"?"}</div><div><div className="drv-name">{d.driver}</div><div className="drv-plate">{d.vehicle}</div></div></div></td>
                    <td><StatusPill status={d.status}/></td>
                    <td className="hxl"><PriorityPill priority={d.priority}/></td>
                    <td className="hxl"><div className="eta-val">{d.eta}</div><div className="eta-day">{d.placed.split(",")[0]}</div></td>
                    <td className="hxl"><div style={{fontSize:"13px",fontWeight:"600",color:"var(--text)"}}>{d.value}</div></td>
                    <td onClick={e=>e.stopPropagation()}><div className="act-cell"><button className="act-btn" onClick={()=>setSelected(d)}><Icon d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" size={13}/>View</button></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="card-grid">
            {sorted.map((d,i)=>(
              <div key={d.id} className={`del-card ${selected?.id===d.id?"sel-card":""}`} style={{animationDelay:`${i*40}ms`}} onClick={()=>setSelected(d)}>
                <div className="card-stripe" style={{background:accent(d.status)}}/>
                <div className="card-top"><div><div className="card-id">{d.id}</div><div className="card-name">{d.customer}</div><div className="card-addr">{d.address}</div></div><StatusPill status={d.status}/></div>
                <hr className="card-hr"/>
                <div className="card-row"><span className="cr-label">Driver</span><span className="cr-val">{d.driver}</span></div>
                <div className="card-row"><span className="cr-label">ETA</span><span className="cr-val">{d.eta}</span></div>
                <div className="card-row"><span className="cr-label">Value</span><span className="cr-val">{d.value}</span></div>
                <div className="card-row"><span className="cr-label">Priority</span><PriorityPill priority={d.priority}/></div>
                <div className="card-foot">
                  <button className="act-btn" onClick={e=>{e.stopPropagation();setSelected(d);}}><Icon d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" size={13}/>View Details</button>
                  <button className="act-btn"><Icon d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" size={13}/>Track</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <DetailDrawer delivery={selected} onClose={()=>setSelected(null)}/>
    </div>
  );
}

// ─── DRIVERS PAGE ─────────────────────────────────────────────────────────────
function DriversPage({ setPage, sbOpen, setSbOpen }) {
  return (
    <div className="shell">
      <Sidebar activePage="drivers" setPage={setPage} open={sbOpen} onClose={()=>setSbOpen(false)}/>
      <div className="main">
        <Topbar onMenu={()=>setSbOpen(true)}/>
        <div className="page-head">
          <div><h1>Drivers</h1><p>Manage your delivery team and assignments</p></div>
          <div className="head-right">
            <button className="btn-ghost"><Icon d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" size={14}/>Export</button>
            <button className="btn-ghost"><Icon d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" size={14}/>Refresh</button>
            <button className="btn-solid" onClick={()=>setPage("route")}><Icon d="M12 4v16m8-8H4" size={14}/>Add a Route</button>
          </div>
        </div>
        <div className="stats-row">
          <div className="stat-card"><div className="sc-label">Distance Covered Today</div><div className="sc-val">5743</div><div style={{fontSize:"13px",color:"var(--muted)",marginTop:"2px"}}>kms</div></div>
          <div className="stat-card"><div className="sc-label">Active Drivers</div><div className="sc-val">4</div></div>
          <div className="stat-card"><div className="sc-label">Inactive Drivers</div><div className="sc-val red">3</div></div>
        </div>
        <div className="driver-grid">
          {driversData.map(d=>(
            <div className="drv-card" key={d.id}>
              <div className="drv-card-hd">
                <div className="drv-card-name">{d.name}</div>
                <div className="drv-hd-right">
                  <span className={`d-badge ${d.status}`}>{d.status.charAt(0).toUpperCase()+d.status.slice(1)}</span>
                  <button className="menu-btn"><Icon d="M12 5v.01M12 12v.01M12 19v.01" size={16}/></button>
                </div>
              </div>
              <div className="drv-info">
                {[["M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z","No email provided"],["M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z","+254734567890"],["M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z","HQ"],["M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4","Truck - KCA789C"]].map(([ic,txt])=>(
                  <div className="info-row" key={txt}><Icon d={ic} size={13}/>{txt}</div>
                ))}
              </div>
              <div className="drv-stats">
                {[["Deliveries",d.deliveries],["Rating",d.rating],["Last active",d.lastActive],["Today",d.today]].map(([l,v])=>(
                  <div className="ds-item" key={l}><div className="ds-label">{l}</div><div className="ds-val">{v}</div></div>
                ))}
              </div>
              <div className="drv-actions">
                <button className="btn-edit"><Icon d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" size={13}/>EDIT</button>
                <button className="btn-call"><Icon d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" size={13}/>CALL</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── ROUTE PAGE ───────────────────────────────────────────────────────────────
function RoutePage({ setPage, sbOpen, setSbOpen }) {
  return (
    <div className="shell" style={{flexDirection:"column"}}>
      <Sidebar activePage="routes" setPage={setPage} open={sbOpen} onClose={()=>setSbOpen(false)}/>
      <div className="main" style={{display:"flex",flexDirection:"column",overflow:"hidden"}}>
        <Topbar onMenu={()=>setSbOpen(true)}/>
        <div className="route-layout" style={{flex:1}}>
          <div className="route-panel">
            <div className="rp-header">
              <button className="back-btn" onClick={()=>setPage("drivers")}><Icon d="M15 19l-7-7 7-7" size={14}/>Back</button>
              <div className="route-name">Nairobi Central Route</div>
              <div className="route-meta">
                {[["M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z","10.5 kms"],["M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z","30m"],["M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4","3 stops"]].map(([ic,txt])=>(
                  <div className="rm-item" key={txt}><Icon d={ic} size={12}/>{txt}</div>
                ))}
              </div>
            </div>
            <div className="del-section">
              <div className="sec-title">Todays Deliveries</div>
              <div className="rp-search"><Icon d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" size={14}/><input placeholder="Search deliveries..."/></div>
              <div className="stop-card completed">
                <div className="stop-hd">
                  <Icon d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" size={18}/>
                  <div style={{flex:1}}><div className="stop-loc">Protectorate Flats, Kilimani, Nairobi</div><div className="stop-time">Delivery Picked Up at</div><div style={{fontSize:"12px",fontWeight:"600",color:"var(--text)"}}>1:16 PM</div></div>
                  <span className="stop-badge completed">Completed</span>
                </div>
              </div>
              <div className="stop-card in-progress">
                <div className="stop-hd"><div className="stop-num">01</div><div className="stop-loc">Umoja, Nairobi, Nairobi County</div><span className="stop-badge in-progress">In Progress</span></div>
                <div className="stop-time">Expected Time: <strong>1:16 PM</strong></div>
                <div className="prog-track"><div className="prog-fill"/><span className="prog-rider">🛵</span></div>
                <div className="stop-details">
                  <div><div className="sd-label">Customer Name</div><div className="sd-val">Kevin Njiru</div></div>
                  <div><div className="sd-label">Order Number</div><div className="sd-val">#34523450</div></div>
                  <div style={{gridColumn:"span 2"}}><div className="sd-label">Customer Phone Number</div><div className="sd-val">0723482342</div></div>
                </div>
              </div>
              {[["02","Greatwall Gardens Mall, Off Wuyi Road, Athi River","Expected Time:"],["03","Greatwall Gardens Mall, Off Wuyi Road, Athi River","Time Delivered:"]].map(([n,loc,lbl])=>(
                <div className="stop-card" key={n}>
                  <div className="stop-hd"><div className="stop-num">{n}</div><div style={{flex:1}}><div className="stop-loc">{loc}</div><div className="stop-time">{lbl} <strong>1:16 PM</strong></div></div><span className="stop-badge up-next">Up Next</span></div>
                </div>
              ))}
            </div>
          </div>
          <div className="map-area">
            <div className="map-bg">
              <div className="map-grid"/>
              {[{t:"Kiambu",top:"12%",left:"35%"},{t:"Tatu City",top:"8%",left:"62%"},{t:"Githurai",top:"22%",left:"72%"},{t:"Kasarani",top:"32%",left:"72%"},{t:"Runda",top:"28%",left:"40%"},{t:"Karura Forest",top:"38%",left:"42%"},{t:"Nairobi",top:"52%",left:"47%",big:true},{t:"Westlands",top:"44%",left:"32%"},{t:"Eastleigh",top:"44%",left:"58%"},{t:"Umoja",top:"44%",left:"74%"},{t:"Langata",top:"72%",left:"22%"},{t:"Nairobi County",top:"76%",left:"42%"}].map(({t,top,left,big})=>(
                <div key={t} className="map-label" style={{top,left,fontSize:big?"18px":"10px",fontWeight:big?"700":"500",color:big?"var(--muted)":"var(--text)",background:big?"transparent":"white",boxShadow:big?"none":undefined}}>{t}</div>
              ))}
              <div className="map-route"><svg viewBox="0 0 300 200" fill="none"><path d="M80 180 L80 120 L120 80 L200 80 L200 100 L240 100 L240 140 L200 140 L180 180" stroke="#1a3a2a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><circle cx="200" cy="80" r="10" fill="#1a3a2a"/></svg></div>
              <div className="map-rider">🛵</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage]     = useState("signin");
  const [sbOpen, setSbOpen] = useState(false);
  return (
    <>
      <style>{styles}</style>
      {page==="signin"     && <SignIn       setPage={setPage}/>}
      {page==="signup"     && <SignUp       setPage={setPage}/>}
      {page==="deliveries" && <DeliveriesPage setPage={setPage} sbOpen={sbOpen} setSbOpen={setSbOpen}/>}
      {page==="drivers"    && <DriversPage    setPage={setPage} sbOpen={sbOpen} setSbOpen={setSbOpen}/>}
      {page==="route"      && <RoutePage      setPage={setPage} sbOpen={sbOpen} setSbOpen={setSbOpen}/>}
    </>
  );
}
