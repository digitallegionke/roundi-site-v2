export interface Delivery {
  id: string;
  customer: string;
  phone: string;
  address: string;
  driver: string;
  vehicle: string;
  status: "pending" | "in_transit" | "delivered" | "failed";
  eta: string;
  placed: string;
  items: number;
  value: string;
  distance: string;
  priority: "standard" | "express";
}

export interface Driver {
  id: number;
  name: string;
  status: "active" | "inactive" | "blacklisted" | "dormant";
  deliveries: number;
  rating: number;
  lastActive: string;
  today: number;
}

export const deliveriesData: Delivery[] = [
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

export const statusCfg: Record<string, { label: string; color: string; bg: string; dot: string }> = {
  pending:    { label:"Pending",    color:"#92400e", bg:"#fffbeb", dot:"#d97706" },
  in_transit: { label:"In Transit", color:"#1e40af", bg:"#eff6ff", dot:"#3b82f6" },
  delivered:  { label:"Delivered",  color:"#14532d", bg:"#f0fdf4", dot:"#22c55e" },
  failed:     { label:"Failed",     color:"#7f1d1d", bg:"#fef2f2", dot:"#ef4444" },
};

export const priorityCfg: Record<string, { label: string; color: string; bg: string }> = {
  standard: { label:"Standard", color:"#374151", bg:"#f3f4f6" },
  express:  { label:"Express",  color:"#7c3aed", bg:"#f5f3ff" },
};

export const driversData: Driver[] = [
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
