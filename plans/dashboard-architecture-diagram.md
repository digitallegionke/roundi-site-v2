# Dashboard Architecture Diagram

## System Overview

```mermaid
graph TB
    subgraph "App Router Structure"
        Root[app/]
        Auth[app/auth/auth/page.tsx]
        Dashboard[app/dashboard/]
        DashLayout[app/dashboard/layout.tsx]
        Deliveries[app/dashboard/deliveries/page.tsx]
        Drivers[app/dashboard/drivers/page.tsx]
        Routes[app/dashboard/routes/page.tsx]
        
        Root --> Auth
        Root --> Dashboard
        Dashboard --> DashLayout
        DashLayout --> Deliveries
        DashLayout --> Drivers
        DashLayout --> Routes
    end
    
    subgraph "Shared Components"
        Sidebar[Sidebar.tsx]
        Topbar[Topbar.tsx]
        Primitives[primitives.tsx]
        StatusPill[StatusPill.tsx]
        DetailDrawer[DetailDrawer.tsx]
        Data[data.ts]
        CSS[dashboard.css]
    end
    
    subgraph "Navigation"
        ConditionalNav[ConditionalNavbar.tsx]
        Navbar[navbar.tsx]
    end
    
    DashLayout --> Sidebar
    DashLayout --> Topbar
    DashLayout --> CSS
    
    Deliveries --> StatusPill
    Deliveries --> DetailDrawer
    Deliveries --> Primitives
    Deliveries --> Data
    
    Drivers --> Primitives
    Drivers --> Data
    
    Routes --> Primitives
    
    Sidebar --> Primitives
    Topbar --> Primitives
    
    Root --> ConditionalNav
    ConditionalNav --> Navbar
    
    style DashLayout fill:#52b788,color:#fff
    style Deliveries fill:#3b82f6,color:#fff
    style Drivers fill:#3b82f6,color:#fff
    style Routes fill:#3b82f6,color:#fff
    style ConditionalNav fill:#ef4444,color:#fff
```

## Component Hierarchy

```mermaid
graph LR
    subgraph "Dashboard Layout"
        Layout[DashboardLayout]
        SB[Sidebar]
        TB[Topbar]
        Main[Main Content Area]
        
        Layout --> SB
        Layout --> TB
        Layout --> Main
    end
    
    subgraph "Page Components"
        Main --> DelPage[DeliveriesPage]
        Main --> DrvPage[DriversPage]
        Main --> RtPage[RoutePage]
    end
    
    subgraph "UI Components"
        DelPage --> KPI[KPI Cards]
        DelPage --> Table[Delivery Table]
        DelPage --> Drawer[DetailDrawer]
        DelPage --> Pills[Status/Priority Pills]
        
        DrvPage --> Stats[Stats Cards]
        DrvPage --> DrvCards[Driver Cards]
        
        RtPage --> RoutePanel[Route Panel]
        RtPage --> MapArea[Map Area]
    end
    
    style Layout fill:#1a3a2a,color:#fff
    style DelPage fill:#52b788,color:#fff
    style DrvPage fill:#52b788,color:#fff
    style RtPage fill:#52b788,color:#fff
```

## Navigation Flow

```mermaid
graph TD
    Start[User Visits Site] --> Home[Homepage /]
    Home --> AuthClick[Click Get Started]
    AuthClick --> AuthPage[/auth]
    
    AuthPage --> SignIn[Sign In]
    SignIn --> DashRedirect[Redirect to Dashboard]
    
    DashRedirect --> Deliveries[/deliveries]
    
    Deliveries --> SidebarNav{Sidebar Navigation}
    SidebarNav --> Drivers[/drivers]
    SidebarNav --> Routes[/routes]
    SidebarNav --> Deliveries
    
    Drivers --> AddRoute[Click Add Route]
    AddRoute --> Routes
    
    Routes --> BackBtn[Click Back]
    BackBtn --> Drivers
    
    style Home fill:#f4f7f5
    style AuthPage fill:#fffbeb
    style Deliveries fill:#eff6ff
    style Drivers fill:#eff6ff
    style Routes fill:#eff6ff
```

## State Management

```mermaid
graph TB
    subgraph "Layout State"
        LayoutState[useState sbOpen]
        LayoutState --> SidebarOpen[Sidebar Open/Close]
    end
    
    subgraph "Deliveries Page State"
        DelState1[useState filter]
        DelState2[useState search]
        DelState3[useState viewMode]
        DelState4[useState selected]
        DelState5[useState sortCol/sortDir]
        
        DelState1 --> FilterTabs[Filter Tabs]
        DelState2 --> SearchBox[Search Box]
        DelState3 --> ViewToggle[Table/Cards Toggle]
        DelState4 --> DetailDrawer[Detail Drawer]
        DelState5 --> TableSort[Sortable Columns]
    end
    
    subgraph "No Global State"
        Note[Each page manages own state independently]
    end
    
    style LayoutState fill:#52b788,color:#fff
    style Note fill:#fffbeb
```

## Data Flow

```mermaid
sequenceDiagram
    participant User
    participant Page
    participant Data
    participant Component
    
    User->>Page: Visit /deliveries
    Page->>Data: Import deliveriesData
    Data-->>Page: Return mock data array
    Page->>Page: Filter & sort data
    Page->>Component: Pass filtered data
    Component-->>User: Render table/cards
    
    User->>Component: Click delivery row
    Component->>Page: Update selected state
    Page->>Component: Pass selected delivery
    Component-->>User: Show detail drawer
```

## Responsive Behavior

```mermaid
graph LR
    subgraph "Desktop > 768px"
        D1[Sidebar Always Visible]
        D2[Topbar Hidden]
        D3[Full Table View]
        D4[Wide Layout]
    end
    
    subgraph "Mobile < 768px"
        M1[Sidebar Hidden by Default]
        M2[Topbar Visible with Burger]
        M3[Responsive Table/Cards]
        M4[Stacked Layout]
    end
    
    subgraph "User Actions"
        A1[Click Burger Menu]
        A2[Sidebar Slides In]
        A3[Overlay Appears]
        A4[Click Overlay/Nav Item]
        A5[Sidebar Closes]
    end
    
    M2 --> A1
    A1 --> A2
    A2 --> A3
    A3 --> A4
    A4 --> A5
    
    style D1 fill:#52b788,color:#fff
    style M1 fill:#3b82f6,color:#fff
```

## File Dependencies

```mermaid
graph TD
    subgraph "Dashboard Pages"
        DelPage[deliveries/page.tsx]
        DrvPage[drivers/page.tsx]
        RtPage[routes/page.tsx]
    end
    
    subgraph "Shared Components"
        Primitives[primitives.tsx]
        Data[data.ts]
        StatusPill[StatusPill.tsx]
        DetailDrawer[DetailDrawer.tsx]
        Sidebar[Sidebar.tsx]
        Topbar[Topbar.tsx]
    end
    
    subgraph "Styles"
        CSS[dashboard.css]
    end
    
    DelPage --> Primitives
    DelPage --> Data
    DelPage --> StatusPill
    DelPage --> DetailDrawer
    
    DrvPage --> Primitives
    DrvPage --> Data
    
    RtPage --> Primitives
    
    Sidebar --> Primitives
    Topbar --> Primitives
    
    DelPage -.-> CSS
    DrvPage -.-> CSS
    RtPage -.-> CSS
    
    style Primitives fill:#52b788,color:#fff
    style Data fill:#52b788,color:#fff
    style CSS fill:#1a3a2a,color:#fff
```

## URL Routing Structure

```
/                           → Homepage (dark navbar)
├── /auth                   → Auth page (no navbar)
├── /blog                   → Blog (light navbar)
├── /contact                → Contact (light navbar)
└── /dashboard routes       → Dashboard (sidebar only, no navbar)
    ├── /deliveries         → Deliveries management
    ├── /drivers            → Driver management
    └── /routes             → Route visualization
```

## ConditionalNavbar Logic

```mermaid
flowchart TD
    Start[ConditionalNavbar Renders]
    Start --> CheckAuth{Is /auth?}
    CheckAuth -->|Yes| HideNav[Return null]
    CheckAuth -->|No| CheckDash{Is Dashboard Route?}
    
    CheckDash -->|Yes /deliveries| HideNav
    CheckDash -->|Yes /drivers| HideNav
    CheckDash -->|Yes /routes| HideNav
    CheckDash -->|No| CheckHome{Is Homepage?}
    
    CheckHome -->|Yes| DarkNav[Show Dark Navbar Absolute]
    CheckHome -->|No| LightNav[Show Light Navbar Normal]
    
    style HideNav fill:#ef4444,color:#fff
    style DarkNav fill:#1a3a2a,color:#fff
    style LightNav fill:#f4f7f5
```

## Implementation Status

```mermaid
gantt
    title Dashboard Separation Progress
    dateFormat YYYY-MM-DD
    section Components
    Dashboard CSS           :done, css, 2026-03-01, 1d
    Primitives             :done, prim, 2026-03-01, 1d
    Data                   :done, data, 2026-03-01, 1d
    Sidebar                :done, sb, 2026-03-02, 1d
    Topbar                 :done, tb, 2026-03-02, 1d
    StatusPill             :done, pill, 2026-03-02, 1d
    DetailDrawer           :done, drawer, 2026-03-02, 1d
    
    section Pages
    Dashboard Layout       :done, layout, 2026-03-03, 1d
    Deliveries Page        :done, del, 2026-03-03, 1d
    Drivers Page           :done, drv, 2026-03-03, 1d
    Routes Page            :done, rt, 2026-03-03, 1d
    
    section Integration
    ConditionalNavbar      :active, nav, 2026-03-04, 1d
    Testing                :test, 2026-03-04, 1d
```

## Key Design Decisions

### 1. Route Groups
- Used `(dashboard)` route group for clean URLs
- Shared layout without affecting URL structure
- Easy to add more dashboard pages

### 2. Component Separation
- Primitives for basic UI (Logo, Icon)
- Specialized components (StatusPill, DetailDrawer)
- Page-specific logic stays in pages
- Reusable across dashboard

### 3. State Management
- Local state only (no Redux/Zustand needed)
- Layout manages sidebar state
- Pages manage their own UI state
- Simple and performant

### 4. Navigation
- Next.js Link for client-side navigation
- usePathname for active state
- Browser back/forward works
- Shareable URLs

### 5. Styling
- Single CSS file for all dashboard styles
- CSS variables for theming
- Responsive breakpoints
- No CSS-in-JS overhead

## Next Steps

1. **Update ConditionalNavbar** - Add dashboard route detection
2. **Manual Testing** - Verify all pages and navigation
3. **Mobile Testing** - Test responsive behavior
4. **Production Deploy** - Ready after testing

---

**Status:** 95% Complete | **Remaining:** 1 file update + testing
