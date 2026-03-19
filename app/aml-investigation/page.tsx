// "use client"

// import { useState, useRef } from "react"
// import { DashboardLayout, Content } from "@/components/dashboard/layout"
// import { Topbar } from "@/components/dashboard/topbar"
// import { Select, TabBar, Tabs } from "@/components/dashboard/filters"
// import { KPICard, StatCard } from "@/components/dashboard/kpi-card"
// import { DashboardCard, ScoreCard } from "@/components/dashboard/card"
// import { HorizontalBar, TrendChart, ChartLegend, DonutChart, MiniBar, LineChart } from "@/components/dashboard/charts"
// import {
//   DataTable, TableHeader, TableBody,
//   CellId, CellName, CellType, CellTime, RiskBadge, StatusBadge, RowButton,
// } from "@/components/dashboard/data-table"
// import { Banner } from "@/components/dashboard/banner"
// import { ActivityFeed } from "@/components/dashboard/feed"
// import { Configuration, getDefaultAgents, getDefaultValidationRules, getDefaultToggleSettings } from "@/components/dashboard/configuration"
// import { Monitoring, getMonitoringKPIs, getMonitoringTitle } from "@/components/dashboard/monitoring"
// import { AMLCaseDetail, AMLCaseData } from "@/components/dashboard/aml-case-detail"
// import { FileText, CheckCircle, Clock, AlertTriangle, Shield, Plus, Settings, TrendingUp, Users, X, Upload } from "lucide-react"

// // ─── Sample case data (full detail) ───────────────────
// const CASE_DETAILS: Record<string, AMLCaseData> = {
//   "AML-7821": {
//     caseId: "A20250415-IND01",
//     accountNumber: "8001123456",
//     alertId: "A20250415-IND01",
//     date: "19-Mar, 12:43am",
//     customerName: "Rahul Mehta",
//     alertDetail: {
//       alertId: "A20250415-IND01",
//       alertDate: "15-04-25",
//       alertType: "Suspicious UPI Pattern",
//       severity: "Low",
//       description: "7 UPI credits from different individuals totaling ₹84,500 in 3 days labeled as freelance graphic design work to student account with no supporting contracts",
//     },
//     kycProfile: {
//       name: "Rahul Mehta",
//       riskRating: "Low",
//       customerNumber: "CUST8001",
//       countryOfCitizenship: "India",
//       dateOfBirth: "22-05-00",
//       incomeType: "Student Allowance",
//       accountNumber: "8001123456",
//       accountType: "Savings",
//       occupation: "Student",
//     },
//     transactions: [
//       { date: "01-04-25", refNo: "T800101", type: "UPI Debit",   description: "Zomato Food Order",                       currency: "INR", debit: 450,   credit: 0,     balance: 5500,  counterParty: "Zomato" },
//       { date: "05-04-25", refNo: "T800102", type: "UPI Debit",   description: "Phone Recharge",                          currency: "INR", debit: 299,   credit: 0,     balance: 5201,  counterParty: "Jio" },
//       { date: "10-04-25", refNo: "T800103", type: "NEFT Credit", description: "Monthly Allowance from Father",           currency: "INR", debit: 0,     credit: 10000, balance: 15201, counterParty: "R. Mehta" },
//       { date: "12-04-25", refNo: "T800104", type: "UPI Debit",   description: "Book Purchase",                           currency: "INR", debit: 1200,  credit: 0,     balance: 14001, counterParty: "Amazon" },
//       { date: "13-04-25", refNo: "T800105", type: "UPI Credit",  description: "Freelance project payment - Logo design", currency: "INR", debit: 0,     credit: 8000,  balance: 22001, counterParty: "A. Sharma" },
//       { date: "14-04-25", refNo: "T800106", type: "UPI Credit",  description: "Freelance payment - Social media post",   currency: "INR", debit: 0,     credit: 9500,  balance: 31501, counterParty: "V. Patel" },
//       { date: "14-04-25", refNo: "T800107", type: "UPI Credit",  description: "Website banner design",                   currency: "INR", debit: 0,     credit: 12000, balance: 43501, counterParty: "S. Reddy" },
//       { date: "15-04-25", refNo: "T800108", type: "UPI Credit",  description: "Freelance project payment - Graphic design", currency: "INR", debit: 0, credit: 12500, balance: 56001, counterParty: "S. Kumar" },
//       { date: "15-04-25", refNo: "T800109", type: "UPI Credit",  description: "Website development payment",             currency: "INR", debit: 0,     credit: 15000, balance: 71001, counterParty: "P. Singh" },
//     ],
//     historicalAlerts: [
//       { alertId: "A20230810-NEW01", investigator: "Ananya Gupta",  status: "Closed - Verified", dateClosed: "15-08-23", resolutionNotes: "New student account opened. Minimal activity expected." },
//       { alertId: "A20240215-LOW01", investigator: "Priya Sharma",  status: "Closed - Verified", dateClosed: "20-02-24", resolutionNotes: "Low balance account with sporadic transactions. Normal for student account." },
//     ],
//     rmNotes: [
//       { noteId: "N001", date: "16-04-25", author: "RM_Verma",     note: "Contacted student regarding multiple UPI credits labeled as freelance work. Student claimed he does freelance graphic design but could not provide portfolio or client contracts. Said clients found him on Telegram." },
//       { noteId: "N002", date: "17-04-25", author: "Compliance",   note: "Account temporarily restricted. Student asked to provide invoices and client agreements. Pattern matches job scam mule recruitment." },
//     ],
//   },
//   "AML-7820": {
//     caseId: "A20250415-NM01",
//     accountNumber: "9001123456",
//     alertId: "A20250415-NM01",
//     date: "19-Mar, 12:43am",
//     customerName: "OffShore Holdings FZE",
//     alertDetail: {
//       alertId: "A20250415-NM01",
//       alertDate: "15-04-25",
//       alertType: "Layering",
//       severity: "High",
//       description: "Rapid movement of funds through multiple accounts across 4 jurisdictions within 48 hours with no discernible business purpose.",
//     },
//     kycProfile: {
//       name: "OffShore Holdings FZE",
//       riskRating: "High",
//       customerNumber: "CUST9001",
//       countryOfCitizenship: "UAE",
//       dateOfBirth: "N/A",
//       incomeType: "Corporate - Trading",
//     },
//     transactions: [
//       { date: "13-04-25", refNo: "T900201", type: "SWIFT Credit", description: "Incoming wire - Shell Corp A",  currency: "USD", debit: 0,      credit: 450000, balance: 450000, counterParty: "Shell Corp A" },
//       { date: "14-04-25", refNo: "T900202", type: "SWIFT Debit",  description: "Transfer to BVI account",      currency: "USD", debit: 449500, credit: 0,      balance: 500,    counterParty: "BVI Account" },
//     ],
//     historicalAlerts: [],
//     rmNotes: [],
//   },
//   "AML-7818": {
//     caseId: "A20250415-FF01",
//     accountNumber: "7001123456",
//     alertId: "A20250415-FF01",
//     date: "19-Mar, 12:43am",
//     customerName: "FastMoney Transfer Inc",
//     alertDetail: {
//       alertId: "A20250415-FF01",
//       alertDate: "15-04-25",
//       alertType: "Integration",
//       severity: "Medium",
//       description: "Unusually high volume of small inbound transfers aggregated into a single large outbound SWIFT payment.",
//     },
//     kycProfile: {
//       name: "FastMoney Transfer Inc",
//       riskRating: "Medium",
//       customerNumber: "CUST7001",
//       countryOfCitizenship: "India",
//       dateOfBirth: "N/A",
//       incomeType: "Corporate - MSB",
//     },
//     transactions: [],
//     historicalAlerts: [],
//     rmNotes: [],
//   },
// }

// // ─── Case Queue Data ───────────────────────────────────
// const caseQueueData = [
//   { id: "AML-7821", entity: "Suspicious Corp Ltd.",  type: "Structuring",    risk: 96, status: "escalated" as const, assigned: "A. Kapoor", time: "14:45" },
//   { id: "AML-7820", entity: "OffShore Holdings FZE", type: "Layering",       risk: 89, status: "open"      as const, assigned: "S. Gupta",  time: "14:12" },
//   { id: "AML-7818", entity: "FastMoney Transfer Inc",type: "Integration",    risk: 74, status: "progress"  as const, assigned: "R. Sharma", time: "13:28" },
//   { id: "AML-7816", entity: "GlobalTrade Partners",  type: "Trade-Based ML", risk: 52, status: "progress"  as const, assigned: "M. Patel",  time: "11:55" },
//   { id: "AML-7814", entity: "Standard Business Co.", type: "Structuring",    risk: 28, status: "done"      as const, assigned: "A. Kapoor", time: "09:30" },
// ]

// const activityFeed = [
//   { id: "1", title: "New high-risk case detected",   subtitle: "AML-7821 · Suspicious Corp Ltd.",    time: "14:45", color: "#dc2626" },
//   { id: "2", title: "Case escalated to compliance",  subtitle: "AML-7820 · OffShore Holdings FZE",   time: "14:12", color: "#f59e0b" },
//   { id: "3", title: "Investigation completed",       subtitle: "AML-7814 · Standard Business Co.",   time: "09:30", color: "#059669" },
//   { id: "4", title: "AI analysis complete",          subtitle: "8 patterns identified in batch",     time: "08:00", color: "#1e5fd4" },
// ]

// const monitoringData = [
//   { id: "MON-4521", entity: "High Value Corp",   metric: "Transaction Volume", current: "$2.4M",  threshold: "$1M",    status: "breach"  as const, time: "15:42" },
//   { id: "MON-4520", entity: "Quick Transfer LLC",metric: "Daily Count",        current: "847",    threshold: "500",    status: "warning" as const, time: "14:28" },
//   { id: "MON-4519", entity: "Global Trade Inc",  metric: "Velocity",           current: "124/hr", threshold: "100/hr", status: "warning" as const, time: "12:15" },
//   { id: "MON-4518", entity: "Standard Corp",     metric: "Amount Variance",    current: "15%",    threshold: "25%",    status: "normal"  as const, time: "11:02" },
// ]

// // ─── Add Case Modal ────────────────────────────────────
// function AddCaseModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
//   const fileInputRef = useRef<HTMLInputElement>(null)
//   const [formData, setFormData] = useState({
//     entityName: "", entityType: "Individual", typology: "Structuring",
//     priority: "Medium", description: "", documents: [] as File[],
//   })

//   if (!isOpen) return null

//   return (
//     <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
//       <div className="bg-card border border-border rounded-2xl w-full max-w-lg mx-4 shadow-2xl" onClick={e => e.stopPropagation()}>
//         <div className="flex items-center justify-between px-6 py-4 border-b border-border">
//           <div>
//             <h2 className="text-lg font-semibold text-foreground">New AML Case</h2>
//             <p className="text-sm text-muted-foreground">Create a new investigation case</p>
//           </div>
//           <button onClick={onClose} className="p-2 hover:bg-secondary rounded-lg transition-colors">
//             <X className="size-5 text-muted-foreground" />
//           </button>
//         </div>
//         <form onSubmit={(e) => { e.preventDefault(); onClose() }} className="p-6 flex flex-col gap-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="flex flex-col gap-1.5">
//               <label className="text-sm font-medium text-foreground">Entity Name</label>
//               <input type="text" value={formData.entityName}
//                 onChange={e => setFormData(p => ({ ...p, entityName: e.target.value }))}
//                 className="px-3 py-2 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary"
//                 placeholder="Enter entity name" required />
//             </div>
//             <div className="flex flex-col gap-1.5">
//               <label className="text-sm font-medium text-foreground">Entity Type</label>
//               <select value={formData.entityType}
//                 onChange={e => setFormData(p => ({ ...p, entityType: e.target.value }))}
//                 className="px-3 py-2 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary">
//                 <option>Individual</option><option>Business</option><option>Network</option>
//               </select>
//             </div>
//           </div>
//           <div className="grid grid-cols-2 gap-4">
//             <div className="flex flex-col gap-1.5">
//               <label className="text-sm font-medium text-foreground">Typology</label>
//               <select value={formData.typology}
//                 onChange={e => setFormData(p => ({ ...p, typology: e.target.value }))}
//                 className="px-3 py-2 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary">
//                 <option>Structuring</option><option>Layering</option><option>Integration</option>
//                 <option>Trade-Based ML</option><option>Smurfing</option>
//               </select>
//             </div>
//             <div className="flex flex-col gap-1.5">
//               <label className="text-sm font-medium text-foreground">Priority</label>
//               <select value={formData.priority}
//                 onChange={e => setFormData(p => ({ ...p, priority: e.target.value }))}
//                 className="px-3 py-2 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary">
//                 <option>Low</option><option>Medium</option><option>High</option><option>Critical</option>
//               </select>
//             </div>
//           </div>
//           <div className="flex flex-col gap-1.5">
//             <label className="text-sm font-medium text-foreground">Description</label>
//             <textarea value={formData.description}
//               onChange={e => setFormData(p => ({ ...p, description: e.target.value }))}
//               className="px-3 py-2 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary min-h-[80px] resize-none"
//               placeholder="Describe the suspicious activity..." />
//           </div>
//           <div className="flex flex-col gap-1.5">
//             <label className="text-sm font-medium text-foreground">Supporting Documents</label>
//             <input ref={fileInputRef} type="file" className="hidden" multiple
//               onChange={e => { if (e.target.files) setFormData(p => ({ ...p, documents: [...p.documents, ...Array.from(e.target.files!)] })) }} />
//             <button type="button" onClick={() => fileInputRef.current?.click()}
//               className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-border rounded-lg text-sm text-muted-foreground hover:border-primary hover:text-primary transition-colors">
//               <Upload className="size-4" /> Click to upload files
//             </button>
//           </div>
//           <div className="flex gap-3 pt-2">
//             <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 border border-border rounded-lg text-sm font-medium hover:bg-secondary transition-colors">Cancel</button>
//             <button type="submit" className="flex-1 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">Create Case</button>
//           </div>
//         </form>
//       </div>
//     </div>
//   )
// }

// // ─── Dashboard Segment ─────────────────────────────────
// function DashboardSegment({ onCaseClick }: { onCaseClick: (id: string) => void }) {
//   const [caseTab, setCaseTab] = useState("All")

//   return (
//     <Content>
//       <div className="grid grid-cols-4 gap-3">
//         <KPICard icon={FileText}     iconColor="primary" value="1,144" valueColor="primary" label="Total Cases"    delta="↑ 6%"  deltaType="up"   footer="This month" />
//         <KPICard icon={CheckCircle}  iconColor="success" value="892"   valueColor="success" label="Cases Resolved" delta="↑ 12%" deltaType="down" footer="78% resolution rate" />
//         <KPICard icon={Clock}        iconColor="warning" value="178"   valueColor="warning" label="Pending Review" delta="→ 0%"  deltaType="flat" footer="Avg 3.2 hrs to review" />
//         <KPICard icon={AlertTriangle}iconColor="danger"  value="174"   valueColor="danger"  label="Escalated"      delta="↑ 8%"  deltaType="up"   footer="15.2% escalation rate" />
//       </div>
//       <div className="grid grid-cols-3 gap-3">
//         <StatCard icon={TrendingUp} iconColor="primary" value="$4.2M"  label="Suspicious Value"   delta="↑ 28% vs last month" deltaType="up" />
//         <StatCard icon={Users}      iconColor="warning" value="342"    label="Entities Monitored"  delta="18 high-risk flagged" deltaType="flat" />
//         <StatCard icon={Shield}     iconColor="success" value="94.8%"  label="Detection Accuracy" delta="↑ 1.2% improvement" deltaType="down" />
//       </div>
//       <div className="grid grid-cols-[1fr_320px] gap-3.5">
//         <DashboardCard title="AML Trend Analysis" subtitle="Daily case metrics"
//           action={<Select options={[{label:"Weekly",value:"Weekly"},{label:"Monthly",value:"Monthly"}]} value="Weekly" onChange={() => {}} className="h-7 text-[11.5px]" />}
//           noPadding>
//           <LineChart height={180} />
//           <div className="flex items-center justify-between px-4 pb-3 text-[11px] text-muted-foreground/70 font-mono">
//             <ChartLegend items={[{color:"#0038C1",label:"New Cases"},{color:"#F59E0B",label:"Resolved"},{color:"#DC2626",label:"Escalated"}]} />
//             <span>Mon — Sun</span>
//           </div>
//         </DashboardCard>
//         <div className="flex flex-col gap-3.5">
//           <ScoreCard label="AI Detection Rate" sublabel="Auto-detected cases" score={88} total="of 1,144 cases" color="var(--success)" />
//           <DashboardCard title="Recent Activity" action={<span className="text-xs text-primary cursor-pointer font-medium hover:underline">All</span>} noPadding className="flex-1">
//             <ActivityFeed items={activityFeed} />
//           </DashboardCard>
//         </div>
//       </div>
//       <div className="grid grid-cols-3 gap-3.5">
//         <DashboardCard title="Case Breakdown" subtitle="By typology" noPadding>
//           <DataTable>
//             <TableHeader><th>Typology</th><th>Cases</th><th>%</th></TableHeader>
//             <TableBody>
//               {[{name:"Structuring",count:412,pct:36,color:"bg-brand"},{name:"Layering",count:298,pct:26,color:"bg-warning"},{name:"Integration",count:228,pct:20,color:"bg-danger"},{name:"Trade-Based",count:206,pct:18,color:"bg-success"}].map(row => (
//                 <tr key={row.name}>
//                   <td><div className="flex items-center gap-1.5"><span className={`size-2 rounded-sm ${row.color}`} /><CellName>{row.name}</CellName></div></td>
//                   <td><span className="font-mono text-[12.5px] font-semibold text-foreground">{row.count}</span></td>
//                   <td>
//                     <div className="flex items-center gap-1.5">
//                       <div className="flex-1 h-[3px] bg-border rounded overflow-hidden"><div className={`h-full ${row.color} rounded`} style={{width:`${row.pct}%`}} /></div>
//                       <span className="font-mono text-[11px] text-muted-foreground/70 w-6">{row.pct}%</span>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </TableBody>
//           </DataTable>
//         </DashboardCard>
//         <DashboardCard title="HITL Approval Rate" subtitle="Approved vs Not Approved">
//           <div className="flex items-center gap-5">
//             <DonutChart value={78} color="#28A745" size={100} label="78%" sublabel="approved" />
//             <div className="flex flex-col gap-2 flex-1">
//               {[{label:"Approved",pct:"78%",color:"bg-success",text:"text-success"},{label:"Not Approved",pct:"22%",color:"bg-danger",text:"text-danger"}].map(i => (
//                 <div key={i.label} className="flex flex-col gap-1">
//                   <div className="flex justify-between items-center">
//                     <div className="flex items-center gap-1.5"><div className={`size-2.5 rounded-full ${i.color}`} /><span className="text-xs text-muted-foreground">{i.label}</span></div>
//                     <span className={`text-sm font-semibold font-mono ${i.text}`}>{i.pct}</span>
//                   </div>
//                   <div className="h-1 bg-border rounded overflow-hidden"><div className={`h-full ${i.color} rounded`} style={{width:i.pct}} /></div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </DashboardCard>
//         <DashboardCard title="Risk Distribution" subtitle="By risk level">
//           <div className="flex flex-col gap-2.5">
//             <HorizontalBar label="Critical" value={18} color="#DC2626" displayValue="89" />
//             <HorizontalBar label="High"     value={32} color="#F59E0B" displayValue="158" />
//             <HorizontalBar label="Medium"   value={48} color="#3b82f6" displayValue="238" />
//             <HorizontalBar label="Low"      value={72} color="#28A745" displayValue="356" />
//           </div>
//           <div className="mt-3 pt-3 border-t border-border-secondary text-[11px] text-muted-foreground/70">1,144 total cases analyzed</div>
//         </DashboardCard>
//       </div>

//       {/* Case Queue — clickable rows */}
//       <DashboardCard title="AML Case Queue" subtitle="Live · sorted by risk · click any row to open"
//         action={<div className="flex gap-1.5"><RowButton>Filter</RowButton><RowButton>Export</RowButton></div>}
//         noPadding>
//         <Tabs tabs={[{label:"All",count:1144},{label:"High Risk",count:247},{label:"Escalated",count:174},{label:"Pending",count:178}]} value={caseTab} onChange={setCaseTab} />
//         <DataTable>
//           <TableHeader>
//             <th>Case ID</th><th>Entity</th><th>Typology</th><th>Risk</th><th>Status</th><th>Assigned</th><th>Time</th><th></th>
//           </TableHeader>
//           <TableBody>
//             {caseQueueData.map((row) => (
//               <tr key={row.id} onClick={() => onCaseClick(row.id)} className="cursor-pointer">
//                 <td><CellId>{row.id}</CellId></td>
//                 <td><CellName>{row.entity}</CellName></td>
//                 <td><CellType>{row.type}</CellType></td>
//                 <td><RiskBadge level={row.risk >= 80 ? "high" : row.risk >= 50 ? "medium" : "low"} score={row.risk} /></td>
//                 <td><StatusBadge status={row.status} /></td>
//                 <td><CellType>{row.assigned}</CellType></td>
//                 <td><CellTime>{row.time}</CellTime></td>
//                 <td><RowButton>Review</RowButton></td>
//               </tr>
//             ))}
//           </TableBody>
//         </DataTable>
//       </DashboardCard>
//     </Content>
//   )
// }

// // ─── Cases Segment ─────────────────────────────────────
// function CasesSegment({ onAddCase, onCaseClick }: { onAddCase: () => void; onCaseClick: (id: string) => void }) {
//   const [caseTab, setCaseTab] = useState("All")
//   const [searchQuery, setSearchQuery] = useState("")

//   const allCases = [
//     ...caseQueueData,
//     { id: "AML-7812", entity: "Metro Finance Corp", type: "Structuring",    risk: 67, status: "progress"  as const, assigned: "S. Gupta",  time: "Yesterday" },
//     { id: "AML-7810", entity: "Delta Holdings",     type: "Integration",    risk: 82, status: "escalated" as const, assigned: "R. Sharma", time: "Yesterday" },
//     { id: "AML-7808", entity: "Swift Trade LLC",    type: "Trade-Based ML", risk: 45, status: "done"      as const, assigned: "M. Patel",  time: "2 days ago" },
//   ]

//   return (
//     <Content>
//       <DashboardCard title="All Cases" subtitle="Click any row to open full case detail"
//         action={
//           <div className="flex items-center gap-2">
//             <input type="text" placeholder="Search cases..." value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               className="h-8 px-3 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary w-64" />
//             <RowButton>Filter</RowButton>
//             <RowButton>Export</RowButton>
//           </div>
//         }
//         noPadding>
//         <Tabs tabs={[{label:"All",count:allCases.length},{label:"Open",count:3},{label:"In Progress",count:4},{label:"Escalated",count:3},{label:"Closed",count:2}]} value={caseTab} onChange={setCaseTab} />
//         <DataTable>
//           <TableHeader>
//             <th>Case ID</th><th>Entity</th><th>Typology</th><th>Risk</th><th>Status</th><th>Assigned</th><th>Time</th><th></th>
//           </TableHeader>
//           <TableBody>
//             {allCases.map((row) => (
//               <tr key={row.id} onClick={() => onCaseClick(row.id)} className="cursor-pointer">
//                 <td><CellId>{row.id}</CellId></td>
//                 <td><CellName>{row.entity}</CellName></td>
//                 <td><CellType>{row.type}</CellType></td>
//                 <td><RiskBadge level={row.risk >= 80 ? "high" : row.risk >= 50 ? "medium" : "low"} score={row.risk} /></td>
//                 <td><StatusBadge status={row.status} /></td>
//                 <td><CellType>{row.assigned}</CellType></td>
//                 <td><CellTime>{row.time}</CellTime></td>
//                 <td><RowButton>Review</RowButton></td>
//               </tr>
//             ))}
//           </TableBody>
//         </DataTable>
//       </DashboardCard>
//     </Content>
//   )
// }

// // ─── Monitoring Segment ────────────────────────────────
// function MonitoringSegment({ period, setPeriod }: { period: string; setPeriod: (v: string) => void }) {
//   const [monitorTab, setMonitorTab] = useState("All")
//   return (
//     <Content>
//       <div className="grid grid-cols-4 gap-3">
//         <KPICard icon={Shield}       iconColor="primary" value="1,247" valueColor="primary" label="Active Monitors"     delta="↑ 5%" deltaType="up"   footer="Across all entities" />
//         <KPICard icon={AlertTriangle}iconColor="danger"  value="23"    valueColor="danger"  label="Threshold Breaches"  delta="↑ 8%" deltaType="up"   footer="Requires attention" />
//         <KPICard icon={Clock}        iconColor="warning" value="156"   valueColor="warning" label="Warnings"            delta="↓ 3%" deltaType="down" footer="Approaching limits" />
//         <KPICard icon={CheckCircle}  iconColor="success" value="98.2%" valueColor="success" label="Coverage"            delta="→ 0%" deltaType="flat" footer="All entities monitored" />
//       </div>
//       <div className="grid grid-cols-[1fr_320px] gap-3.5">
//         <DashboardCard title="Monitoring Trends" subtitle="Alert volume over time"
//           action={<Select options={[{label:"Weekly",value:"Weekly"},{label:"Monthly",value:"Monthly"}]} value="Weekly" onChange={() => {}} className="h-7 text-[11.5px]" />}
//           noPadding>
//           <TrendChart height={200} />
//           <div className="flex items-center justify-between px-4 pb-3 text-[11px] text-muted-foreground/70 font-mono">
//             <ChartLegend items={[{color:"#0038C1",label:"Alerts"},{color:"#F59E0B",label:"Warnings"},{color:"#DC2626",label:"Breaches"}]} />
//             <span>Mon — Sun</span>
//           </div>
//         </DashboardCard>
//         <div className="flex flex-col gap-3.5">
//           <ScoreCard label="System Health" sublabel="All monitors operational" score={98} total="of 1,247 monitors" color="var(--success)" />
//           <DashboardCard title="Alert Types" action={<span className="text-xs text-primary cursor-pointer font-medium hover:underline">All</span>} noPadding className="flex-1">
//             <div className="flex flex-col">
//               <MiniBar label="Transaction Volume" value={42} color="#dc2626" displayValue="12" />
//               <MiniBar label="Velocity Alerts"    value={28} color="#d97706" displayValue="8" />
//               <MiniBar label="Pattern Anomalies"  value={18} color="#1e5fd4" displayValue="5" />
//               <MiniBar label="Threshold Breach"   value={12} color="#059669" displayValue="3" />
//             </div>
//           </DashboardCard>
//         </div>
//       </div>
//       <DashboardCard title="Active Monitoring Alerts" subtitle="Real-time threshold monitoring"
//         action={<div className="flex gap-1.5"><RowButton>Filter</RowButton><RowButton>Export</RowButton></div>}
//         noPadding>
//         <Tabs tabs={[{label:"All",count:monitoringData.length},{label:"Breaches",count:1},{label:"Warnings",count:2},{label:"Normal",count:1}]} value={monitorTab} onChange={setMonitorTab} />
//         <DataTable>
//           <TableHeader><th>Monitor ID</th><th>Entity</th><th>Metric</th><th>Current</th><th>Threshold</th><th>Status</th><th>Time</th><th></th></TableHeader>
//           <TableBody>
//             {monitoringData.map((row) => (
//               <tr key={row.id}>
//                 <td><CellId>{row.id}</CellId></td>
//                 <td><CellName>{row.entity}</CellName></td>
//                 <td><CellType>{row.metric}</CellType></td>
//                 <td><span className="font-mono text-xs font-medium">{row.current}</span></td>
//                 <td><span className="font-mono text-xs text-muted-foreground">{row.threshold}</span></td>
//                 <td>
//                   <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-semibold ${row.status==="breach"?"bg-danger-bg text-danger":row.status==="warning"?"bg-warning-bg text-warning":"bg-success-bg text-success"}`}>
//                     {row.status==="breach"?"Breach":row.status==="warning"?"Warning":"Normal"}
//                   </span>
//                 </td>
//                 <td><CellTime>{row.time}</CellTime></td>
//                 <td><RowButton>View</RowButton></td>
//               </tr>
//             ))}
//           </TableBody>
//         </DataTable>
//       </DashboardCard>
//     </Content>
//   )
// }

// // ─── Configuration Segment ─────────────────────────────
// function ConfigurationSegment() {
//   return (
//     <Content>
//       <Configuration
//         title="Configuration"
//         subtitle="Manage AML investigation settings and thresholds"
//         agents={getDefaultAgents("aml")}
//         validationRules={getDefaultValidationRules("aml")}
//         toggleSettings={getDefaultToggleSettings("aml")}
//         onSave={(data) => console.log("Saved:", data)}
//       />
//     </Content>
//   )
// }

// // ─── Main Page ─────────────────────────────────────────
// export default function AMLInvestigationPage() {
//   const [activeTab, setActiveTab]     = useState("Dashboard")
//   const [period, setPeriod]           = useState("Last 7 Days")
//   const [showAddCaseModal, setShowAddCaseModal] = useState(false)
//   const [selectedCaseId, setSelectedCaseId]     = useState<string | null>(null)

//   // When a case row is clicked, look up detail data
//   const handleCaseClick = (id: string) => {
//     setSelectedCaseId(id)
//   }
//   const handleBack = () => setSelectedCaseId(null)

//   // ── Case detail full-screen overlay ──
//   if (selectedCaseId) {
//     const detail = CASE_DETAILS[selectedCaseId] ?? CASE_DETAILS["AML-7821"]
//     return (
//       <DashboardLayout>
//         <Topbar title="AML Investigation" subtitle={`Case: ${detail.caseId}`} />
//         <AMLCaseDetail
//           data={detail}
//           onBack={handleBack}
//           onInvestigate={() => console.log("Investigate:", selectedCaseId)}
//         />
//       </DashboardLayout>
//     )
//   }

//   return (
//     <DashboardLayout>
//       <Topbar title="AML Investigation" subtitle="Anti-Money Laundering case management">
//         <TabBar tabs={["Dashboard", "Cases", "Monitoring", "Configuration"]} value={activeTab} onChange={setActiveTab} />
//         <Select
//           options={[{label:"Today",value:"Today"},{label:"Last 7 Days",value:"Last 7 Days"},{label:"Last 30 Days",value:"Last 30 Days"}]}
//           value={period} onChange={setPeriod}
//         />
//         <button className="p-2 rounded-lg hover:bg-secondary transition-colors relative">
//           <Settings className="size-4 text-muted-foreground" />
//           <span className="absolute -top-0.5 -right-0.5 size-4 bg-danger text-[10px] text-white rounded-full flex items-center justify-center font-medium">3</span>
//         </button>
//         {activeTab === "Cases" && (
//           <button onClick={() => setShowAddCaseModal(true)}
//             className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors">
//             <Plus className="size-4" /> New Case
//           </button>
//         )}
//       </Topbar>

//       <Banner icon={Shield} title="AML Investigation Dashboard" subtitle="Anti-Money Laundering detection and case management" gradient="bg-brand" />

//       {activeTab === "Dashboard"     && <DashboardSegment   onCaseClick={handleCaseClick} />}
//       {activeTab === "Cases"         && <CasesSegment       onAddCase={() => setShowAddCaseModal(true)} onCaseClick={handleCaseClick} />}
//       {activeTab === "Monitoring"    && <MonitoringSegment  period={period} setPeriod={setPeriod} />}
//       {activeTab === "Configuration" && <ConfigurationSegment />}

//       <AddCaseModal isOpen={showAddCaseModal} onClose={() => setShowAddCaseModal(false)} />
//     </DashboardLayout>
//   )
// }

"use client"

import { useState, useRef } from "react"
import { DashboardLayout, Content } from "@/components/dashboard/layout"
import { Topbar } from "@/components/dashboard/topbar"
import { Select, Tabs } from "@/components/dashboard/filters"
import { KPICard, StatCard } from "@/components/dashboard/kpi-card"
import { DashboardCard, ScoreCard } from "@/components/dashboard/card"
import { HorizontalBar, TrendChart, ChartLegend, DonutChart, MiniBar, LineChart } from "@/components/dashboard/charts"
import {
  DataTable, TableHeader, TableBody,
  CellId, CellName, CellType, CellTime, RiskBadge, StatusBadge, RowButton,
} from "@/components/dashboard/data-table"
import { Banner } from "@/components/dashboard/banner"
import { ActivityFeed } from "@/components/dashboard/feed"
import { Configuration, getDefaultAgents, getDefaultValidationRules, getDefaultToggleSettings } from "@/components/dashboard/configuration"
import { Monitoring, getMonitoringKPIs, getMonitoringTitle } from "@/components/dashboard/monitoring"
import { AMLCaseDetail, AMLCaseData } from "@/components/dashboard/aml-case-detail"
import { FileText, CheckCircle, Clock, AlertTriangle, Shield, Plus, Settings, TrendingUp, Users, X, Upload } from "lucide-react"

// ─── Sample case data (full detail) ───────────────────
const CASE_DETAILS: Record<string, AMLCaseData> = {
  "AML-7821": {
    caseId: "A20250415-IND01",
    accountNumber: "8001123456",
    alertId: "A20250415-IND01",
    date: "19-Mar, 12:43am",
    customerName: "Rahul Mehta",
    alertDetail: {
      alertId: "A20250415-IND01",
      alertDate: "15-04-25",
      alertType: "Suspicious UPI Pattern",
      severity: "Low",
      description: "7 UPI credits from different individuals totaling ₹84,500 in 3 days labeled as freelance graphic design work to student account with no supporting contracts",
    },
    kycProfile: {
      name: "Rahul Mehta",
      riskRating: "Low",
      customerNumber: "CUST8001",
      countryOfCitizenship: "India",
      dateOfBirth: "22-05-00",
      incomeType: "Student Allowance",
      accountNumber: "8001123456",
      accountType: "Savings",
      occupation: "Student",
    },
    transactions: [
      { date: "01-04-25", refNo: "T800101", type: "UPI Debit",   description: "Zomato Food Order",                       currency: "INR", debit: 450,   credit: 0,     balance: 5500,  counterParty: "Zomato" },
      { date: "05-04-25", refNo: "T800102", type: "UPI Debit",   description: "Phone Recharge",                          currency: "INR", debit: 299,   credit: 0,     balance: 5201,  counterParty: "Jio" },
      { date: "10-04-25", refNo: "T800103", type: "NEFT Credit", description: "Monthly Allowance from Father",           currency: "INR", debit: 0,     credit: 10000, balance: 15201, counterParty: "R. Mehta" },
      { date: "12-04-25", refNo: "T800104", type: "UPI Debit",   description: "Book Purchase",                           currency: "INR", debit: 1200,  credit: 0,     balance: 14001, counterParty: "Amazon" },
      { date: "13-04-25", refNo: "T800105", type: "UPI Credit",  description: "Freelance project payment - Logo design", currency: "INR", debit: 0,     credit: 8000,  balance: 22001, counterParty: "A. Sharma" },
      { date: "14-04-25", refNo: "T800106", type: "UPI Credit",  description: "Freelance payment - Social media post",   currency: "INR", debit: 0,     credit: 9500,  balance: 31501, counterParty: "V. Patel" },
      { date: "14-04-25", refNo: "T800107", type: "UPI Credit",  description: "Website banner design",                   currency: "INR", debit: 0,     credit: 12000, balance: 43501, counterParty: "S. Reddy" },
      { date: "15-04-25", refNo: "T800108", type: "UPI Credit",  description: "Freelance project payment - Graphic design", currency: "INR", debit: 0, credit: 12500, balance: 56001, counterParty: "S. Kumar" },
      { date: "15-04-25", refNo: "T800109", type: "UPI Credit",  description: "Website development payment",             currency: "INR", debit: 0,     credit: 15000, balance: 71001, counterParty: "P. Singh" },
    ],
    historicalAlerts: [
      { alertId: "A20230810-NEW01", investigator: "Ananya Gupta",  status: "Closed - Verified", dateClosed: "15-08-23", resolutionNotes: "New student account opened. Minimal activity expected." },
      { alertId: "A20240215-LOW01", investigator: "Priya Sharma",  status: "Closed - Verified", dateClosed: "20-02-24", resolutionNotes: "Low balance account with sporadic transactions. Normal for student account." },
    ],
    rmNotes: [
      { noteId: "N001", date: "16-04-25", author: "RM_Verma",     note: "Contacted student regarding multiple UPI credits labeled as freelance work. Student claimed he does freelance graphic design but could not provide portfolio or client contracts. Said clients found him on Telegram." },
      { noteId: "N002", date: "17-04-25", author: "Compliance",   note: "Account temporarily restricted. Student asked to provide invoices and client agreements. Pattern matches job scam mule recruitment." },
    ],
  },
  "AML-7820": {
    caseId: "A20250415-NM01",
    accountNumber: "9001123456",
    alertId: "A20250415-NM01",
    date: "19-Mar, 12:43am",
    customerName: "OffShore Holdings FZE",
    alertDetail: {
      alertId: "A20250415-NM01",
      alertDate: "15-04-25",
      alertType: "Layering",
      severity: "High",
      description: "Rapid movement of funds through multiple accounts across 4 jurisdictions within 48 hours with no discernible business purpose.",
    },
    kycProfile: {
      name: "OffShore Holdings FZE",
      riskRating: "High",
      customerNumber: "CUST9001",
      countryOfCitizenship: "UAE",
      dateOfBirth: "N/A",
      incomeType: "Corporate - Trading",
    },
    transactions: [
      { date: "13-04-25", refNo: "T900201", type: "SWIFT Credit", description: "Incoming wire - Shell Corp A",  currency: "USD", debit: 0,      credit: 450000, balance: 450000, counterParty: "Shell Corp A" },
      { date: "14-04-25", refNo: "T900202", type: "SWIFT Debit",  description: "Transfer to BVI account",      currency: "USD", debit: 449500, credit: 0,      balance: 500,    counterParty: "BVI Account" },
    ],
    historicalAlerts: [],
    rmNotes: [],
  },
  "AML-7818": {
    caseId: "A20250415-FF01",
    accountNumber: "7001123456",
    alertId: "A20250415-FF01",
    date: "19-Mar, 12:43am",
    customerName: "FastMoney Transfer Inc",
    alertDetail: {
      alertId: "A20250415-FF01",
      alertDate: "15-04-25",
      alertType: "Integration",
      severity: "Medium",
      description: "Unusually high volume of small inbound transfers aggregated into a single large outbound SWIFT payment.",
    },
    kycProfile: {
      name: "FastMoney Transfer Inc",
      riskRating: "Medium",
      customerNumber: "CUST7001",
      countryOfCitizenship: "India",
      dateOfBirth: "N/A",
      incomeType: "Corporate - MSB",
    },
    transactions: [],
    historicalAlerts: [],
    rmNotes: [],
  },
}

// ─── Case Queue Data ───────────────────────────────────
const caseQueueData = [
  { id: "AML-7821", entity: "Suspicious Corp Ltd.",  type: "Structuring",    risk: 96, status: "escalated" as const, assigned: "A. Kapoor", time: "14:45" },
  { id: "AML-7820", entity: "OffShore Holdings FZE", type: "Layering",       risk: 89, status: "open"      as const, assigned: "S. Gupta",  time: "14:12" },
  { id: "AML-7818", entity: "FastMoney Transfer Inc",type: "Integration",    risk: 74, status: "progress"  as const, assigned: "R. Sharma", time: "13:28" },
  { id: "AML-7816", entity: "GlobalTrade Partners",  type: "Trade-Based ML", risk: 52, status: "progress"  as const, assigned: "M. Patel",  time: "11:55" },
  { id: "AML-7814", entity: "Standard Business Co.", type: "Structuring",    risk: 28, status: "done"      as const, assigned: "A. Kapoor", time: "09:30" },
]

const activityFeed = [
  { id: "1", title: "New high-risk case detected",   subtitle: "AML-7821 · Suspicious Corp Ltd.",    time: "14:45", color: "#dc2626" },
  { id: "2", title: "Case escalated to compliance",  subtitle: "AML-7820 · OffShore Holdings FZE",   time: "14:12", color: "#f59e0b" },
  { id: "3", title: "Investigation completed",       subtitle: "AML-7814 · Standard Business Co.",   time: "09:30", color: "#059669" },
  { id: "4", title: "AI analysis complete",          subtitle: "8 patterns identified in batch",     time: "08:00", color: "#1e5fd4" },
]

const monitoringData = [
  { id: "MON-4521", entity: "High Value Corp",   metric: "Transaction Volume", current: "$2.4M",  threshold: "$1M",    status: "breach"  as const, time: "15:42" },
  { id: "MON-4520", entity: "Quick Transfer LLC",metric: "Daily Count",        current: "847",    threshold: "500",    status: "warning" as const, time: "14:28" },
  { id: "MON-4519", entity: "Global Trade Inc",  metric: "Velocity",           current: "124/hr", threshold: "100/hr", status: "warning" as const, time: "12:15" },
  { id: "MON-4518", entity: "Standard Corp",     metric: "Amount Variance",    current: "15%",    threshold: "25%",    status: "normal"  as const, time: "11:02" },
]

// ─── Add Case Modal ────────────────────────────────────
function AddCaseModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [formData, setFormData] = useState({
    entityName: "", entityType: "Individual", typology: "Structuring",
    priority: "Medium", description: "", documents: [] as File[],
  })

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-card border border-border rounded-2xl w-full max-w-lg mx-4 shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div>
            <h2 className="text-lg font-semibold text-foreground">New AML Case</h2>
            <p className="text-sm text-muted-foreground">Create a new investigation case</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <X className="size-5 text-muted-foreground" />
          </button>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); onClose() }} className="p-6 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">Entity Name</label>
              <input type="text" value={formData.entityName}
                onChange={e => setFormData(p => ({ ...p, entityName: e.target.value }))}
                className="px-3 py-2 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary"
                placeholder="Enter entity name" required />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">Entity Type</label>
              <select value={formData.entityType}
                onChange={e => setFormData(p => ({ ...p, entityType: e.target.value }))}
                className="px-3 py-2 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary">
                <option>Individual</option><option>Business</option><option>Network</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">Typology</label>
              <select value={formData.typology}
                onChange={e => setFormData(p => ({ ...p, typology: e.target.value }))}
                className="px-3 py-2 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary">
                <option>Structuring</option><option>Layering</option><option>Integration</option>
                <option>Trade-Based ML</option><option>Smurfing</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">Priority</label>
              <select value={formData.priority}
                onChange={e => setFormData(p => ({ ...p, priority: e.target.value }))}
                className="px-3 py-2 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary">
                <option>Low</option><option>Medium</option><option>High</option><option>Critical</option>
              </select>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Description</label>
            <textarea value={formData.description}
              onChange={e => setFormData(p => ({ ...p, description: e.target.value }))}
              className="px-3 py-2 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary min-h-[80px] resize-none"
              placeholder="Describe the suspicious activity..." />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">Supporting Documents</label>
            <input ref={fileInputRef} type="file" className="hidden" multiple
              onChange={e => { if (e.target.files) setFormData(p => ({ ...p, documents: [...p.documents, ...Array.from(e.target.files!)] })) }} />
            <button type="button" onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-border rounded-lg text-sm text-muted-foreground hover:border-primary hover:text-primary transition-colors">
              <Upload className="size-4" /> Click to upload files
            </button>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 border border-border rounded-lg text-sm font-medium hover:bg-secondary transition-colors">Cancel</button>
            <button type="submit" className="flex-1 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">Create Case</button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ─── Dashboard Segment ─────────────────────────────────
function DashboardSegment({ onCaseClick }: { onCaseClick: (id: string) => void }) {
  const [caseTab, setCaseTab] = useState("All")

  return (
    <Content>
      <div className="grid grid-cols-4 gap-3">
        <KPICard icon={FileText}     iconColor="primary" value="1,144" valueColor="primary" label="Total Cases"    delta="↑ 6%"  deltaType="up"   footer="This month" />
        <KPICard icon={CheckCircle}  iconColor="success" value="892"   valueColor="success" label="Cases Resolved" delta="↑ 12%" deltaType="down" footer="78% resolution rate" />
        <KPICard icon={Clock}        iconColor="warning" value="178"   valueColor="warning" label="Pending Review" delta="→ 0%"  deltaType="flat" footer="Avg 3.2 hrs to review" />
        <KPICard icon={AlertTriangle}iconColor="danger"  value="174"   valueColor="danger"  label="Escalated"      delta="↑ 8%"  deltaType="up"   footer="15.2% escalation rate" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <StatCard icon={TrendingUp} iconColor="primary" value="$4.2M"  label="Suspicious Value"   delta="↑ 28% vs last month" deltaType="up" />
        <StatCard icon={Users}      iconColor="warning" value="342"    label="Entities Monitored"  delta="18 high-risk flagged" deltaType="flat" />
        <StatCard icon={Shield}     iconColor="success" value="94.8%"  label="Detection Accuracy" delta="↑ 1.2% improvement" deltaType="down" />
      </div>
      <div className="grid grid-cols-[1fr_320px] gap-3.5">
        <DashboardCard title="AML Trend Analysis" subtitle="Daily case metrics"
          action={<Select options={[{label:"Weekly",value:"Weekly"},{label:"Monthly",value:"Monthly"}]} value="Weekly" onChange={() => {}} className="h-7 text-[11.5px]" />}
          noPadding>
          <LineChart height={180} />
          <div className="flex items-center justify-between px-4 pb-3 text-[11px] text-muted-foreground/70 font-mono">
            <ChartLegend items={[{color:"#0038C1",label:"New Cases"},{color:"#F59E0B",label:"Resolved"},{color:"#DC2626",label:"Escalated"}]} />
            <span>Mon — Sun</span>
          </div>
        </DashboardCard>
        <div className="flex flex-col gap-3.5">
          <ScoreCard label="AI Detection Rate" sublabel="Auto-detected cases" score={88} total="of 1,144 cases" color="var(--success)" />
          <DashboardCard title="Recent Activity" action={<span className="text-xs text-primary cursor-pointer font-medium hover:underline">All</span>} noPadding className="flex-1">
            <ActivityFeed items={activityFeed} />
          </DashboardCard>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3.5">
        <DashboardCard title="Case Breakdown" subtitle="By typology" noPadding>
          <DataTable>
            <TableHeader><th>Typology</th><th>Cases</th><th>%</th></TableHeader>
            <TableBody>
              {[{name:"Structuring",count:412,pct:36,color:"bg-brand"},{name:"Layering",count:298,pct:26,color:"bg-warning"},{name:"Integration",count:228,pct:20,color:"bg-danger"},{name:"Trade-Based",count:206,pct:18,color:"bg-success"}].map(row => (
                <tr key={row.name}>
                  <td><div className="flex items-center gap-1.5"><span className={`size-2 rounded-sm ${row.color}`} /><CellName>{row.name}</CellName></div></td>
                  <td><span className="font-mono text-[12.5px] font-semibold text-foreground">{row.count}</span></td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <div className="flex-1 h-[3px] bg-border rounded overflow-hidden"><div className={`h-full ${row.color} rounded`} style={{width:`${row.pct}%`}} /></div>
                      <span className="font-mono text-[11px] text-muted-foreground/70 w-6">{row.pct}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </TableBody>
          </DataTable>
        </DashboardCard>
        <DashboardCard title="HITL Approval Rate" subtitle="Approved vs Not Approved">
          <div className="flex items-center gap-5">
            <DonutChart value={78} color="#28A745" size={100} label="78%" sublabel="approved" />
            <div className="flex flex-col gap-2 flex-1">
              {[{label:"Approved",pct:"78%",color:"bg-success",text:"text-success"},{label:"Not Approved",pct:"22%",color:"bg-danger",text:"text-danger"}].map(i => (
                <div key={i.label} className="flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1.5"><div className={`size-2.5 rounded-full ${i.color}`} /><span className="text-xs text-muted-foreground">{i.label}</span></div>
                    <span className={`text-sm font-semibold font-mono ${i.text}`}>{i.pct}</span>
                  </div>
                  <div className="h-1 bg-border rounded overflow-hidden"><div className={`h-full ${i.color} rounded`} style={{width:i.pct}} /></div>
                </div>
              ))}
            </div>
          </div>
        </DashboardCard>
        <DashboardCard title="Risk Distribution" subtitle="By risk level">
          <div className="flex flex-col gap-2.5">
            <HorizontalBar label="Critical" value={18} color="#DC2626" displayValue="89" />
            <HorizontalBar label="High"     value={32} color="#F59E0B" displayValue="158" />
            <HorizontalBar label="Medium"   value={48} color="#3b82f6" displayValue="238" />
            <HorizontalBar label="Low"      value={72} color="#28A745" displayValue="356" />
          </div>
          <div className="mt-3 pt-3 border-t border-border-secondary text-[11px] text-muted-foreground/70">1,144 total cases analyzed</div>
        </DashboardCard>
      </div>

      {/* Case Queue — clickable rows */}
      <DashboardCard title="AML Case Queue" subtitle="Live · sorted by risk · click any row to open"
        action={<div className="flex gap-1.5"><RowButton>Filter</RowButton><RowButton>Export</RowButton></div>}
        noPadding>
        <Tabs tabs={[{label:"All",count:1144},{label:"High Risk",count:247},{label:"Escalated",count:174},{label:"Pending",count:178}]} value={caseTab} onChange={setCaseTab} />
        <DataTable>
          <TableHeader>
            <th>Case ID</th><th>Entity</th><th>Typology</th><th>Risk</th><th>Status</th><th>Assigned</th><th>Time</th><th></th>
          </TableHeader>
          <TableBody>
            {caseQueueData.map((row) => (
              <tr key={row.id} onClick={() => onCaseClick(row.id)} className="cursor-pointer">
                <td><CellId>{row.id}</CellId></td>
                <td><CellName>{row.entity}</CellName></td>
                <td><CellType>{row.type}</CellType></td>
                <td><RiskBadge level={row.risk >= 80 ? "high" : row.risk >= 50 ? "medium" : "low"} score={row.risk} /></td>
                <td><StatusBadge status={row.status} /></td>
                <td><CellType>{row.assigned}</CellType></td>
                <td><CellTime>{row.time}</CellTime></td>
                <td><RowButton>Review</RowButton></td>
              </tr>
            ))}
          </TableBody>
        </DataTable>
      </DashboardCard>
    </Content>
  )
}

// ─── Cases Segment ─────────────────────────────────────
function CasesSegment({ onAddCase, onCaseClick }: { onAddCase: () => void; onCaseClick: (id: string) => void }) {
  const [caseTab, setCaseTab] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const allCases = [
    ...caseQueueData,
    { id: "AML-7812", entity: "Metro Finance Corp", type: "Structuring",    risk: 67, status: "progress"  as const, assigned: "S. Gupta",  time: "Yesterday" },
    { id: "AML-7810", entity: "Delta Holdings",     type: "Integration",    risk: 82, status: "escalated" as const, assigned: "R. Sharma", time: "Yesterday" },
    { id: "AML-7808", entity: "Swift Trade LLC",    type: "Trade-Based ML", risk: 45, status: "done"      as const, assigned: "M. Patel",  time: "2 days ago" },
  ]

  return (
    <Content>
      <DashboardCard title="All Cases" subtitle="Click any row to open full case detail"
        action={
          <div className="flex items-center gap-2">
            <input type="text" placeholder="Search cases..." value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-8 px-3 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary w-64" />
            <RowButton>Filter</RowButton>
            <RowButton>Export</RowButton>
          </div>
        }
        noPadding>
        <Tabs tabs={[{label:"All",count:allCases.length},{label:"Open",count:3},{label:"In Progress",count:4},{label:"Escalated",count:3},{label:"Closed",count:2}]} value={caseTab} onChange={setCaseTab} />
        <DataTable>
          <TableHeader>
            <th>Case ID</th><th>Entity</th><th>Typology</th><th>Risk</th><th>Status</th><th>Assigned</th><th>Time</th><th></th>
          </TableHeader>
          <TableBody>
            {allCases.map((row) => (
              <tr key={row.id} onClick={() => onCaseClick(row.id)} className="cursor-pointer">
                <td><CellId>{row.id}</CellId></td>
                <td><CellName>{row.entity}</CellName></td>
                <td><CellType>{row.type}</CellType></td>
                <td><RiskBadge level={row.risk >= 80 ? "high" : row.risk >= 50 ? "medium" : "low"} score={row.risk} /></td>
                <td><StatusBadge status={row.status} /></td>
                <td><CellType>{row.assigned}</CellType></td>
                <td><CellTime>{row.time}</CellTime></td>
                <td><RowButton>Review</RowButton></td>
              </tr>
            ))}
          </TableBody>
        </DataTable>
      </DashboardCard>
    </Content>
  )
}

// ─── Monitoring Segment ────────────────────────────────
function MonitoringSegment({ period, setPeriod }: { period: string; setPeriod: (v: string) => void }) {
  const [monitorTab, setMonitorTab] = useState("All")
  return (
    <Content>
      <div className="grid grid-cols-4 gap-3">
        <KPICard icon={Shield}       iconColor="primary" value="1,247" valueColor="primary" label="Active Monitors"     delta="↑ 5%" deltaType="up"   footer="Across all entities" />
        <KPICard icon={AlertTriangle}iconColor="danger"  value="23"    valueColor="danger"  label="Threshold Breaches"  delta="↑ 8%" deltaType="up"   footer="Requires attention" />
        <KPICard icon={Clock}        iconColor="warning" value="156"   valueColor="warning" label="Warnings"            delta="↓ 3%" deltaType="down" footer="Approaching limits" />
        <KPICard icon={CheckCircle}  iconColor="success" value="98.2%" valueColor="success" label="Coverage"            delta="→ 0%" deltaType="flat" footer="All entities monitored" />
      </div>
      <div className="grid grid-cols-[1fr_320px] gap-3.5">
        <DashboardCard title="Monitoring Trends" subtitle="Alert volume over time"
          action={<Select options={[{label:"Weekly",value:"Weekly"},{label:"Monthly",value:"Monthly"}]} value="Weekly" onChange={() => {}} className="h-7 text-[11.5px]" />}
          noPadding>
          <TrendChart height={200} />
          <div className="flex items-center justify-between px-4 pb-3 text-[11px] text-muted-foreground/70 font-mono">
            <ChartLegend items={[{color:"#0038C1",label:"Alerts"},{color:"#F59E0B",label:"Warnings"},{color:"#DC2626",label:"Breaches"}]} />
            <span>Mon — Sun</span>
          </div>
        </DashboardCard>
        <div className="flex flex-col gap-3.5">
          <ScoreCard label="System Health" sublabel="All monitors operational" score={98} total="of 1,247 monitors" color="var(--success)" />
          <DashboardCard title="Alert Types" action={<span className="text-xs text-primary cursor-pointer font-medium hover:underline">All</span>} noPadding className="flex-1">
            <div className="flex flex-col">
              <MiniBar label="Transaction Volume" value={42} color="#dc2626" displayValue="12" />
              <MiniBar label="Velocity Alerts"    value={28} color="#d97706" displayValue="8" />
              <MiniBar label="Pattern Anomalies"  value={18} color="#1e5fd4" displayValue="5" />
              <MiniBar label="Threshold Breach"   value={12} color="#059669" displayValue="3" />
            </div>
          </DashboardCard>
        </div>
      </div>
      <DashboardCard title="Active Monitoring Alerts" subtitle="Real-time threshold monitoring"
        action={<div className="flex gap-1.5"><RowButton>Filter</RowButton><RowButton>Export</RowButton></div>}
        noPadding>
        <Tabs tabs={[{label:"All",count:monitoringData.length},{label:"Breaches",count:1},{label:"Warnings",count:2},{label:"Normal",count:1}]} value={monitorTab} onChange={setMonitorTab} />
        <DataTable>
          <TableHeader><th>Monitor ID</th><th>Entity</th><th>Metric</th><th>Current</th><th>Threshold</th><th>Status</th><th>Time</th><th></th></TableHeader>
          <TableBody>
            {monitoringData.map((row) => (
              <tr key={row.id}>
                <td><CellId>{row.id}</CellId></td>
                <td><CellName>{row.entity}</CellName></td>
                <td><CellType>{row.metric}</CellType></td>
                <td><span className="font-mono text-xs font-medium">{row.current}</span></td>
                <td><span className="font-mono text-xs text-muted-foreground">{row.threshold}</span></td>
                <td>
                  <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-semibold ${row.status==="breach"?"bg-danger-bg text-danger":row.status==="warning"?"bg-warning-bg text-warning":"bg-success-bg text-success"}`}>
                    {row.status==="breach"?"Breach":row.status==="warning"?"Warning":"Normal"}
                  </span>
                </td>
                <td><CellTime>{row.time}</CellTime></td>
                <td><RowButton>View</RowButton></td>
              </tr>
            ))}
          </TableBody>
        </DataTable>
      </DashboardCard>
    </Content>
  )
}

// ─── Configuration Segment ─────────────────────────────
function ConfigurationSegment() {
  return (
    <Content>
      <Configuration
        title="Configuration"
        subtitle="Manage AML investigation settings and thresholds"
        agents={getDefaultAgents("aml")}
        validationRules={getDefaultValidationRules("aml")}
        toggleSettings={getDefaultToggleSettings("aml")}
        onSave={(data) => console.log("Saved:", data)}
      />
    </Content>
  )
}

// ─── Main Page ─────────────────────────────────────────
export default function AMLInvestigationPage() {
  const [activeTab, setActiveTab]     = useState("Dashboard")
  const [period, setPeriod]           = useState("Last 7 Days")
  const [showAddCaseModal, setShowAddCaseModal] = useState(false)
  const [selectedCaseId, setSelectedCaseId]     = useState<string | null>(null)

  // When a case row is clicked, look up detail data
  const handleCaseClick = (id: string) => {
    setSelectedCaseId(id)
  }
  const handleBack = () => setSelectedCaseId(null)

  // ── Case detail full-screen overlay ──
  if (selectedCaseId) {
    const detail = CASE_DETAILS[selectedCaseId] ?? CASE_DETAILS["AML-7821"]
    return (
      <DashboardLayout>
        <Topbar title="AML Investigation" subtitle={`Case: ${detail.caseId}`} />
        <AMLCaseDetail
          data={detail}
          onBack={handleBack}
          onInvestigate={() => console.log("Investigate:", selectedCaseId)}
        />
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <Topbar
        title="AML Investigation"
        tabs={["Dashboard", "Cases", "Monitoring", "Configuration"]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      >
        <Select
          options={[{label:"Today",value:"Today"},{label:"Last 7 Days",value:"Last 7 Days"},{label:"Last 30 Days",value:"Last 30 Days"}]}
          value={period} onChange={setPeriod}
        />
        <button className="p-1.5 rounded-lg hover:bg-secondary transition-colors relative">
          <Settings className="size-4 text-muted-foreground" />
          <span className="absolute -top-0.5 -right-0.5 size-3.5 bg-danger text-[9px] text-white rounded-full flex items-center justify-center font-medium">3</span>
        </button>
        {activeTab === "Cases" && (
          <button onClick={() => setShowAddCaseModal(true)}
            className="inline-flex items-center gap-1.5 px-3 h-7 bg-primary text-primary-foreground rounded-md text-xs font-medium hover:bg-primary/90 transition-colors">
            <Plus className="size-3" /> New Case
          </button>
        )}
      </Topbar>

      <Banner icon={Shield} title="AML Investigation Dashboard" subtitle="Anti-Money Laundering detection and case management" gradient="bg-brand" />

      {activeTab === "Dashboard"     && <DashboardSegment   onCaseClick={handleCaseClick} />}
      {activeTab === "Cases"         && <CasesSegment       onAddCase={() => setShowAddCaseModal(true)} onCaseClick={handleCaseClick} />}
      {activeTab === "Monitoring"    && <MonitoringSegment  period={period} setPeriod={setPeriod} />}
      {activeTab === "Configuration" && <ConfigurationSegment />}

      <AddCaseModal isOpen={showAddCaseModal} onClose={() => setShowAddCaseModal(false)} />
    </DashboardLayout>
  )
}