// // "use client"

// // import { useState } from "react"
// // import { DashboardLayout, Content } from "@/components/dashboard/layout"
// // import { Topbar } from "@/components/dashboard/topbar"
// // import { Select, Tabs, TabBar } from "@/components/dashboard/filters"
// // import { DashboardCard } from "@/components/dashboard/card"
// // import { HorizontalBar, TrendChart, ChartLegend, DonutChart, Sparkline } from "@/components/dashboard/charts"
// // import {
// //   DataTable,
// //   TableHeader,
// //   TableBody,
// //   CellId,
// //   CellName,
// //   CellType,
// //   CellTime,
// //   RiskBadge,
// //   StatusBadge,
// //   RowButton,
// // } from "@/components/dashboard/data-table"
// // import { Banner } from "@/components/dashboard/banner"
// // import { Configuration, getDefaultAgents, getDefaultValidationRules, getDefaultToggleSettings } from "@/components/dashboard/configuration"
// // import { Monitoring, getMonitoringKPIs, getMonitoringTitle } from "@/components/dashboard/monitoring"
// // import { FileText, UserPlus, X, Upload, Plus, Settings, Clock, ChevronDown, ChevronUp, Activity, Save } from "lucide-react"

// // // Main tabs
// // const mainTabs = ["Dashboard", "Cases", "Monitoring", "Configuration"]

// // // Cases table data
// // const casesTableData = [
// //   { no: 1, alertId: "MO-3301", customerId: "MERCH-001", customerName: "Merchant X Corp", status: "open" as const },
// //   { no: 2, alertId: "MO-3300", customerId: "MERCH-002", customerName: "FastPay Solutions", status: "progress" as const },
// //   { no: 3, alertId: "MO-3298", customerId: "MERCH-003", customerName: "QuickStore Inc", status: "escalated" as const },
// //   { no: 4, alertId: "MO-3295", customerId: "MERCH-004", customerName: "PayEase Ltd", status: "done" as const },
// //   { no: 5, alertId: "MO-3290", customerId: "MERCH-005", customerName: "ShopNow PLC", status: "open" as const },
// // ]

// // // Agents config
// // const agentsConfig = [
// //   { id: "agent-1", name: "KYC Document Verification Agent", description: "Verifies identity documents and business registration", enabled: true, checksEnabled: 5, totalChecks: 5 },
// //   { id: "agent-2", name: "Business Registry Check Agent", description: "Validates company registration and legal status", enabled: true, checksEnabled: 4, totalChecks: 4 },
// //   { id: "agent-3", name: "Beneficial Owner Analysis Agent", description: "Identifies and verifies beneficial owners", enabled: true, checksEnabled: 3, totalChecks: 3 },
// //   { id: "agent-4", name: "PEP & Sanctions Screening Agent", description: "Screens against PEP lists and sanctions databases", enabled: true, checksEnabled: 4, totalChecks: 4 },
// //   { id: "agent-5", name: "Address Verification Agent", description: "Validates business and principal addresses", enabled: false, checksEnabled: 0, totalChecks: 3 },
// //   { id: "agent-6", name: "Bank Account Verification Agent", description: "Verifies bank account ownership and validity", enabled: true, checksEnabled: 2, totalChecks: 2 },
// // ]

// // // Validation rules
// // const validationRules = [
// //   { id: "rule-1", name: "Document Expiry Check", description: "Reject expired identity documents", value: "90 days", enabled: true },
// //   { id: "rule-2", name: "Business Age Requirement", description: "Minimum business operating history", value: "6 months", enabled: true },
// //   { id: "rule-3", name: "PEP Enhanced Due Diligence", description: "Additional checks for PEP-related applications", value: "Enabled", enabled: true },
// //   { id: "rule-4", name: "High-risk Country Screening", description: "Enhanced screening for high-risk jurisdictions", value: "FATF List", enabled: true },
// //   { id: "rule-5", name: "Beneficial Owner Threshold", description: "Ownership percentage requiring disclosure", value: "25%", enabled: false },
// // ]

// // const caseQueueData = [
// //   {
// //     id: "MO-3301",
// //     merchant: "Merchant X Corp",
// //     category: "KYC Review",
// //     risk: 89,
// //     status: "open" as const,
// //     agent: "Agent A",
// //     time: "14:20",
// //   },
// //   {
// //     id: "MO-3300",
// //     merchant: "FastPay Solutions",
// //     category: "Document Pending",
// //     risk: 55,
// //     status: "progress" as const,
// //     agent: "Agent B",
// //     time: "13:50",
// //   },
// //   {
// //     id: "MO-3298",
// //     merchant: "QuickStore Inc",
// //     category: "High Risk",
// //     risk: 82,
// //     status: "escalated" as const,
// //     agent: "Agent C",
// //     time: "12:35",
// //   },
// //   {
// //     id: "MO-3295",
// //     merchant: "PayEase Ltd",
// //     category: "Sanctions Hit",
// //     risk: 43,
// //     status: "progress" as const,
// //     agent: "Agent D",
// //     time: "11:10",
// //   },
// //   {
// //     id: "MO-3290",
// //     merchant: "ShopNow PLC",
// //     category: "Approved",
// //     risk: 19,
// //     status: "done" as const,
// //     agent: "Agent E",
// //     time: "09:45",
// //   },
// // ]

// // // Alert modal tabs
// // const alertModalTabs = ["Application Documents", "Historical Records", "Profile Information", "Current Status"]

// // // Config tabs
// // const configTabs = ["Checks & Agents", "Validations & Thresholds", "Instructions"]

// // // Alerts over time data for monitoring
// // const alertsOverTimeData = Array.from({ length: 24 }, (_, i) => ({
// //   hour: `${i.toString().padStart(2, '0')}:00`,
// //   value: Math.floor(Math.random() * 30) + 5
// // }))

// // // Add Case Modal Component
// // function AddCaseModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
// //   const [activeTab, setActiveTab] = useState(alertModalTabs[0])
// //   const [dragActive, setDragActive] = useState(false)

// //   if (!isOpen) return null

// //   return (
// //     <div className="fixed inset-0 z-50 flex items-center justify-center">
// //       <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
// //       <div className="relative bg-card rounded-xl shadow-xl w-full max-w-2xl mx-4 max-h-[85vh] overflow-hidden flex flex-col">
// //         <div className="flex items-center justify-between px-6 py-4 border-b border-border">
// //           <h2 className="text-lg font-semibold text-foreground">Add Application</h2>
// //           <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-secondary transition-colors">
// //             <X className="size-5 text-muted-foreground" />
// //           </button>
// //         </div>
// //         <div className="px-6 pt-4 border-b border-border">
// //           <div className="flex gap-6">
// //             {alertModalTabs.map((tab) => (
// //               <button
// //                 key={tab}
// //                 onClick={() => setActiveTab(tab)}
// //                 className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
// //                   activeTab === tab
// //                     ? "border-primary text-primary"
// //                     : "border-transparent text-muted-foreground hover:text-foreground"
// //                 }`}
// //               >
// //                 {tab}
// //               </button>
// //             ))}
// //           </div>
// //         </div>
// //         <div className="flex-1 overflow-y-auto p-6">
// //           {activeTab === "Application Documents" && (
// //             <div
// //               className={`border-2 border-dashed rounded-xl p-10 text-center transition-colors ${
// //                 dragActive ? "border-primary bg-primary/5" : "border-border"
// //               }`}
// //               onDragOver={(e) => { e.preventDefault(); setDragActive(true) }}
// //               onDragLeave={() => setDragActive(false)}
// //               onDrop={(e) => { e.preventDefault(); setDragActive(false) }}
// //             >
// //               <h3 className="text-base font-semibold text-foreground mb-2">
// //                 Upload KYC Documents (PDF, Images)
// //               </h3>
// //               <button className="mt-4 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors inline-flex items-center gap-2">
// //                 <Upload className="size-4" />
// //                 Upload Files
// //               </button>
// //             </div>
// //           )}
// //           {activeTab === "Historical Records" && (
// //             <div className="border-2 border-dashed border-border rounded-xl p-10 text-center">
// //               <h3 className="text-base font-semibold text-foreground mb-2">
// //                 Upload Historical Records (CSV/JSON)
// //               </h3>
// //               <button className="mt-4 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors inline-flex items-center gap-2">
// //                 <Upload className="size-4" />
// //                 Upload Files
// //               </button>
// //             </div>
// //           )}
// //           {activeTab === "Profile Information" && (
// //             <div className="space-y-4">
// //               <div>
// //                 <label className="block text-sm font-medium text-foreground mb-1.5">Business Name</label>
// //                 <input type="text" placeholder="Enter business name" className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
// //               </div>
// //               <div>
// //                 <label className="block text-sm font-medium text-foreground mb-1.5">Registration Number</label>
// //                 <input type="text" placeholder="Enter registration number" className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
// //               </div>
// //               <div>
// //                 <label className="block text-sm font-medium text-foreground mb-1.5">Notes</label>
// //                 <textarea placeholder="Additional notes..." rows={4} className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none" />
// //               </div>
// //             </div>
// //           )}
// //           {activeTab === "Current Status" && (
// //             <div className="border-2 border-dashed border-border rounded-xl p-10 text-center">
// //               <h3 className="text-base font-semibold text-foreground mb-2">
// //                 Upload Current Status Data
// //               </h3>
// //               <button className="mt-4 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors inline-flex items-center gap-2">
// //                 <Upload className="size-4" />
// //                 Upload Files
// //               </button>
// //             </div>
// //           )}
// //         </div>
// //         <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border bg-secondary/30">
// //           <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-foreground border border-border rounded-lg hover:bg-secondary transition-colors">
// //             Cancel
// //           </button>
// //           <button className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
// //             Upload
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }

// // // Agent Card Component
// // function AgentCard({ agent, onToggle }: { agent: typeof agentsConfig[0]; onToggle: (id: string) => void }) {
// //   const [expanded, setExpanded] = useState(false)

// //   return (
// //     <div className="border border-border rounded-xl overflow-hidden bg-card">
// //       <div className="flex items-center gap-4 px-5 py-4">
// //         <button
// //           onClick={() => onToggle(agent.id)}
// //           className={`relative w-11 h-6 rounded-full transition-colors ${
// //             agent.enabled ? "bg-primary" : "bg-muted"
// //           }`}
// //         >
// //           <span className={`absolute top-1 size-4 rounded-full bg-white shadow transition-all ${
// //             agent.enabled ? "left-6" : "left-1"
// //           }`} />
// //         </button>
// //         <div className="flex-1 min-w-0">
// //           <h4 className="text-sm font-semibold text-foreground">{agent.name}</h4>
// //           <p className="text-xs text-muted-foreground mt-0.5">{agent.description}</p>
// //         </div>
// //         <span className="px-3 py-1.5 text-xs font-medium bg-info-bg text-primary rounded-lg whitespace-nowrap">
// //           {agent.checksEnabled} / {agent.totalChecks} checks
// //         </span>
// //         <button
// //           onClick={() => setExpanded(!expanded)}
// //           className="p-1.5 rounded-lg hover:bg-secondary transition-colors"
// //         >
// //           {expanded ? <ChevronUp className="size-4 text-muted-foreground" /> : <ChevronDown className="size-4 text-muted-foreground" />}
// //         </button>
// //       </div>
// //       {expanded && (
// //         <div className="px-5 pb-4 pt-2 border-t border-border bg-secondary/30">
// //           <div className="text-xs text-muted-foreground">
// //             Configure individual checks and thresholds for this agent. Each check can be enabled or disabled independently.
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   )
// // }

// // // Dashboard Segment
// // function DashboardSegment() {
// //   const [caseTab, setCaseTab] = useState("All")

// //   return (
// //     <>
// //       <Banner
// //         icon={UserPlus}
// //         title="Merchant Onboarding Analytics"
// //         subtitle="KYC/KYB verification and compliance monitoring"
// //         gradient="bg-brand"
// //       />

// //       <Content>
// //         {/* Row 1: Metric Card + Alert Breakdown + Trend */}
// //         <div className="grid grid-cols-[220px_1fr_1.3fr] gap-3.5 items-start">
// //           {/* Metric Card */}
// //           <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex flex-col">
// //             <div className="size-10 rounded-xl bg-info-bg flex items-center justify-center mb-3">
// //               <FileText className="size-[22px] text-brand" />
// //             </div>
// //             <div className="text-[11.5px] text-muted-foreground font-medium mb-1">
// //               Applications Received
// //             </div>
// //             <div className="text-[32px] font-semibold font-mono text-brand tracking-tight leading-none">
// //               1,247
// //             </div>
// //             <div className="flex items-center mt-2 text-[11px]">
// //               <span className="bg-danger-bg text-danger px-1.5 py-0.5 rounded font-mono font-medium text-[10.5px]">
// //                 ↑ 4%
// //               </span>
// //               <span className="text-muted-foreground/70 ml-1.5">vs last period</span>
// //             </div>
// //             <div className="mt-3.5">
// //               <Sparkline />
// //             </div>
// //             <div className="mt-3.5 pt-3.5 border-t border-border-secondary grid grid-cols-[1fr_auto_1fr_auto_1fr] gap-0">
// //               <div className="flex flex-col items-center gap-0.5">
// //                 <span className="text-sm font-semibold font-mono text-success">720</span>
// //                 <span className="text-[10.5px] text-muted-foreground/70">Approved</span>
// //               </div>
// //               <div className="w-px bg-border-secondary mx-0.5" />
// //               <div className="flex flex-col items-center gap-0.5">
// //                 <span className="text-sm font-semibold font-mono text-warning">400</span>
// //                 <span className="text-[10.5px] text-muted-foreground/70">Pending</span>
// //               </div>
// //               <div className="w-px bg-border-secondary mx-0.5" />
// //               <div className="flex flex-col items-center gap-0.5">
// //                 <span className="text-sm font-semibold font-mono text-muted-foreground">127</span>
// //                 <span className="text-[10.5px] text-muted-foreground/70">Rejected</span>
// //               </div>
// //             </div>
// //           </div>

// //           {/* Alert Breakdown Table */}
// //           <DashboardCard
// //             title="Application Breakdown"
// //             subtitle="Breakdown by status type"
// //             action={
// //               <Select
// //                 options={[
// //                   { label: "Weekly", value: "Weekly" },
// //                   { label: "Monthly", value: "Monthly" },
// //                 ]}
// //                 value="Weekly"
// //                 onChange={() => {}}
// //                 className="h-7 text-[11.5px]"
// //               />
// //             }
// //             noPadding
// //           >
// //             <DataTable>
// //               <TableHeader>
// //                 <th>Status</th>
// //                 <th>Number</th>
// //                 <th>% of Total</th>
// //                 <th>Trend</th>
// //               </TableHeader>
// //               <TableBody>
// //                 <tr>
// //                   <td>
// //                     <div className="flex items-center gap-1.5">
// //                       <span className="size-2 rounded-sm bg-success" />
// //                       <CellName>Approved</CellName>
// //                     </div>
// //                   </td>
// //                   <td>
// //                     <span className="font-mono text-[12.5px] font-semibold text-foreground">720</span>
// //                   </td>
// //                   <td>
// //                     <div className="flex items-center gap-1.5">
// //                       <div className="flex-1 h-[3px] bg-border rounded overflow-hidden">
// //                         <div className="h-full bg-success rounded" style={{ width: "57.7%" }} />
// //                       </div>
// //                       <span className="font-mono text-[11px] text-muted-foreground/70 w-8">57.7%</span>
// //                     </div>
// //                   </td>
// //                   <td>
// //                     <span className="bg-success-bg text-success px-1.5 py-0.5 rounded font-mono font-medium text-[10px]">
// //                       ↑ 5%
// //                     </span>
// //                   </td>
// //                 </tr>
// //                 <tr>
// //                   <td>
// //                     <div className="flex items-center gap-1.5">
// //                       <span className="size-2 rounded-sm bg-warning" />
// //                       <CellName>Pending Review</CellName>
// //                     </div>
// //                   </td>
// //                   <td>
// //                     <span className="font-mono text-[12.5px] font-semibold text-foreground">400</span>
// //                   </td>
// //                   <td>
// //                     <div className="flex items-center gap-1.5">
// //                       <div className="flex-1 h-[3px] bg-border rounded overflow-hidden">
// //                         <div className="h-full bg-warning rounded" style={{ width: "32.1%" }} />
// //                       </div>
// //                       <span className="font-mono text-[11px] text-muted-foreground/70 w-8">32.1%</span>
// //                     </div>
// //                   </td>
// //                   <td>
// //                     <span className="bg-warning-bg text-warning px-1.5 py-0.5 rounded font-mono font-medium text-[10px]">
// //                       → 0%
// //                     </span>
// //                   </td>
// //                 </tr>
// //                 <tr>
// //                   <td>
// //                     <div className="flex items-center gap-1.5">
// //                       <span className="size-2 rounded-sm bg-danger" />
// //                       <CellName>Rejected</CellName>
// //                     </div>
// //                   </td>
// //                   <td>
// //                     <span className="font-mono text-[12.5px] font-semibold text-foreground">127</span>
// //                   </td>
// //                   <td>
// //                     <div className="flex items-center gap-1.5">
// //                       <div className="flex-1 h-[3px] bg-border rounded overflow-hidden">
// //                         <div className="h-full bg-danger rounded" style={{ width: "10.2%" }} />
// //                       </div>
// //                       <span className="font-mono text-[11px] text-muted-foreground/70 w-8">10.2%</span>
// //                     </div>
// //                   </td>
// //                   <td>
// //                     <span className="bg-success-bg text-success px-1.5 py-0.5 rounded font-mono font-medium text-[10px]">
// //                       ↓ 2%
// //                     </span>
// //                   </td>
// //                 </tr>
// //               </TableBody>
// //             </DataTable>
// //             <div className="flex gap-2.5 px-4 py-2.5 border-t border-border-secondary">
// //               <ChartLegend
// //                 items={[
// //                   { color: "#28A745", label: "Approved" },
// //                   { color: "#F59E0B", label: "Pending" },
// //                   { color: "#DC2626", label: "Rejected" },
// //                 ]}
// //               />
// //             </div>
// //           </DashboardCard>

// //           {/* Trend Analysis */}
// //           <DashboardCard
// //             title="Trend Analysis"
// //             subtitle="Day on Day Application Analysis"
// //             action={
// //               <Select
// //                 options={[
// //                   { label: "Weekly", value: "Weekly" },
// //                   { label: "Monthly", value: "Monthly" },
// //                 ]}
// //                 value="Weekly"
// //                 onChange={() => {}}
// //                 className="h-7 text-[11.5px]"
// //               />
// //             }
// //             noPadding
// //           >
// //             <TrendChart />
// //             <div className="flex items-center justify-between px-4 pb-3 text-[11px] text-muted-foreground/70 font-mono">
// //               <ChartLegend
// //                 items={[
// //                   { color: "#0038C1", label: "Applications" },
// //                   { color: "#28A745", label: "Approved" },
// //                   { color: "#DC2626", label: "Rejected" },
// //                 ]}
// //               />
// //               <span>Mon — Sun</span>
// //             </div>
// //           </DashboardCard>
// //         </div>

// //         {/* Row 2: 3 Bar Charts */}
// //         <div className="grid grid-cols-3 gap-3.5">
// //           <DashboardCard
// //             title="Top 5 Agents"
// //             subtitle="Applications processed by agent"
// //             action={
// //               <Select
// //                 options={[
// //                   { label: "Weekly", value: "Weekly" },
// //                   { label: "Monthly", value: "Monthly" },
// //                 ]}
// //                 value="Weekly"
// //                 onChange={() => {}}
// //                 className="h-7 text-[11.5px]"
// //               />
// //             }
// //           >
// //             <div className="flex flex-col gap-2.5">
// //               <HorizontalBar label="Agent A" value={100} color="#0038C1" displayValue="45" />
// //               <HorizontalBar label="Agent B" value={84} color="#2253d4" displayValue="38" />
// //               <HorizontalBar label="Agent C" value={71} color="#3b6ee8" displayValue="32" />
// //               <HorizontalBar label="Agent D" value={62} color="#5b9bff" displayValue="28" />
// //               <HorizontalBar label="Agent E" value={49} color="#7aadff" displayValue="22" />
// //             </div>
// //             <div className="mt-3 pt-3 border-t border-border-secondary text-[11px] text-muted-foreground/70">
// //               5 active agents - Applications processed
// //             </div>
// //           </DashboardCard>

// //           <DashboardCard
// //             title="Applications by Industry"
// //             subtitle="Industry distribution"
// //             action={
// //               <Select
// //                 options={[
// //                   { label: "Weekly", value: "Weekly" },
// //                   { label: "Monthly", value: "Monthly" },
// //                 ]}
// //                 value="Weekly"
// //                 onChange={() => {}}
// //                 className="h-7 text-[11.5px]"
// //               />
// //             }
// //           >
// //             <div className="flex flex-col gap-2.5">
// //               <HorizontalBar label="E-commerce" value={92} color="#FFA500" displayValue="148" />
// //               <HorizontalBar label="Financial Services" value={68} color="#FFB733" displayValue="109" />
// //               <HorizontalBar label="Retail" value={51} color="#FFC966" displayValue="82" />
// //               <HorizontalBar label="Technology" value={35} color="#FFD999" displayValue="56" />
// //               <HorizontalBar label="Healthcare" value={22} color="#ffe8bb" displayValue="35" />
// //             </div>
// //             <div className="mt-3 pt-3 border-t border-border-secondary text-[11px] text-muted-foreground/70">
// //               Top 5 industries by volume
// //             </div>
// //           </DashboardCard>

// //           <DashboardCard
// //             title="Risk Distribution"
// //             subtitle="By risk category"
// //             action={
// //               <Select
// //                 options={[
// //                   { label: "Weekly", value: "Weekly" },
// //                   { label: "Monthly", value: "Monthly" },
// //                 ]}
// //                 value="Weekly"
// //                 onChange={() => {}}
// //                 className="h-7 text-[11.5px]"
// //               />
// //             }
// //           >
// //             <div className="flex flex-col gap-2.5">
// //               <HorizontalBar label="Low Risk" value={65} color="#28A745" displayValue="324" />
// //               <HorizontalBar label="Medium Risk" value={45} color="#F59E0B" displayValue="225" />
// //               <HorizontalBar label="High Risk" value={18} color="#DC2626" displayValue="89" />
// //               <HorizontalBar label="Critical" value={8} color="#9f1239" displayValue="38" />
// //               <HorizontalBar label="Pending" value={14} color="#6b7280" displayValue="71" />
// //             </div>
// //             <div className="mt-3 pt-3 border-t border-border-secondary text-[11px] text-muted-foreground/70">
// //               747 total applications processed
// //             </div>
// //           </DashboardCard>
// //         </div>

// //         {/* Row 3: Pie + Case Queue */}
// //         <div className="grid grid-cols-[340px_1fr] gap-3.5 items-start">
// //           {/* HITL Approval Pie */}
// //           <DashboardCard
// //             title="Approval Rate by HITL"
// //             subtitle="Approved vs Not Approved"
// //             action={
// //               <Select
// //                 options={[
// //                   { label: "Weekly", value: "Weekly" },
// //                   { label: "Monthly", value: "Monthly" },
// //                 ]}
// //                 value="Weekly"
// //                 onChange={() => {}}
// //                 className="h-7 text-[11.5px]"
// //               />
// //             }
// //           >
// //             <div className="flex items-center gap-7">
// //               <DonutChart
// //                 value={78}
// //                 color="#28A745"
// //                 size={100}
// //                 label="78%"
// //                 sublabel="approved"
// //               />
// //               <div className="flex flex-col gap-3.5 flex-1">
// //                 <div className="flex flex-col gap-1">
// //                   <div className="flex justify-between items-center">
// //                     <div className="flex items-center gap-1.5">
// //                       <div className="size-2.5 rounded-full bg-success" />
// //                       <span className="text-xs text-muted-foreground">Approved</span>
// //                     </div>
// //                     <span className="text-sm font-semibold font-mono text-success">78%</span>
// //                   </div>
// //                   <div className="h-1 bg-border rounded overflow-hidden">
// //                     <div className="h-full bg-success rounded" style={{ width: "78%" }} />
// //                   </div>
// //                   <span className="text-[11px] text-muted-foreground/70">892 applications approved</span>
// //                 </div>
// //                 <div className="flex flex-col gap-1">
// //                   <div className="flex justify-between items-center">
// //                     <div className="flex items-center gap-1.5">
// //                       <div className="size-2.5 rounded-full bg-danger" />
// //                       <span className="text-xs text-muted-foreground">Not Approved</span>
// //                     </div>
// //                     <span className="text-sm font-semibold font-mono text-danger">22%</span>
// //                   </div>
// //                   <div className="h-1 bg-border rounded overflow-hidden">
// //                     <div className="h-full bg-danger rounded" style={{ width: "22%" }} />
// //                   </div>
// //                   <span className="text-[11px] text-muted-foreground/70">252 applications rejected</span>
// //                 </div>
// //               </div>
// //             </div>
// //           </DashboardCard>

// //           {/* Case Queue */}
// //           <DashboardCard
// //             title="Onboarding Case Queue"
// //             subtitle="Live - sorted by risk"
// //             action={
// //               <div className="flex gap-1.5">
// //                 <RowButton>Filter</RowButton>
// //                 <RowButton>Export</RowButton>
// //               </div>
// //             }
// //             noPadding
// //           >
// //             <Tabs
// //               tabs={[
// //                 { label: "All", count: 1247 },
// //                 { label: "Approved", count: 720 },
// //                 { label: "Pending", count: 400 },
// //                 { label: "Rejected", count: 127 },
// //               ]}
// //               value={caseTab}
// //               onChange={setCaseTab}
// //             />
// //             <DataTable>
// //               <TableHeader>
// //                 <th>Case ID</th>
// //                 <th>Merchant</th>
// //                 <th>Category</th>
// //                 <th>Risk</th>
// //                 <th>Status</th>
// //                 <th>Agent</th>
// //                 <th>Time</th>
// //                 <th></th>
// //               </TableHeader>
// //               <TableBody>
// //                 {caseQueueData.map((row) => (
// //                   <tr key={row.id}>
// //                     <td>
// //                       <CellId>{row.id}</CellId>
// //                     </td>
// //                     <td>
// //                       <CellName>{row.merchant}</CellName>
// //                     </td>
// //                     <td>
// //                       <CellType>{row.category}</CellType>
// //                     </td>
// //                     <td>
// //                       <RiskBadge
// //                         level={row.risk >= 80 ? "high" : row.risk >= 50 ? "medium" : "low"}
// //                         score={row.risk}
// //                       />
// //                     </td>
// //                     <td>
// //                       <StatusBadge status={row.status} />
// //                     </td>
// //                     <td>
// //                       <CellType>{row.agent}</CellType>
// //                     </td>
// //                     <td>
// //                       <CellTime>{row.time}</CellTime>
// //                     </td>
// //                     <td>
// //                       <RowButton>Review</RowButton>
// //                     </td>
// //                   </tr>
// //                 ))}
// //               </TableBody>
// //             </DataTable>
// //           </DashboardCard>
// //         </div>
// //       </Content>
// //     </>
// //   )
// // }

// // // Cases Segment
// // function CasesSegment({ onAddCase }: { onAddCase: () => void }) {
// //   const [selectedRows, setSelectedRows] = useState<number[]>([])

// //   const toggleAll = () => {
// //     if (selectedRows.length === casesTableData.length) {
// //       setSelectedRows([])
// //     } else {
// //       setSelectedRows(casesTableData.map(r => r.no))
// //     }
// //   }

// //   const toggleRow = (no: number) => {
// //     if (selectedRows.includes(no)) {
// //       setSelectedRows(selectedRows.filter(r => r !== no))
// //     } else {
// //       setSelectedRows([...selectedRows, no])
// //     }
// //   }

// //   return (
// //     <Content>
// //       <div className="flex items-center justify-end">
// //         <button
// //           onClick={onAddCase}
// //           className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors"
// //         >
// //           <Plus className="size-4" />
// //           Add Application
// //         </button>
// //       </div>

// //       <div className="bg-card border border-border rounded-xl overflow-hidden">
// //         <table className="w-full">
// //           <thead>
// //             <tr className="bg-secondary/50">
// //               <th className="w-12 px-4 py-3 text-left">
// //                 <input
// //                   type="checkbox"
// //                   checked={selectedRows.length === casesTableData.length}
// //                   onChange={toggleAll}
// //                   className="size-4 rounded border-border accent-primary"
// //                 />
// //               </th>
// //               <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
// //                 <button className="inline-flex items-center gap-1">
// //                   No. <ChevronDown className="size-3" />
// //                 </button>
// //               </th>
// //               <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Application ID</th>
// //               <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Merchant ID</th>
// //               <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Merchant Name</th>
// //               <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">Status</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {casesTableData.length === 0 ? (
// //               <tr>
// //                 <td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">
// //                   No data available
// //                 </td>
// //               </tr>
// //             ) : (
// //               casesTableData.map((row) => (
// //                 <tr key={row.no} className="border-t border-border hover:bg-secondary/30 transition-colors">
// //                   <td className="w-12 px-4 py-3">
// //                     <input
// //                       type="checkbox"
// //                       checked={selectedRows.includes(row.no)}
// //                       onChange={() => toggleRow(row.no)}
// //                       className="size-4 rounded border-border accent-primary"
// //                     />
// //                   </td>
// //                   <td className="px-4 py-3 text-sm text-foreground">{row.no}</td>
// //                   <td className="px-4 py-3"><CellId>{row.alertId}</CellId></td>
// //                   <td className="px-4 py-3 text-sm text-foreground">{row.customerId}</td>
// //                   <td className="px-4 py-3"><CellName>{row.customerName}</CellName></td>
// //                   <td className="px-4 py-3">
// //                     <StatusBadge status={row.status} />
// //                   </td>
// //                 </tr>
// //               ))
// //             )}
// //           </tbody>
// //         </table>
// //       </div>
// //     </Content>
// //   )
// // }

// // // Monitoring Segment
// // function MonitoringSegment({ period, setPeriod }: { period: string; setPeriod: (p: string) => void }) {
// //   const { title, subtitle } = getMonitoringTitle("onboarding")
// //   return (
// //     <Monitoring
// //       title={title}
// //       subtitle={subtitle}
// //       period={period}
// //       setPeriod={setPeriod}
// //       kpis={getMonitoringKPIs("onboarding")}
// //       alertsData={alertsOverTimeData.map(d => ({ hour: d.hour, value: d.value }))}
// //       showDistribution={true}
// //       distributionData={[
// //         { label: "Approved", value: 42, color: "var(--success)" },
// //         { label: "Pending Review", value: 18, color: "var(--warning)" },
// //         { label: "Rejected", value: 8, color: "var(--danger)" },
// //       ]}
// //       showThresholds={true}
// //       thresholds={[
// //         { name: "Daily Application Limit", current: 68, threshold: 100, status: "ok" },
// //         { name: "KYC Queue", current: 18, threshold: 50, status: "ok" },
// //         { name: "Processing Time SLA", current: 1.5, threshold: 2, status: "ok" },
// //       ]}
// //     />
// //   )
// // }

// // // Configuration Segment
// // function ConfigurationSegment() {
// //   return (
// //     <Content>
// //       <Configuration
// //         title="Configuration"
// //         subtitle="Manage onboarding verification settings and thresholds"
// //         agents={getDefaultAgents("onboarding")}
// //         validationRules={getDefaultValidationRules("onboarding")}
// //         toggleSettings={getDefaultToggleSettings("onboarding")}
// //         onSave={(data) => console.log("Saved:", data)}
// //       />
// //     </Content>
// //   )
// // }

// // export default function MerchantOnboardingPage() {
// //   const [activeTab, setActiveTab] = useState(mainTabs[0])
// //   const [period, setPeriod] = useState("Last 7 Days")
// //   const [showAddCaseModal, setShowAddCaseModal] = useState(false)

// //   return (
// //     <DashboardLayout>
// //       <Topbar 
// //         title="Merchant Onboarding" 
// //         subtitle="KYC verification and risk assessment"
// //       >
// //         <TabBar tabs={mainTabs} active={activeTab} onChange={setActiveTab} />
// //         <Select
// //           options={[
// //             { label: "Today", value: "Today" },
// //             { label: "Last 7 Days", value: "Last 7 Days" },
// //             { label: "Last 30 Days", value: "Last 30 Days" },
// //             { label: "This Quarter", value: "This Quarter" },
// //           ]}
// //           value={period}
// //           onChange={setPeriod}
// //         />
// //         <button className="p-2 rounded-lg hover:bg-secondary transition-colors relative">
// //           <Settings className="size-4 text-muted-foreground" />
// //           <span className="absolute -top-0.5 -right-0.5 size-4 bg-danger text-[10px] text-white rounded-full flex items-center justify-center font-medium">2</span>
// //         </button>
// //         {activeTab === "Cases" && (
// //           <button
// //             onClick={() => setShowAddCaseModal(true)}
// //             className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors"
// //           >
// //             <Plus className="size-4" />
// //             New Application
// //           </button>
// //         )}
// //       </Topbar>

// //       {activeTab === "Dashboard" && <DashboardSegment />}
// //       {activeTab === "Cases" && <CasesSegment onAddCase={() => setShowAddCaseModal(true)} />}
// //       {activeTab === "Monitoring" && <MonitoringSegment period={period} setPeriod={setPeriod} />}
// //       {activeTab === "Configuration" && <ConfigurationSegment />}

// //       <AddCaseModal 
// //         isOpen={showAddCaseModal} 
// //         onClose={() => setShowAddCaseModal(false)} 
// //       />
// //     </DashboardLayout>
// //   )
// // }
// "use client"

// import { useState } from "react"
// import { DashboardLayout, Content } from "@/components/dashboard/layout"
// import { Topbar } from "@/components/dashboard/topbar"
// import { Select, Tabs, TabBar } from "@/components/dashboard/filters"
// import { DashboardCard } from "@/components/dashboard/card"
// import { HorizontalBar, TrendChart, ChartLegend, DonutChart, Sparkline } from "@/components/dashboard/charts"
// import {
//   DataTable, TableHeader, TableBody,
//   CellId, CellName, CellType, CellTime, RiskBadge, StatusBadge, RowButton,
// } from "@/components/dashboard/data-table"
// import { Banner } from "@/components/dashboard/banner"
// import { Configuration, getDefaultAgents, getDefaultValidationRules, getDefaultToggleSettings } from "@/components/dashboard/configuration"
// import { Monitoring, getMonitoringKPIs, getMonitoringTitle } from "@/components/dashboard/monitoring"
// import { cn } from "@/lib/utils"
// import {
//   FileText, UserPlus, X, Upload, Plus, Settings,
//   ChevronLeft, RefreshCw, Download,
//   ExternalLink, CheckCircle, XCircle, ChevronRight, AlertTriangle,
//   Minus,
// } from "lucide-react"

// type Verdict = "Suspicious" | "Normal" | "Inconclusive" | "Legitimate"
// type CaseStatus = "open" | "progress" | "escalated" | "done"

// interface OnboardingCase {
//   id: string; merchantId: string; merchantName: string; merchantType: string
//   state: string; website: string; mcc: string; risk: number; status: CaseStatus
//   assigned: string; time: string; verdict: Verdict; riskScore: string
//   alertId: string; registeredName: string; businessName: string; orgType: string
//   merchantAppLink: string; address: string; username: string; password: string
//   merchantOverview: string; pagesScraped: number
//   caseIndicators: { ok: boolean; text: string }[]
//   conclusion: string
//   agentResults: { no: number; name: string; status: Verdict; outcomes: { ok: boolean; text: string }[] }[]
//   agentDetails: { name: string; checkCount: number; checks: { name: string; description: string }[] }[]
//   loginRequired: boolean; loginSkippable: boolean; loginDescription: string
//   extractedBusinessName: string; extractedLegalName: string; extractedAddress: string
//   extractedContact: string; extractedEmail: string; policyLinks: string[]
//   products: { name: string; price: string; url: string }[]
// }

// const ONBOARDING_CASES: OnboardingCase[] = [
//   {
//     id: "MO-3301", merchantId: "101", merchantName: "The Messy Corner",
//     merchantType: "Ecommerce/Retail", state: "Maharashtra",
//     website: "https://www.themessycorner.in/", mcc: "5947",
//     risk: 72, status: "open", assigned: "A. Kapoor", time: "14:20",
//     verdict: "Suspicious", riskScore: "4/5",
//     alertId: "alert_e620570eba",
//     registeredName: "The Messy Corner", businessName: "The Messy Corner",
//     orgType: "Proprietorship", merchantAppLink: "N/A",
//     address: "Andheri East, Mumbai 400069", username: "N/A", password: "N/A",
//     merchantOverview: "The Messy Corner is a Maharashtra-based proprietorship ecommerce brand selling accessories and personalized goods. The website is operational, aligned with the business model and MCC, and displays signs of an established, organic online presence. The primary concerns arise from policy-level compliance gaps rather than fraud signals.",
//     pagesScraped: 57,
//     caseIndicators: [
//       { ok: true, text: "Website fully functional, matches business and MCC, original branding; genuine social media with high organic engagement; not high-risk category." },
//       { ok: false, text: "Refund policy lacks clear overall refund timeline; shipping policy unclear on domestic delivery timeframes." },
//     ],
//     conclusion: "This case aligns more closely with H0: a legitimate SMB merchant with operational maturity but regulatory-light documentation. The website, brand behavior, SKUs, and social footprint all fit a normal ecommerce operation. The only meaningful risks stem from incomplete refund and domestic shipping timelines, which create compliance friction but do not indicate fraud. With the merchant otherwise showing strong legitimacy markers, onboarding with requirements to fix policy gaps is appropriate.",
//     agentResults: [
//       { no: 1, name: "Merchant Website Analysis Agent", status: "Normal", outcomes: [{ ok: true, text: "Website is fully functional and operational." }, { ok: true, text: "Business model aligns with declared MCC 5947." }, { ok: true, text: "Original branding with organic social media engagement." }] },
//       { no: 2, name: "Policy Compliance Agent", status: "Suspicious", outcomes: [{ ok: false, text: "Refund policy lacks a clear overall refund processing timeline." }, { ok: false, text: "Shipping policy does not specify domestic delivery timeframes." }, { ok: true, text: "Privacy Policy and Terms & Conditions are present and compliant." }] },
//       { no: 3, name: "Merchant SKU Analysis Agent", status: "Normal", outcomes: [{ ok: true, text: "No banned or high-risk product categories detected." }, { ok: true, text: "50 products listed; all consistent with gifts and personalized goods." }] },
//       { no: 4, name: "Website Security Analysis Agent", status: "Normal", outcomes: [{ ok: true, text: "HTTPS with valid SSL certificate confirmed." }, { ok: true, text: "Domain has active history; no VirusTotal flags." }] },
//     ],
//     agentDetails: [
//       { name: "Merchant Website Analysis Agent", checkCount: 5, checks: [{ name: "Brand Alignment Check", description: "Validates that the website branding matches the declared business name and MCC." }, { name: "Social Media Presence Check", description: "Evaluates organic vs. inorganic social media engagement." }, { name: "Product Catalog Check", description: "Verifies that listed products align with the merchant category code." }, { name: "Contact Information Check", description: "Verifies contact details are present and accessible." }, { name: "Website Functionality Check", description: "Checks that the website is fully functional and accessible." }] },
//       { name: "Policy Compliance Agent", checkCount: 4, checks: [{ name: "Refund Policy Check", description: "Reviews refund policy for completeness, including timelines and process clarity." }, { name: "Shipping Policy Check", description: "Validates that shipping terms and domestic delivery timeframes are specified." }, { name: "Privacy Policy Check", description: "Checks that the privacy policy is present and compliant." }, { name: "Terms & Conditions Check", description: "Reviews T&C for completeness and compliance requirements." }] },
//       { name: "Merchant SKU Analysis Agent", checkCount: 2, checks: [{ name: "Prohibited Items Check", description: "Reviews product listings to identify banned or high-risk categories." }, { name: "Category Alignment Check", description: "Validates that all products align with the declared MCC." }] },
//       { name: "Website Security Analysis Agent", checkCount: 3, checks: [{ name: "SSL Certificate Validation", description: "Checks for a valid HTTPS/SSL certificate on the merchant website." }, { name: "Domain Age and History Check", description: "Evaluates domain age and operational history using WHOIS data." }, { name: "VirusTotal Security Scan", description: "Scans domain against VirusTotal for malicious activity." }] },
//     ],
//     loginRequired: false, loginSkippable: true,
//     loginDescription: "The homepage and product listings are accessible without requiring a login. There is a login/account icon, but users can browse, view products, and add items to the cart without logging in. Login is likely only required at checkout or for order tracking, making it skippable for general browsing and shopping.",
//     extractedBusinessName: "The Messy Corner", extractedLegalName: "POD RETAIL PVT LTD",
//     extractedAddress: "B-50, Giriraj Industrial Estate, Andheri (E), Mumbai - 400093 Maharashtra",
//     extractedContact: "+91-8879680635", extractedEmail: "support@themessycorner.com",
//     policyLinks: ["About Us", "Privacy Policy", "Terms & Conditions", "Refund Policy", "Shipping Policy", "Contact Us"],
//     products: [
//       { name: "Personalized Kids Backpack – For School & Travel (Blue)", price: "INR 1,199", url: "https://www.themessycorner.in/products/personalized-kids-backpack-custom-name-school-backpack-blue" },
//       { name: "Personalized Kids Backpack – For School & Travel (Coral Pink)", price: "INR 1,199", url: "https://www.themessycorner.in/products/personalized-kids-backpack-for-school-travel-coral-pink" },
//       { name: "Personalized Kids Backpack – For School & Travel (Lime Green)", price: "INR 1,199", url: "https://www.themessycorner.in/products/personalized-kids-backpack-for-school-travel-lime-green" },
//       { name: "Acrylic Keychain- For Brother | Rakhi Special", price: "INR 199", url: "https://www.themessycorner.in/products/acrylic-keychain-for-brother" },
//       { name: "Acrylic Keychain- For Sister | Rakhi Special", price: "INR 175", url: "https://www.themessycorner.in/products/acrylic-keychain-for-sister" },
//       { name: "Acrylic Keychain - Stay Cool", price: "INR 175", url: "https://www.themessycorner.in/products/acrylic-keychain-stay-cool" },
//       { name: "Acrylic Keychain - Self Love", price: "INR 175", url: "https://www.themessycorner.in/products/acrylic-keychain-self-love" },
//       { name: "Acrylic Keychain- For Dad", price: "INR 149", url: "https://www.themessycorner.in/products/acrylic-keychain-for-dad" },
//       { name: "Acrylic - Custom Pet Name Tag", price: "INR 350", url: "https://www.themessycorner.in/products/acrylic-custom-pet-name-tag" },
//       { name: "Personalised Annual Planner- This is your Sign (Undated)", price: "INR 999", url: "https://www.themessycorner.in/products/personalised-planner-this-is-your-sign-undated" },
//     ],
//   },
//   {
//     id: "MO-3300", merchantId: "102", merchantName: "FastPay Solutions",
//     merchantType: "Financial Services", state: "Karnataka",
//     website: "https://fastpay.in/", mcc: "6012",
//     risk: 55, status: "progress", assigned: "S. Gupta", time: "13:50",
//     verdict: "Inconclusive", riskScore: "3/5",
//     alertId: "alert_f731681fcb",
//     registeredName: "FastPay Solutions Pvt Ltd", businessName: "FastPay Solutions",
//     orgType: "Private Limited", merchantAppLink: "https://play.google.com/store/fastpay",
//     address: "Koramangala, Bangalore 560034", username: "N/A", password: "N/A",
//     merchantOverview: "FastPay Solutions operates in the financial services sector under MCC 6012. The website is functional but KYC documentation is pending verification. Multiple beneficial owners require screening.",
//     pagesScraped: 32,
//     caseIndicators: [{ ok: true, text: "Website is functional and aligned with declared business model." }, { ok: false, text: "KYC documents for two beneficial owners are pending." }, { ok: false, text: "PEP screening in progress for one director." }],
//     conclusion: "Case requires additional KYC documentation before a final determination can be made. The business appears legitimate but compliance gaps need resolution.",
//     agentResults: [{ no: 1, name: "KYC Document Verification Agent", status: "Inconclusive", outcomes: [{ ok: false, text: "Two beneficial owner documents pending submission." }, { ok: true, text: "Company registration and GST documents verified." }] }],
//     agentDetails: [{ name: "KYC Document Verification Agent", checkCount: 4, checks: [{ name: "Director Identity Check", description: "Verifies identity documents for all listed directors." }, { name: "Beneficial Owner Check", description: "Validates beneficial ownership documentation." }, { name: "Business Registration Check", description: "Confirms valid company registration certificate." }, { name: "GST Verification Check", description: "Validates GST registration status and number." }] }],
//     loginRequired: true, loginSkippable: false,
//     loginDescription: "The website requires login to access most features. A demo account was used for analysis.",
//     extractedBusinessName: "FastPay Solutions", extractedLegalName: "FastPay Solutions Pvt Ltd",
//     extractedAddress: "No. 12, 5th Floor, Koramangala, Bangalore 560034",
//     extractedContact: "+91-8012345678", extractedEmail: "compliance@fastpay.in",
//     policyLinks: ["Privacy Policy", "Terms & Conditions", "Refund Policy", "Contact Us"],
//     products: [],
//   },
//   {
//     id: "MO-3298", merchantId: "103", merchantName: "QuickStore Inc",
//     merchantType: "Ecommerce/Retail", state: "Delhi",
//     website: "https://quickstore.co.in/", mcc: "5999",
//     risk: 82, status: "escalated", assigned: "R. Sharma", time: "12:35",
//     verdict: "Suspicious", riskScore: "5/5",
//     alertId: "alert_g842792gdc",
//     registeredName: "QuickStore Inc", businessName: "QuickStore",
//     orgType: "Proprietorship", merchantAppLink: "N/A",
//     address: "Connaught Place, New Delhi 110001", username: "N/A", password: "N/A",
//     merchantOverview: "QuickStore Inc shows multiple high-risk indicators including a very recently registered domain, no verifiable physical address, and product listings inconsistent with the declared MCC.",
//     pagesScraped: 18,
//     caseIndicators: [{ ok: false, text: "Domain registered less than 30 days ago; high fraud risk indicator." }, { ok: false, text: "Products listed do not align with declared MCC 5999." }, { ok: false, text: "No physical address verifiable; contact page shows only email." }],
//     conclusion: "Multiple high-risk signals indicate this merchant may be attempting to misrepresent their business. Recommend rejection pending further investigation.",
//     agentResults: [{ no: 1, name: "Merchant Website Analysis Agent", status: "Suspicious", outcomes: [{ ok: false, text: "Domain age under 30 days — extremely high risk." }, { ok: false, text: "Product catalog inconsistent with declared MCC." }, { ok: true, text: "Website is technically functional." }] }],
//     agentDetails: [{ name: "Merchant Website Analysis Agent", checkCount: 3, checks: [{ name: "Domain Age Check", description: "Validates the age and history of the merchant domain." }, { name: "Product Alignment Check", description: "Verifies that products align with the declared MCC." }, { name: "Address Verification Check", description: "Confirms the physical address listed on the website." }] }],
//     loginRequired: false, loginSkippable: true,
//     loginDescription: "The website is fully accessible without login.",
//     extractedBusinessName: "QuickStore", extractedLegalName: "QuickStore Inc",
//     extractedAddress: "Unverified", extractedContact: "info@quickstore.co.in", extractedEmail: "info@quickstore.co.in",
//     policyLinks: ["Privacy Policy", "Terms & Conditions"],
//     products: [],
//   },
//   {
//     id: "MO-3295", merchantId: "104", merchantName: "PayEase Ltd",
//     merchantType: "Financial Services", state: "Maharashtra",
//     website: "https://payease.in/", mcc: "6099",
//     risk: 43, status: "progress", assigned: "M. Patel", time: "11:10",
//     verdict: "Normal", riskScore: "2/5",
//     alertId: "alert_h953803hed",
//     registeredName: "PayEase Ltd", businessName: "PayEase",
//     orgType: "Private Limited", merchantAppLink: "N/A",
//     address: "BKC, Mumbai 400051", username: "N/A", password: "N/A",
//     merchantOverview: "PayEase Ltd is a well-established financial services company. Documentation is complete and all compliance checks have passed.",
//     pagesScraped: 44,
//     caseIndicators: [{ ok: true, text: "All KYC documents verified and authentic." }, { ok: true, text: "No PEP or sanctions matches found for any director or beneficial owner." }],
//     conclusion: "PayEase Ltd meets all onboarding criteria. Recommend approval.",
//     agentResults: [{ no: 1, name: "KYC Document Verification Agent", status: "Normal", outcomes: [{ ok: true, text: "All director and beneficial owner documents verified." }, { ok: true, text: "Company registration and compliance documents are valid." }] }],
//     agentDetails: [{ name: "KYC Document Verification Agent", checkCount: 4, checks: [{ name: "Director Identity Check", description: "Verifies identity documents for all listed directors." }, { name: "Beneficial Owner Check", description: "Validates beneficial ownership documentation." }, { name: "Business Registration Check", description: "Confirms valid company registration certificate." }, { name: "PEP & Sanctions Check", description: "Screens all individuals against PEP and sanctions databases." }] }],
//     loginRequired: false, loginSkippable: true,
//     loginDescription: "Website accessible for review without login.",
//     extractedBusinessName: "PayEase", extractedLegalName: "PayEase Ltd",
//     extractedAddress: "G-Block, BKC, Mumbai 400051", extractedContact: "+91-9876543210", extractedEmail: "onboarding@payease.in",
//     policyLinks: ["About Us", "Privacy Policy", "Terms & Conditions", "Contact Us"],
//     products: [],
//   },
//   {
//     id: "MO-3290", merchantId: "105", merchantName: "ShopNow PLC",
//     merchantType: "Ecommerce/Retail", state: "Tamil Nadu",
//     website: "https://shopnow.in/", mcc: "5691",
//     risk: 19, status: "done", assigned: "A. Sharma", time: "09:45",
//     verdict: "Legitimate", riskScore: "1/5",
//     alertId: "alert_i064914ife",
//     registeredName: "ShopNow PLC", businessName: "ShopNow",
//     orgType: "Public Limited", merchantAppLink: "https://apps.apple.com/shopnow",
//     address: "Anna Nagar, Chennai 600040", username: "N/A", password: "N/A",
//     merchantOverview: "ShopNow PLC is a large, established ecommerce platform with strong brand presence. All compliance checks passed with no issues identified.",
//     pagesScraped: 61,
//     caseIndicators: [{ ok: true, text: "All policies present and compliant." }, { ok: true, text: "Strong organic brand presence across all social platforms." }, { ok: true, text: "Domain age over 8 years; no security issues detected." }],
//     conclusion: "ShopNow PLC is a legitimate, well-established merchant. Approved for onboarding.",
//     agentResults: [{ no: 1, name: "Merchant Website Analysis Agent", status: "Normal", outcomes: [{ ok: true, text: "Website fully operational with complete product catalog." }, { ok: true, text: "All compliance policies present and detailed." }] }],
//     agentDetails: [{ name: "Merchant Website Analysis Agent", checkCount: 5, checks: [{ name: "Brand Alignment Check", description: "Validates website branding against declared business name." }, { name: "Policy Completeness Check", description: "Reviews all required policies for completeness." }, { name: "Domain Age Check", description: "Validates domain age and history." }, { name: "Product Catalog Check", description: "Verifies product listings align with MCC." }, { name: "Security Check", description: "Validates SSL and domain security posture." }] }],
//     loginRequired: false, loginSkippable: true,
//     loginDescription: "Website fully accessible without login for product browsing.",
//     extractedBusinessName: "ShopNow", extractedLegalName: "ShopNow PLC",
//     extractedAddress: "No. 45, Anna Nagar West, Chennai 600040", extractedContact: "+91-4412345678", extractedEmail: "support@shopnow.in",
//     policyLinks: ["About Us", "Privacy Policy", "Terms & Conditions", "Refund Policy", "Shipping Policy", "Contact Us"],
//     products: [],
//   },
// ]

// const mainTabs = ["Dashboard", "Cases", "Monitoring", "Configuration"]
// const alertModalTabs = ["Application Documents", "Historical Records", "Profile Information", "Current Status"]

// function AddCaseModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
//   const [activeTab, setActiveTab] = useState(alertModalTabs[0])
//   const [dragActive, setDragActive] = useState(false)
//   if (!isOpen) return null
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center">
//       <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
//       <div className="relative bg-card rounded-xl shadow-xl w-full max-w-2xl mx-4 max-h-[85vh] overflow-hidden flex flex-col">
//         <div className="flex items-center justify-between px-6 py-4 border-b border-border">
//           <h2 className="text-lg font-semibold text-foreground">Add Application</h2>
//           <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-secondary transition-colors"><X className="size-5 text-muted-foreground" /></button>
//         </div>
//         <div className="px-6 pt-4 border-b border-border">
//           <div className="flex gap-6">
//             {alertModalTabs.map(tab => (
//               <button key={tab} onClick={() => setActiveTab(tab)} className={`pb-3 text-sm font-medium border-b-2 transition-colors ${activeTab === tab ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>{tab}</button>
//             ))}
//           </div>
//         </div>
//         <div className="flex-1 overflow-y-auto p-6">
//           {(activeTab === "Application Documents" || activeTab === "Historical Records" || activeTab === "Current Status") && (
//             <div className={`border-2 border-dashed rounded-xl p-10 text-center transition-colors ${dragActive ? "border-primary bg-primary/5" : "border-border"}`}
//               onDragOver={e => { e.preventDefault(); setDragActive(true) }}
//               onDragLeave={() => setDragActive(false)}
//               onDrop={e => { e.preventDefault(); setDragActive(false) }}>
//               <h3 className="text-base font-semibold text-foreground mb-2">Upload {activeTab}</h3>
//               <button className="mt-4 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors inline-flex items-center gap-2"><Upload className="size-4" />Upload Files</button>
//             </div>
//           )}
//           {activeTab === "Profile Information" && (
//             <div className="space-y-4">
//               <div><label className="block text-sm font-medium text-foreground mb-1.5">Business Name</label><input type="text" placeholder="Enter business name" className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:border-primary" /></div>
//               <div><label className="block text-sm font-medium text-foreground mb-1.5">Registration Number</label><input type="text" placeholder="Enter registration number" className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:border-primary" /></div>
//             </div>
//           )}
//         </div>
//         <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border bg-secondary/30">
//           <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-foreground border border-border rounded-lg hover:bg-secondary transition-colors">Cancel</button>
//           <button className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">Upload</button>
//         </div>
//       </div>
//     </div>
//   )
// }

// function VerdictBadge({ verdict, size = "md" }: { verdict: Verdict; size?: "sm" | "md" }) {
//   const cfg: Record<Verdict, { bg: string; text: string; border: string; icon: React.ReactNode }> = {
//     Suspicious:   { bg: "bg-[#fff7ed]", text: "text-[#ea580c]", border: "border-[#fed7aa]", icon: <AlertTriangle className="size-3 flex-shrink-0" /> },
//     Normal:       { bg: "bg-[#f0fdf4]", text: "text-[#059669]", border: "border-[#bbf7d0]", icon: <CheckCircle className="size-3 flex-shrink-0" /> },
//     Legitimate:   { bg: "bg-[#f0fdf4]", text: "text-[#059669]", border: "border-[#bbf7d0]", icon: <CheckCircle className="size-3 flex-shrink-0" /> },
//     Inconclusive: { bg: "bg-[#f8fafc]", text: "text-[#64748b]", border: "border-[#e2e8f0]", icon: <Minus className="size-3 flex-shrink-0" /> },
//   }
//   const c = cfg[verdict]
//   return (
//     <span className={cn("inline-flex items-center gap-1 border font-semibold rounded-full", size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]", c.bg, c.text, c.border)}>
//       {c.icon}{verdict}
//     </span>
//   )
// }

// function InfoGrid({ items }: { items: { label: string; value: React.ReactNode }[][] }) {
//   return (
//     <div className="border border-border rounded-lg overflow-hidden">
//       {items.map((row, ri) => (
//         <div key={ri} className={cn("grid border-b border-border last:border-b-0", `grid-cols-${row.length}`)}>
//           {row.map((cell, ci) => (
//             <div key={ci} className="px-4 py-2.5 border-r border-border last:border-r-0">
//               <div className="text-[9.5px] font-semibold text-muted-foreground/70 uppercase tracking-wide mb-1">{cell.label}</div>
//               <div className="text-xs font-semibold text-foreground">{cell.value}</div>
//             </div>
//           ))}
//         </div>
//       ))}
//     </div>
//   )
// }

// function FinalAssessment({ data }: { data: OnboardingCase }) {
//   const [subTab, setSubTab] = useState<"overview" | "agents" | "detailed">("overview")
//   const [selectedAgent, setSelectedAgent] = useState(0)
//   const [expandedCheck, setExpandedCheck] = useState<string | null>(null)
//   const [decided, setDecided] = useState<"approved" | "rejected" | null>(null)

//   return (
//     <div className="mt-5">
//       <div className="flex items-start justify-between mb-3">
//         <div>
//           <h2 className="text-lg font-bold text-foreground">Final Assessment</h2>
//           <p className="text-xs text-muted-foreground mt-0.5">Merchant ID: {data.merchantId} ({data.merchantName})</p>
//         </div>
//         <div className="flex items-center gap-2">
//           <div className={cn("inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold",
//             data.verdict === "Suspicious" ? "bg-[#fff7ed] border-[#fed7aa] text-[#ea580c]" :
//             (data.verdict === "Normal" || data.verdict === "Legitimate") ? "bg-[#f0fdf4] border-[#bbf7d0] text-[#059669]" :
//             "bg-secondary border-border text-muted-foreground")}>
//             <AlertTriangle className="size-3" />
//             <span>{data.verdict}</span>
//             <span className="ml-1 font-mono opacity-70">Risk Score: {data.riskScore}</span>
//           </div>
//           <button className="size-7 rounded-md border border-border flex items-center justify-center hover:bg-secondary transition-colors">
//             <Download className="size-3.5 text-muted-foreground" />
//           </button>
//         </div>
//       </div>

//       <div className="flex border-b border-border mb-4">
//         {(["Overview", "Agent Results", "Detailed Checks"] as const).map((t, i) => {
//           const ids = ["overview", "agents", "detailed"] as const
//           return (
//             <button key={t} onClick={() => setSubTab(ids[i])} className={cn("px-4 py-2 text-xs font-medium border-b-2 transition-all -mb-px whitespace-nowrap",
//               subTab === ids[i] ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground")}>{t}</button>
//           )
//         })}
//       </div>

//       {subTab === "overview" && (
//         <div className="flex flex-col gap-4">
//           <div>
//             <div className="flex items-center justify-between mb-2">
//               <h3 className="text-sm font-semibold text-foreground">Merchant Overview</h3>
//               <div className="flex gap-1.5">
//                 <button className="size-6 rounded border border-border flex items-center justify-center hover:bg-secondary transition-colors"><FileText className="size-3 text-muted-foreground" /></button>
//                 <button className="size-6 rounded border border-border flex items-center justify-center hover:bg-secondary transition-colors"><Download className="size-3 text-muted-foreground" /></button>
//               </div>
//             </div>
//             <div className="bg-secondary/40 border border-border rounded-lg px-4 py-3">
//               <p className="text-xs text-muted-foreground leading-relaxed">{data.merchantOverview}</p>
//             </div>
//           </div>
//           <div>
//             <h3 className="text-sm font-semibold text-foreground mb-2">Execution Metrics</h3>
//             <div className="bg-secondary/40 border border-border rounded-lg px-4 py-3 inline-block min-w-[120px]">
//               <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1">Pages Scraped</div>
//               <div className="text-xl font-bold text-foreground font-mono">{data.pagesScraped}</div>
//             </div>
//           </div>
//           <div>
//             <h3 className="text-sm font-semibold text-foreground mb-2">Case Indicators</h3>
//             <div className="flex flex-col gap-1.5">
//               {data.caseIndicators.map((ind, i) => (
//                 <div key={i} className={cn("flex items-start gap-2.5 px-3 py-2.5 rounded-r-md border-l-[3px] text-xs text-foreground bg-card border border-l-0 border-border",
//                   ind.ok ? "border-l-success" : "border-l-danger")}>
//                   <span className="leading-relaxed flex-1">{ind.text}</span>
//                   <ExternalLink className="size-3 text-muted-foreground/50 flex-shrink-0 mt-0.5 cursor-pointer hover:text-primary transition-colors" />
//                 </div>
//               ))}
//             </div>
//           </div>
//           <div>
//             <h3 className="text-sm font-semibold text-foreground mb-2">Conclusion</h3>
//             <div className="bg-secondary/40 border border-border rounded-lg px-4 py-3">
//               <p className="text-xs text-muted-foreground leading-relaxed">{data.conclusion}</p>
//             </div>
//           </div>
//           <div className="flex items-center justify-between pt-3 border-t border-border">
//             <span className="text-xs text-muted-foreground">Ready to make a decision?</span>
//             {decided ? (
//               <div className={cn("inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold",
//                 decided === "approved" ? "bg-success-bg text-success border border-success/20" : "bg-danger-bg text-danger border border-danger/20")}>
//                 {decided === "approved" ? <CheckCircle className="size-4" /> : <XCircle className="size-4" />}
//                 {decided === "approved" ? "Application Approved" : "Application Rejected"}
//               </div>
//             ) : (
//               <div className="flex gap-2.5">
//                 <button onClick={() => setDecided("rejected")} className="inline-flex items-center gap-1.5 px-4 py-1.5 border border-danger text-danger rounded-lg text-xs font-semibold hover:bg-danger-bg transition-colors">
//                   <XCircle className="size-3.5" />Reject
//                 </button>
//                 <button onClick={() => setDecided("approved")} className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-semibold hover:bg-primary/90 transition-colors">
//                   <CheckCircle className="size-3.5" />Approve
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       )}

//       {subTab === "agents" && (
//         <div className="rounded-lg border border-border overflow-hidden">
//           <table className="w-full">
//             <thead>
//               <tr style={{ background: "#1e5fd4" }}>
//                 <th className="px-3 py-2.5 text-left text-[10px] font-bold text-white uppercase tracking-wide w-10">No.</th>
//                 <th className="px-3 py-2.5 text-left text-[10px] font-bold text-white uppercase tracking-wide">Analysis Agent</th>
//                 <th className="px-3 py-2.5 text-left text-[10px] font-bold text-white uppercase tracking-wide w-32">Status</th>
//                 <th className="px-3 py-2.5 text-left text-[10px] font-bold text-white uppercase tracking-wide">Outcome Summary</th>
//               </tr>
//             </thead>
//             <tbody>
//               {data.agentResults.map((agent, i) => (
//                 <tr key={i} className="border-b border-border last:border-b-0 hover:bg-secondary/20 transition-colors">
//                   <td className="px-3 py-3 text-xs font-mono text-muted-foreground align-top">{agent.no}</td>
//                   <td className="px-3 py-3 align-top"><span className="text-xs font-medium text-primary hover:underline cursor-pointer">{agent.name}</span></td>
//                   <td className="px-3 py-3 align-top"><VerdictBadge verdict={agent.status} size="sm" /></td>
//                   <td className="px-3 py-3 align-top">
//                     <div className="flex flex-col gap-1">
//                       {agent.outcomes.map((o, j) => (
//                         <div key={j} className="flex items-start gap-1.5 text-xs text-muted-foreground">
//                           {o.ok ? <CheckCircle className="size-3 text-success flex-shrink-0 mt-0.5" /> : <XCircle className="size-3 text-danger flex-shrink-0 mt-0.5" />}
//                           {o.text}
//                         </div>
//                       ))}
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {subTab === "detailed" && (
//         <div className="grid grid-cols-[240px_1fr] gap-4 min-h-[360px]">
//           <div className="border border-border rounded-lg overflow-hidden">
//             <div className="px-3 py-2 bg-secondary/50 border-b border-border">
//               <span className="text-[9.5px] font-bold text-muted-foreground uppercase tracking-wider">Analysis Agents</span>
//             </div>
//             <div className="divide-y divide-border">
//               {data.agentDetails.map((agent, i) => (
//                 <button key={i} onClick={() => setSelectedAgent(i)} className={cn("w-full text-left px-3 py-2.5 transition-all hover:bg-secondary/50",
//                   selectedAgent === i ? "bg-info-bg border-l-2 border-l-primary" : "border-l-2 border-l-transparent")}>
//                   <div className={cn("text-xs font-medium leading-snug", selectedAgent === i ? "text-primary" : "text-foreground")}>{agent.name}</div>
//                   <div className="text-[10px] text-muted-foreground mt-0.5">{agent.checkCount} check{agent.checkCount !== 1 ? "s" : ""}</div>
//                 </button>
//               ))}
//             </div>
//           </div>
//           <div className="border border-border rounded-lg overflow-hidden">
//             <div className="px-4 py-3 border-b border-border bg-secondary/30">
//               <h4 className="text-sm font-semibold text-foreground">{data.agentDetails[selectedAgent]?.name}</h4>
//             </div>
//             <div className="divide-y divide-border">
//               {data.agentDetails[selectedAgent]?.checks.map((chk, i) => {
//                 const key = `${selectedAgent}-${i}`
//                 const open = expandedCheck === key
//                 return (
//                   <div key={i}>
//                     <button onClick={() => setExpandedCheck(open ? null : key)} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-secondary/30 transition-colors text-left">
//                       <ChevronRight className={cn("size-3.5 text-muted-foreground flex-shrink-0 transition-transform", open && "rotate-90")} />
//                       <div className="flex-1 min-w-0">
//                         <div className="text-xs font-semibold text-foreground">{chk.name}</div>
//                         <div className="text-[10.5px] text-muted-foreground mt-0.5 leading-relaxed">{chk.description}</div>
//                       </div>
//                     </button>
//                   </div>
//                 )
//               })}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// function ProfileTab({ data }: { data: OnboardingCase }) {
//   return (
//     <div className="flex flex-col gap-5">
//       <InfoGrid items={[
//         [
//           { label: "Alert ID", value: <span className="font-mono text-primary">{data.alertId}</span> },
//           { label: "Merchant ID", value: <span className="font-mono">{data.merchantId}</span> },
//           { label: "Registered Name", value: data.registeredName },
//           { label: "Business Name", value: data.businessName },
//         ],
//         [
//           { label: "Merchant Type", value: data.merchantType },
//           { label: "Org Type", value: data.orgType },
//           { label: "State", value: data.state },
//           { label: "Merchant Website", value: <a href={data.website} className="text-primary hover:underline text-xs" target="_blank" rel="noopener noreferrer">{data.website}</a> },
//         ],
//         [
//           { label: "Merchant App Link", value: data.merchantAppLink },
//           { label: "MCC", value: <span className="text-primary font-mono">{data.mcc}</span> },
//           { label: "Address", value: data.address },
//           { label: "Username", value: data.username },
//         ],
//         [
//           { label: "Password", value: data.password },
//           { label: "", value: "" },
//           { label: "", value: "" },
//           { label: "", value: "" },
//         ],
//       ]} />
//       <div className="flex justify-end">
//         <button className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary text-primary-foreground rounded-md text-xs font-semibold hover:bg-primary/90 transition-all">
//           <RefreshCw className="size-3.5" />Re-run Investigation
//         </button>
//       </div>
//       <FinalAssessment data={data} />
//     </div>
//   )
// }

// function ExtractedDetailsTab({ data }: { data: OnboardingCase }) {
//   const [productPage, setProductPage] = useState(1)
//   const perPage = 10
//   const totalPages = Math.ceil(data.products.length / perPage)
//   const pagedProducts = data.products.slice((productPage - 1) * perPage, productPage * perPage)

//   return (
//     <div className="flex flex-col gap-5">
//       <div className="border border-border rounded-lg overflow-hidden">
//         <div className="px-4 py-2.5 bg-secondary/40 border-b border-border">
//           <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Login Check</span>
//         </div>
//         <div className="px-4 py-3.5">
//           <div className="flex items-center gap-2 mb-2.5">
//             {!data.loginRequired && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success-bg border border-success/20 text-success text-[11px] font-semibold"><span className="size-1.5 rounded-full bg-success" />No Login Required</span>}
//             {data.loginSkippable && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success-bg border border-success/20 text-success text-[11px] font-semibold"><span className="size-1.5 rounded-full bg-success" />Login Skippable</span>}
//             {data.loginRequired && !data.loginSkippable && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-warning-bg border border-warning/20 text-warning text-[11px] font-semibold"><span className="size-1.5 rounded-full bg-warning" />Login Required</span>}
//           </div>
//           <p className="text-xs text-muted-foreground leading-relaxed">{data.loginDescription}</p>
//         </div>
//       </div>

//       <div className="border border-border rounded-lg overflow-hidden">
//         <div className="px-4 py-2.5 bg-secondary/40 border-b border-border">
//           <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Business Details</span>
//         </div>
//         <div className="p-4 grid grid-cols-2 gap-x-8 gap-y-3.5">
//           <div><div className="text-[9.5px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">Business Name</div><div className="text-xs font-semibold text-foreground">{data.extractedBusinessName}</div></div>
//           <div><div className="text-[9.5px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">Legal Name</div><div className="text-xs font-semibold text-foreground">{data.extractedLegalName}</div></div>
//           <div><div className="text-[9.5px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">Address</div><div className="text-xs font-medium text-foreground">{data.extractedAddress}</div></div>
//           <div><div className="text-[9.5px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">Contact</div><div className="text-xs font-medium text-foreground">{data.extractedContact}</div></div>
//           <div><div className="text-[9.5px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">Email</div><div className="text-xs font-medium text-primary">{data.extractedEmail}</div></div>
//           <div>
//             <div className="text-[9.5px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">Policy Links</div>
//             <div className="flex flex-wrap gap-1.5">
//               {data.policyLinks.map(link => <span key={link} className="inline-flex items-center px-2 py-0.5 bg-secondary border border-border rounded text-[10.5px] font-medium text-foreground hover:border-primary hover:text-primary cursor-pointer transition-colors">{link}</span>)}
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="border border-border rounded-lg overflow-hidden">
//         <div className="px-4 py-2.5 bg-secondary/40 border-b border-border">
//           <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Products ({data.products.length})</span>
//         </div>
//         {data.products.length === 0 ? (
//           <div className="px-4 py-6 text-xs text-muted-foreground text-center">No products found.</div>
//         ) : (
//           <>
//             <table className="w-full">
//               <thead>
//                 <tr className="bg-secondary/30 border-b border-border">
//                   <th className="px-4 py-2.5 text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wide w-10">#</th>
//                   <th className="px-4 py-2.5 text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Product Name</th>
//                   <th className="px-4 py-2.5 text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wide w-28">Price</th>
//                   <th className="px-4 py-2.5 text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">URL</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {pagedProducts.map((product, i) => (
//                   <tr key={i} className="border-b border-border last:border-b-0 hover:bg-secondary/20 transition-colors">
//                     <td className="px-4 py-2.5 text-xs text-muted-foreground">{(productPage - 1) * perPage + i + 1}</td>
//                     <td className="px-4 py-2.5 text-xs text-foreground">{product.name}</td>
//                     <td className="px-4 py-2.5 text-xs font-mono text-foreground">{product.price}</td>
//                     <td className="px-4 py-2.5"><a href={product.url} target="_blank" rel="noopener noreferrer" className="text-[10.5px] text-primary hover:underline truncate block max-w-[320px]">{product.url}</a></td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//             {totalPages > 1 && (
//               <div className="flex items-center justify-between px-4 py-2.5 border-t border-border bg-secondary/20">
//                 <span className="text-[10.5px] text-muted-foreground">{(productPage - 1) * perPage + 1}–{Math.min(productPage * perPage, data.products.length)} of {data.products.length}</span>
//                 <div className="flex gap-1.5">
//                   <button onClick={() => setProductPage(p => Math.max(1, p - 1))} disabled={productPage === 1} className="px-2.5 py-1 text-xs border border-border rounded hover:bg-secondary disabled:opacity-40 disabled:cursor-not-allowed transition-colors">← Prev</button>
//                   <button onClick={() => setProductPage(p => Math.min(totalPages, p + 1))} disabled={productPage === totalPages} className="px-2.5 py-1 text-xs border border-border rounded hover:bg-secondary disabled:opacity-40 disabled:cursor-not-allowed transition-colors">Next →</button>
//                 </div>
//               </div>
//             )}
//           </>
//         )}
//       </div>

//       <div className="flex justify-end">
//         <button className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary text-primary-foreground rounded-md text-xs font-semibold hover:bg-primary/90 transition-all"><RefreshCw className="size-3.5" />Re-run Investigation</button>
//       </div>
//       <FinalAssessment data={data} />
//     </div>
//   )
// }

// const DETAIL_TABS = ["Profile", "Extracted Details"] as const
// type DetailTab = typeof DETAIL_TABS[number]

// function OnboardingCaseDetail({ data, onBack }: { data: OnboardingCase; onBack: () => void }) {
//   const [activeTab, setActiveTab] = useState<DetailTab>("Profile")
//   return (
//     <div className="flex flex-col" style={{ height: "calc(100vh - 52px)" }}>
//       <div className="flex-shrink-0 bg-card border-b border-border px-5 py-3 flex items-center gap-4">
//         <button onClick={onBack} className="inline-flex items-center gap-1 px-3 py-1.5 border border-border rounded-full text-xs font-medium text-muted-foreground hover:text-foreground hover:border-primary hover:bg-info-bg transition-all flex-shrink-0">
//           <ChevronLeft className="size-3.5" />Back
//         </button>
//         <span className="text-lg font-bold text-foreground font-mono">{data.merchantId}</span>
//         <div className="flex items-center gap-2 ml-1">
//           {DETAIL_TABS.map(tab => (
//             <button key={tab} onClick={() => setActiveTab(tab)}
//               className={cn("px-4 py-1.5 rounded-full text-xs font-semibold transition-all border",
//                 activeTab === tab
//                   ? "bg-primary text-primary-foreground border-primary"
//                   : "text-muted-foreground hover:text-foreground hover:bg-secondary border-border"
//               )}>
//               {tab}
//             </button>
//           ))}
//         </div>
//       </div>
//       <div className="flex-1 overflow-y-auto min-h-0 bg-background px-6 py-5 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb]:rounded-full">
//         {activeTab === "Profile" && <ProfileTab data={data} />}
//         {activeTab === "Extracted Details" && <ExtractedDetailsTab data={data} />}
//       </div>
//     </div>
//   )
// }

// function DashboardSegment() {
//   const [caseTab, setCaseTab] = useState("All")
//   return (
//     <>
//       <Banner icon={UserPlus} title="Merchant Onboarding Analytics" subtitle="KYC/KYB verification and compliance monitoring" gradient="bg-brand" />
//       <Content>
//         <div className="grid grid-cols-[220px_1fr_1.3fr] gap-3.5 items-start">
//           <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex flex-col">
//             <div className="size-10 rounded-xl bg-info-bg flex items-center justify-center mb-3"><FileText className="size-[22px] text-primary" /></div>
//             <div className="text-[11.5px] text-muted-foreground font-medium mb-1">Applications Received</div>
//             <div className="text-[32px] font-semibold font-mono text-primary tracking-tight leading-none">1,247</div>
//             <div className="flex items-center mt-2 text-[11px]"><span className="bg-danger-bg text-danger px-1.5 py-0.5 rounded font-mono font-medium text-[10.5px]">↑ 4%</span><span className="text-muted-foreground/70 ml-1.5">vs last period</span></div>
//             <div className="mt-3.5"><Sparkline /></div>
//             <div className="mt-3.5 pt-3.5 border-t border-border-secondary grid grid-cols-[1fr_auto_1fr_auto_1fr]">
//               <div className="flex flex-col items-center gap-0.5"><span className="text-sm font-semibold font-mono text-success">720</span><span className="text-[10.5px] text-muted-foreground/70">Approved</span></div>
//               <div className="w-px bg-border-secondary mx-0.5" />
//               <div className="flex flex-col items-center gap-0.5"><span className="text-sm font-semibold font-mono text-warning">400</span><span className="text-[10.5px] text-muted-foreground/70">Pending</span></div>
//               <div className="w-px bg-border-secondary mx-0.5" />
//               <div className="flex flex-col items-center gap-0.5"><span className="text-sm font-semibold font-mono text-muted-foreground">127</span><span className="text-[10.5px] text-muted-foreground/70">Rejected</span></div>
//             </div>
//           </div>
//           <DashboardCard title="Application Breakdown" subtitle="By status type" action={<Select options={[{ label: "Weekly", value: "Weekly" }]} value="Weekly" onChange={() => {}} className="h-7 text-[11.5px]" />} noPadding>
//             <DataTable>
//               <TableHeader><th>Status</th><th>Number</th><th>% of Total</th><th>Trend</th></TableHeader>
//               <TableBody>
//                 {[{ label: "Approved", n: 720, pct: 57.7, color: "bg-success", trend: "↑ 5%", trendCls: "bg-success-bg text-success" }, { label: "Pending Review", n: 400, pct: 32.1, color: "bg-warning", trend: "→ 0%", trendCls: "bg-warning-bg text-warning" }, { label: "Rejected", n: 127, pct: 10.2, color: "bg-danger", trend: "↓ 2%", trendCls: "bg-success-bg text-success" }].map(row => (
//                   <tr key={row.label}>
//                     <td><div className="flex items-center gap-1.5"><span className={`size-2 rounded-sm ${row.color}`} /><CellName>{row.label}</CellName></div></td>
//                     <td><span className="font-mono text-[12.5px] font-semibold text-foreground">{row.n}</span></td>
//                     <td><div className="flex items-center gap-1.5"><div className="flex-1 h-[3px] bg-border rounded overflow-hidden"><div className={`h-full ${row.color} rounded`} style={{ width: `${row.pct}%` }} /></div><span className="font-mono text-[11px] text-muted-foreground/70 w-8">{row.pct}%</span></div></td>
//                     <td><span className={`${row.trendCls} px-1.5 py-0.5 rounded font-mono font-medium text-[10px]`}>{row.trend}</span></td>
//                   </tr>
//                 ))}
//               </TableBody>
//             </DataTable>
//             <div className="flex gap-2.5 px-4 py-2.5 border-t border-border-secondary">
//               <ChartLegend items={[{ color: "#28A745", label: "Approved" }, { color: "#F59E0B", label: "Pending" }, { color: "#DC2626", label: "Rejected" }]} />
//             </div>
//           </DashboardCard>
//           <DashboardCard title="Trend Analysis" subtitle="Day on Day Application Analysis" action={<Select options={[{ label: "Weekly", value: "Weekly" }]} value="Weekly" onChange={() => {}} className="h-7 text-[11.5px]" />} noPadding>
//             <TrendChart />
//             <div className="flex items-center justify-between px-4 pb-3 text-[11px] text-muted-foreground/70 font-mono">
//               <ChartLegend items={[{ color: "#0038C1", label: "Applications" }, { color: "#28A745", label: "Approved" }, { color: "#DC2626", label: "Rejected" }]} />
//               <span>Mon — Sun</span>
//             </div>
//           </DashboardCard>
//         </div>
//         <div className="grid grid-cols-3 gap-3.5">
//           <DashboardCard title="Top 5 Agents" subtitle="Applications processed by agent" action={<Select options={[{ label: "Weekly", value: "Weekly" }]} value="Weekly" onChange={() => {}} className="h-7 text-[11.5px]" />}>
//             <div className="flex flex-col gap-2.5">
//               <HorizontalBar label="Agent A" value={100} color="#0038C1" displayValue="45" />
//               <HorizontalBar label="Agent B" value={84} color="#2253d4" displayValue="38" />
//               <HorizontalBar label="Agent C" value={71} color="#3b6ee8" displayValue="32" />
//               <HorizontalBar label="Agent D" value={62} color="#5b9bff" displayValue="28" />
//               <HorizontalBar label="Agent E" value={49} color="#7aadff" displayValue="22" />
//             </div>
//           </DashboardCard>
//           <DashboardCard title="Applications by Industry" subtitle="Industry distribution" action={<Select options={[{ label: "Weekly", value: "Weekly" }]} value="Weekly" onChange={() => {}} className="h-7 text-[11.5px]" />}>
//             <div className="flex flex-col gap-2.5">
//               <HorizontalBar label="E-commerce" value={92} color="#FFA500" displayValue="148" />
//               <HorizontalBar label="Financial Services" value={68} color="#FFB733" displayValue="109" />
//               <HorizontalBar label="Retail" value={51} color="#FFC966" displayValue="82" />
//               <HorizontalBar label="Technology" value={35} color="#FFD999" displayValue="56" />
//               <HorizontalBar label="Healthcare" value={22} color="#ffe8bb" displayValue="35" />
//             </div>
//           </DashboardCard>
//           <DashboardCard title="Risk Distribution" subtitle="By risk category" action={<Select options={[{ label: "Weekly", value: "Weekly" }]} value="Weekly" onChange={() => {}} className="h-7 text-[11.5px]" />}>
//             <div className="flex flex-col gap-2.5">
//               <HorizontalBar label="Low Risk" value={65} color="#28A745" displayValue="324" />
//               <HorizontalBar label="Medium Risk" value={45} color="#F59E0B" displayValue="225" />
//               <HorizontalBar label="High Risk" value={18} color="#DC2626" displayValue="89" />
//               <HorizontalBar label="Critical" value={8} color="#9f1239" displayValue="38" />
//               <HorizontalBar label="Pending" value={14} color="#6b7280" displayValue="71" />
//             </div>
//           </DashboardCard>
//         </div>
//         <div className="grid grid-cols-[340px_1fr] gap-3.5 items-start">
//           <DashboardCard title="Approval Rate by HITL" subtitle="Approved vs Not Approved" action={<Select options={[{ label: "Weekly", value: "Weekly" }]} value="Weekly" onChange={() => {}} className="h-7 text-[11.5px]" />}>
//             <div className="flex items-center gap-7">
//               <DonutChart value={78} color="#28A745" size={100} label="78%" sublabel="approved" />
//               <div className="flex flex-col gap-3.5 flex-1">
//                 {[{ label: "Approved", pct: "78%", w: "78%", tc: "text-success", bc: "bg-success" }, { label: "Not Approved", pct: "22%", w: "22%", tc: "text-danger", bc: "bg-danger" }].map(i => (
//                   <div key={i.label} className="flex flex-col gap-1">
//                     <div className="flex justify-between items-center"><div className="flex items-center gap-1.5"><div className={`size-2.5 rounded-full ${i.bc}`} /><span className="text-xs text-muted-foreground">{i.label}</span></div><span className={`text-sm font-semibold font-mono ${i.tc}`}>{i.pct}</span></div>
//                     <div className="h-1 bg-border rounded overflow-hidden"><div className={`h-full ${i.bc} rounded`} style={{ width: i.w }} /></div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </DashboardCard>
//           <DashboardCard title="Onboarding Case Queue" subtitle="Live · sorted by risk" action={<div className="flex gap-1.5"><RowButton>Filter</RowButton><RowButton>Export</RowButton></div>} noPadding>
//             <Tabs tabs={[{ label: "All", count: 1247 }, { label: "Approved", count: 720 }, { label: "Pending", count: 400 }, { label: "Rejected", count: 127 }]} value={caseTab} onChange={setCaseTab} />
//             <DataTable>
//               <TableHeader><th>Case ID</th><th>Merchant</th><th>Category</th><th>Risk</th><th>Status</th><th>Agent</th><th>Time</th><th></th></TableHeader>
//               <TableBody>
//                 {ONBOARDING_CASES.map(row => (
//                   <tr key={row.id}>
//                     <td><CellId>{row.id}</CellId></td>
//                     <td><CellName>{row.merchantName}</CellName></td>
//                     <td><CellType>{row.merchantType}</CellType></td>
//                     <td><RiskBadge level={row.risk >= 80 ? "high" : row.risk >= 50 ? "medium" : "low"} score={row.risk} /></td>
//                     <td><StatusBadge status={row.status} /></td>
//                     <td><CellType>{row.assigned}</CellType></td>
//                     <td><CellTime>{row.time}</CellTime></td>
//                     <td><RowButton>Review</RowButton></td>
//                   </tr>
//                 ))}
//               </TableBody>
//             </DataTable>
//           </DashboardCard>
//         </div>
//       </Content>
//     </>
//   )
// }

// function CasesSegment({ onAddCase, onCaseClick }: { onAddCase: () => void; onCaseClick: (id: string) => void }) {
//   const [caseTab, setCaseTab] = useState("All")
//   const [search, setSearch] = useState("")
//   const filtered = ONBOARDING_CASES.filter(c =>
//     c.merchantName.toLowerCase().includes(search.toLowerCase()) ||
//     c.id.toLowerCase().includes(search.toLowerCase()) ||
//     c.merchantId.toLowerCase().includes(search.toLowerCase())
//   )
//   return (
//     <Content>
//       <DashboardCard title="All Applications" subtitle="Click any row to open full merchant detail"
//         action={
//           <div className="flex items-center gap-2">
//             <input type="text" placeholder="Search by name or ID…" value={search} onChange={e => setSearch(e.target.value)} className="h-8 px-3 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary w-56" />
//             <RowButton>Filter</RowButton>
//             <RowButton>Export</RowButton>
//             <button onClick={onAddCase} className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-semibold hover:bg-primary/90 transition-colors">
//               <Plus className="size-3.5" />New Application
//             </button>
//           </div>
//         }
//         noPadding>
//         <Tabs
//           tabs={[
//             { label: "All", count: ONBOARDING_CASES.length },
//             { label: "Open", count: ONBOARDING_CASES.filter(c => c.status === "open").length },
//             { label: "In Progress", count: ONBOARDING_CASES.filter(c => c.status === "progress").length },
//             { label: "Escalated", count: ONBOARDING_CASES.filter(c => c.status === "escalated").length },
//             { label: "Approved", count: ONBOARDING_CASES.filter(c => c.status === "done").length },
//           ]}
//           value={caseTab}
//           onChange={setCaseTab}
//         />
//         <DataTable>
//           <TableHeader>
//             <th>Case ID</th><th>Merchant ID</th><th>Merchant Name</th><th>Type</th>
//             <th>State</th><th>MCC</th><th>Risk</th><th>Verdict</th>
//             <th>Status</th><th>Assigned</th><th>Time</th><th></th>
//           </TableHeader>
//           <TableBody>
//             {filtered.map(row => (
//               <tr key={row.id} onClick={() => onCaseClick(row.id)} className="cursor-pointer">
//                 <td><CellId>{row.id}</CellId></td>
//                 <td><span className="font-mono text-xs text-muted-foreground">{row.merchantId}</span></td>
//                 <td><CellName>{row.merchantName}</CellName></td>
//                 <td><CellType>{row.merchantType}</CellType></td>
//                 <td><CellType>{row.state}</CellType></td>
//                 <td><span className="font-mono text-xs text-primary">{row.mcc}</span></td>
//                 <td><RiskBadge level={row.risk >= 80 ? "high" : row.risk >= 50 ? "medium" : "low"} score={row.risk} /></td>
//                 <td><VerdictBadge verdict={row.verdict} size="sm" /></td>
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

// const alertsOverTimeData = Array.from({ length: 24 }, (_, i) => ({ hour: `${i.toString().padStart(2, "0")}:00`, value: Math.floor(Math.random() * 30) + 5 }))

// function MonitoringSegment({ period, setPeriod }: { period: string; setPeriod: (p: string) => void }) {
//   const { title, subtitle } = getMonitoringTitle("onboarding")
//   return (
//     <Monitoring title={title} subtitle={subtitle} period={period} setPeriod={setPeriod}
//       kpis={getMonitoringKPIs("onboarding")}
//       alertsData={alertsOverTimeData.map(d => ({ hour: d.hour, value: d.value }))}
//       showDistribution={true}
//       distributionData={[{ label: "Approved", value: 42, color: "var(--success)" }, { label: "Pending Review", value: 18, color: "var(--warning)" }, { label: "Rejected", value: 8, color: "var(--danger)" }]}
//       showThresholds={true}
//       thresholds={[{ name: "Daily Application Limit", current: 68, threshold: 100, status: "ok" }, { name: "KYC Queue", current: 18, threshold: 50, status: "ok" }, { name: "Processing Time SLA", current: 1.5, threshold: 2, status: "ok" }]}
//     />
//   )
// }

// function ConfigurationSegment() {
//   return (
//     <Content>
//       <Configuration title="Configuration" subtitle="Manage onboarding verification settings and thresholds"
//         agents={getDefaultAgents("onboarding")} validationRules={getDefaultValidationRules("onboarding")}
//         toggleSettings={getDefaultToggleSettings("onboarding")} onSave={data => console.log("Saved:", data)} />
//     </Content>
//   )
// }

// export default function MerchantOnboardingPage() {
//   const [activeTab, setActiveTab] = useState(mainTabs[0])
//   const [period, setPeriod] = useState("Last 7 Days")
//   const [showAddCaseModal, setShowAddCaseModal] = useState(false)
//   const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null)

//   if (selectedCaseId) {
//     const caseData = ONBOARDING_CASES.find(c => c.id === selectedCaseId) ?? ONBOARDING_CASES[0]
//     return (
//       <DashboardLayout>
//         <Topbar title="Merchant Onboarding" subtitle={`Case: ${caseData.merchantId} · ${caseData.merchantName}`} />
//         <OnboardingCaseDetail data={caseData} onBack={() => setSelectedCaseId(null)} />
//       </DashboardLayout>
//     )
//   }

//   return (
//     <DashboardLayout>
//       <Topbar title="Merchant Onboarding" subtitle="KYC verification and risk assessment">
//         <TabBar tabs={mainTabs} value={activeTab} onChange={setActiveTab} />
//         <Select options={[{ label: "Today", value: "Today" }, { label: "Last 7 Days", value: "Last 7 Days" }, { label: "Last 30 Days", value: "Last 30 Days" }]} value={period} onChange={setPeriod} />
//         <button className="p-2 rounded-lg hover:bg-secondary transition-colors relative">
//           <Settings className="size-4 text-muted-foreground" />
//           <span className="absolute -top-0.5 -right-0.5 size-4 bg-danger text-[10px] text-white rounded-full flex items-center justify-center font-medium">2</span>
//         </button>
//       </Topbar>
//       {activeTab === "Dashboard" && <DashboardSegment />}
//       {activeTab === "Cases" && <CasesSegment onAddCase={() => setShowAddCaseModal(true)} onCaseClick={id => setSelectedCaseId(id)} />}
//       {activeTab === "Monitoring" && <MonitoringSegment period={period} setPeriod={setPeriod} />}
//       {activeTab === "Configuration" && <ConfigurationSegment />}
//       <AddCaseModal isOpen={showAddCaseModal} onClose={() => setShowAddCaseModal(false)} />
//     </DashboardLayout>
//   )
// }
"use client"

import { useState } from "react"
import { DashboardLayout, Content } from "@/components/dashboard/layout"
import { Topbar } from "@/components/dashboard/topbar"
import { Select, Tabs } from "@/components/dashboard/filters"
import { DashboardCard } from "@/components/dashboard/card"
import { HorizontalBar, TrendChart, ChartLegend, DonutChart, Sparkline } from "@/components/dashboard/charts"
import {
  DataTable, TableHeader, TableBody,
  CellId, CellName, CellType, CellTime, RiskBadge, StatusBadge, RowButton,
} from "@/components/dashboard/data-table"
import { Banner } from "@/components/dashboard/banner"
import { Configuration, getDefaultAgents, getDefaultValidationRules, getDefaultToggleSettings } from "@/components/dashboard/configuration"
import { Monitoring, getMonitoringKPIs, getMonitoringTitle } from "@/components/dashboard/monitoring"
import { cn } from "@/lib/utils"
import {
  FileText, UserPlus, X, Upload, Plus, Settings,
  ChevronLeft, RefreshCw, Download,
  ExternalLink, CheckCircle, XCircle, ChevronRight, AlertTriangle,
  Minus,
} from "lucide-react"

type Verdict = "Suspicious" | "Normal" | "Inconclusive" | "Legitimate"
type CaseStatus = "open" | "progress" | "escalated" | "done"

interface OnboardingCase {
  id: string; merchantId: string; merchantName: string; merchantType: string
  state: string; website: string; mcc: string; risk: number; status: CaseStatus
  assigned: string; time: string; verdict: Verdict; riskScore: string
  alertId: string; registeredName: string; businessName: string; orgType: string
  merchantAppLink: string; address: string; username: string; password: string
  merchantOverview: string; pagesScraped: number
  caseIndicators: { ok: boolean; text: string }[]
  conclusion: string
  agentResults: { no: number; name: string; status: Verdict; outcomes: { ok: boolean; text: string }[] }[]
  agentDetails: { name: string; checkCount: number; checks: { name: string; description: string }[] }[]
  loginRequired: boolean; loginSkippable: boolean; loginDescription: string
  extractedBusinessName: string; extractedLegalName: string; extractedAddress: string
  extractedContact: string; extractedEmail: string; policyLinks: string[]
  products: { name: string; price: string; url: string }[]
}

const ONBOARDING_CASES: OnboardingCase[] = [
  {
    id: "MO-3301", merchantId: "101", merchantName: "The Messy Corner",
    merchantType: "Ecommerce/Retail", state: "Maharashtra",
    website: "https://www.themessycorner.in/", mcc: "5947",
    risk: 72, status: "open", assigned: "A. Kapoor", time: "14:20",
    verdict: "Suspicious", riskScore: "4/5",
    alertId: "alert_e620570eba",
    registeredName: "The Messy Corner", businessName: "The Messy Corner",
    orgType: "Proprietorship", merchantAppLink: "N/A",
    address: "Andheri East, Mumbai 400069", username: "N/A", password: "N/A",
    merchantOverview: "The Messy Corner is a Maharashtra-based proprietorship ecommerce brand selling accessories and personalized goods. The website is operational, aligned with the business model and MCC, and displays signs of an established, organic online presence. The primary concerns arise from policy-level compliance gaps rather than fraud signals.",
    pagesScraped: 57,
    caseIndicators: [
      { ok: true, text: "Website fully functional, matches business and MCC, original branding; genuine social media with high organic engagement; not high-risk category." },
      { ok: false, text: "Refund policy lacks clear overall refund timeline; shipping policy unclear on domestic delivery timeframes." },
    ],
    conclusion: "This case aligns more closely with H0: a legitimate SMB merchant with operational maturity but regulatory-light documentation. The website, brand behavior, SKUs, and social footprint all fit a normal ecommerce operation. The only meaningful risks stem from incomplete refund and domestic shipping timelines, which create compliance friction but do not indicate fraud. With the merchant otherwise showing strong legitimacy markers, onboarding with requirements to fix policy gaps is appropriate.",
    agentResults: [
      { no: 1, name: "Merchant Website Analysis Agent", status: "Normal", outcomes: [{ ok: true, text: "Website is fully functional and operational." }, { ok: true, text: "Business model aligns with declared MCC 5947." }, { ok: true, text: "Original branding with organic social media engagement." }] },
      { no: 2, name: "Policy Compliance Agent", status: "Suspicious", outcomes: [{ ok: false, text: "Refund policy lacks a clear overall refund processing timeline." }, { ok: false, text: "Shipping policy does not specify domestic delivery timeframes." }, { ok: true, text: "Privacy Policy and Terms & Conditions are present and compliant." }] },
      { no: 3, name: "Merchant SKU Analysis Agent", status: "Normal", outcomes: [{ ok: true, text: "No banned or high-risk product categories detected." }, { ok: true, text: "50 products listed; all consistent with gifts and personalized goods." }] },
      { no: 4, name: "Website Security Analysis Agent", status: "Normal", outcomes: [{ ok: true, text: "HTTPS with valid SSL certificate confirmed." }, { ok: true, text: "Domain has active history; no VirusTotal flags." }] },
    ],
    agentDetails: [
      { name: "Merchant Website Analysis Agent", checkCount: 5, checks: [{ name: "Brand Alignment Check", description: "Validates that the website branding matches the declared business name and MCC." }, { name: "Social Media Presence Check", description: "Evaluates organic vs. inorganic social media engagement." }, { name: "Product Catalog Check", description: "Verifies that listed products align with the merchant category code." }, { name: "Contact Information Check", description: "Verifies contact details are present and accessible." }, { name: "Website Functionality Check", description: "Checks that the website is fully functional and accessible." }] },
      { name: "Policy Compliance Agent", checkCount: 4, checks: [{ name: "Refund Policy Check", description: "Reviews refund policy for completeness, including timelines and process clarity." }, { name: "Shipping Policy Check", description: "Validates that shipping terms and domestic delivery timeframes are specified." }, { name: "Privacy Policy Check", description: "Checks that the privacy policy is present and compliant." }, { name: "Terms & Conditions Check", description: "Reviews T&C for completeness and compliance requirements." }] },
      { name: "Merchant SKU Analysis Agent", checkCount: 2, checks: [{ name: "Prohibited Items Check", description: "Reviews product listings to identify banned or high-risk categories." }, { name: "Category Alignment Check", description: "Validates that all products align with the declared MCC." }] },
      { name: "Website Security Analysis Agent", checkCount: 3, checks: [{ name: "SSL Certificate Validation", description: "Checks for a valid HTTPS/SSL certificate on the merchant website." }, { name: "Domain Age and History Check", description: "Evaluates domain age and operational history using WHOIS data." }, { name: "VirusTotal Security Scan", description: "Scans domain against VirusTotal for malicious activity." }] },
    ],
    loginRequired: false, loginSkippable: true,
    loginDescription: "The homepage and product listings are accessible without requiring a login. There is a login/account icon, but users can browse, view products, and add items to the cart without logging in. Login is likely only required at checkout or for order tracking, making it skippable for general browsing and shopping.",
    extractedBusinessName: "The Messy Corner", extractedLegalName: "POD RETAIL PVT LTD",
    extractedAddress: "B-50, Giriraj Industrial Estate, Andheri (E), Mumbai - 400093 Maharashtra",
    extractedContact: "+91-8879680635", extractedEmail: "support@themessycorner.com",
    policyLinks: ["About Us", "Privacy Policy", "Terms & Conditions", "Refund Policy", "Shipping Policy", "Contact Us"],
    products: [
      { name: "Personalized Kids Backpack – For School & Travel (Blue)", price: "INR 1,199", url: "https://www.themessycorner.in/products/personalized-kids-backpack-custom-name-school-backpack-blue" },
      { name: "Personalized Kids Backpack – For School & Travel (Coral Pink)", price: "INR 1,199", url: "https://www.themessycorner.in/products/personalized-kids-backpack-for-school-travel-coral-pink" },
      { name: "Personalized Kids Backpack – For School & Travel (Lime Green)", price: "INR 1,199", url: "https://www.themessycorner.in/products/personalized-kids-backpack-for-school-travel-lime-green" },
      { name: "Acrylic Keychain- For Brother | Rakhi Special", price: "INR 199", url: "https://www.themessycorner.in/products/acrylic-keychain-for-brother" },
      { name: "Acrylic Keychain- For Sister | Rakhi Special", price: "INR 175", url: "https://www.themessycorner.in/products/acrylic-keychain-for-sister" },
      { name: "Acrylic Keychain - Stay Cool", price: "INR 175", url: "https://www.themessycorner.in/products/acrylic-keychain-stay-cool" },
      { name: "Acrylic Keychain - Self Love", price: "INR 175", url: "https://www.themessycorner.in/products/acrylic-keychain-self-love" },
      { name: "Acrylic Keychain- For Dad", price: "INR 149", url: "https://www.themessycorner.in/products/acrylic-keychain-for-dad" },
      { name: "Acrylic - Custom Pet Name Tag", price: "INR 350", url: "https://www.themessycorner.in/products/acrylic-custom-pet-name-tag" },
      { name: "Personalised Annual Planner- This is your Sign (Undated)", price: "INR 999", url: "https://www.themessycorner.in/products/personalised-planner-this-is-your-sign-undated" },
    ],
  },
  {
    id: "MO-3300", merchantId: "102", merchantName: "FastPay Solutions",
    merchantType: "Financial Services", state: "Karnataka",
    website: "https://fastpay.in/", mcc: "6012",
    risk: 55, status: "progress", assigned: "S. Gupta", time: "13:50",
    verdict: "Inconclusive", riskScore: "3/5",
    alertId: "alert_f731681fcb",
    registeredName: "FastPay Solutions Pvt Ltd", businessName: "FastPay Solutions",
    orgType: "Private Limited", merchantAppLink: "https://play.google.com/store/fastpay",
    address: "Koramangala, Bangalore 560034", username: "N/A", password: "N/A",
    merchantOverview: "FastPay Solutions operates in the financial services sector under MCC 6012. The website is functional but KYC documentation is pending verification. Multiple beneficial owners require screening.",
    pagesScraped: 32,
    caseIndicators: [{ ok: true, text: "Website is functional and aligned with declared business model." }, { ok: false, text: "KYC documents for two beneficial owners are pending." }, { ok: false, text: "PEP screening in progress for one director." }],
    conclusion: "Case requires additional KYC documentation before a final determination can be made. The business appears legitimate but compliance gaps need resolution.",
    agentResults: [{ no: 1, name: "KYC Document Verification Agent", status: "Inconclusive", outcomes: [{ ok: false, text: "Two beneficial owner documents pending submission." }, { ok: true, text: "Company registration and GST documents verified." }] }],
    agentDetails: [{ name: "KYC Document Verification Agent", checkCount: 4, checks: [{ name: "Director Identity Check", description: "Verifies identity documents for all listed directors." }, { name: "Beneficial Owner Check", description: "Validates beneficial ownership documentation." }, { name: "Business Registration Check", description: "Confirms valid company registration certificate." }, { name: "GST Verification Check", description: "Validates GST registration status and number." }] }],
    loginRequired: true, loginSkippable: false,
    loginDescription: "The website requires login to access most features. A demo account was used for analysis.",
    extractedBusinessName: "FastPay Solutions", extractedLegalName: "FastPay Solutions Pvt Ltd",
    extractedAddress: "No. 12, 5th Floor, Koramangala, Bangalore 560034",
    extractedContact: "+91-8012345678", extractedEmail: "compliance@fastpay.in",
    policyLinks: ["Privacy Policy", "Terms & Conditions", "Refund Policy", "Contact Us"],
    products: [],
  },
  {
    id: "MO-3298", merchantId: "103", merchantName: "QuickStore Inc",
    merchantType: "Ecommerce/Retail", state: "Delhi",
    website: "https://quickstore.co.in/", mcc: "5999",
    risk: 82, status: "escalated", assigned: "R. Sharma", time: "12:35",
    verdict: "Suspicious", riskScore: "5/5",
    alertId: "alert_g842792gdc",
    registeredName: "QuickStore Inc", businessName: "QuickStore",
    orgType: "Proprietorship", merchantAppLink: "N/A",
    address: "Connaught Place, New Delhi 110001", username: "N/A", password: "N/A",
    merchantOverview: "QuickStore Inc shows multiple high-risk indicators including a very recently registered domain, no verifiable physical address, and product listings inconsistent with the declared MCC.",
    pagesScraped: 18,
    caseIndicators: [{ ok: false, text: "Domain registered less than 30 days ago; high fraud risk indicator." }, { ok: false, text: "Products listed do not align with declared MCC 5999." }, { ok: false, text: "No physical address verifiable; contact page shows only email." }],
    conclusion: "Multiple high-risk signals indicate this merchant may be attempting to misrepresent their business. Recommend rejection pending further investigation.",
    agentResults: [{ no: 1, name: "Merchant Website Analysis Agent", status: "Suspicious", outcomes: [{ ok: false, text: "Domain age under 30 days — extremely high risk." }, { ok: false, text: "Product catalog inconsistent with declared MCC." }, { ok: true, text: "Website is technically functional." }] }],
    agentDetails: [{ name: "Merchant Website Analysis Agent", checkCount: 3, checks: [{ name: "Domain Age Check", description: "Validates the age and history of the merchant domain." }, { name: "Product Alignment Check", description: "Verifies that products align with the declared MCC." }, { name: "Address Verification Check", description: "Confirms the physical address listed on the website." }] }],
    loginRequired: false, loginSkippable: true,
    loginDescription: "The website is fully accessible without login.",
    extractedBusinessName: "QuickStore", extractedLegalName: "QuickStore Inc",
    extractedAddress: "Unverified", extractedContact: "info@quickstore.co.in", extractedEmail: "info@quickstore.co.in",
    policyLinks: ["Privacy Policy", "Terms & Conditions"],
    products: [],
  },
  {
    id: "MO-3295", merchantId: "104", merchantName: "PayEase Ltd",
    merchantType: "Financial Services", state: "Maharashtra",
    website: "https://payease.in/", mcc: "6099",
    risk: 43, status: "progress", assigned: "M. Patel", time: "11:10",
    verdict: "Normal", riskScore: "2/5",
    alertId: "alert_h953803hed",
    registeredName: "PayEase Ltd", businessName: "PayEase",
    orgType: "Private Limited", merchantAppLink: "N/A",
    address: "BKC, Mumbai 400051", username: "N/A", password: "N/A",
    merchantOverview: "PayEase Ltd is a well-established financial services company. Documentation is complete and all compliance checks have passed.",
    pagesScraped: 44,
    caseIndicators: [{ ok: true, text: "All KYC documents verified and authentic." }, { ok: true, text: "No PEP or sanctions matches found for any director or beneficial owner." }],
    conclusion: "PayEase Ltd meets all onboarding criteria. Recommend approval.",
    agentResults: [{ no: 1, name: "KYC Document Verification Agent", status: "Normal", outcomes: [{ ok: true, text: "All director and beneficial owner documents verified." }, { ok: true, text: "Company registration and compliance documents are valid." }] }],
    agentDetails: [{ name: "KYC Document Verification Agent", checkCount: 4, checks: [{ name: "Director Identity Check", description: "Verifies identity documents for all listed directors." }, { name: "Beneficial Owner Check", description: "Validates beneficial ownership documentation." }, { name: "Business Registration Check", description: "Confirms valid company registration certificate." }, { name: "PEP & Sanctions Check", description: "Screens all individuals against PEP and sanctions databases." }] }],
    loginRequired: false, loginSkippable: true,
    loginDescription: "Website accessible for review without login.",
    extractedBusinessName: "PayEase", extractedLegalName: "PayEase Ltd",
    extractedAddress: "G-Block, BKC, Mumbai 400051", extractedContact: "+91-9876543210", extractedEmail: "onboarding@payease.in",
    policyLinks: ["About Us", "Privacy Policy", "Terms & Conditions", "Contact Us"],
    products: [],
  },
  {
    id: "MO-3290", merchantId: "105", merchantName: "ShopNow PLC",
    merchantType: "Ecommerce/Retail", state: "Tamil Nadu",
    website: "https://shopnow.in/", mcc: "5691",
    risk: 19, status: "done", assigned: "A. Sharma", time: "09:45",
    verdict: "Legitimate", riskScore: "1/5",
    alertId: "alert_i064914ife",
    registeredName: "ShopNow PLC", businessName: "ShopNow",
    orgType: "Public Limited", merchantAppLink: "https://apps.apple.com/shopnow",
    address: "Anna Nagar, Chennai 600040", username: "N/A", password: "N/A",
    merchantOverview: "ShopNow PLC is a large, established ecommerce platform with strong brand presence. All compliance checks passed with no issues identified.",
    pagesScraped: 61,
    caseIndicators: [{ ok: true, text: "All policies present and compliant." }, { ok: true, text: "Strong organic brand presence across all social platforms." }, { ok: true, text: "Domain age over 8 years; no security issues detected." }],
    conclusion: "ShopNow PLC is a legitimate, well-established merchant. Approved for onboarding.",
    agentResults: [{ no: 1, name: "Merchant Website Analysis Agent", status: "Normal", outcomes: [{ ok: true, text: "Website fully operational with complete product catalog." }, { ok: true, text: "All compliance policies present and detailed." }] }],
    agentDetails: [{ name: "Merchant Website Analysis Agent", checkCount: 5, checks: [{ name: "Brand Alignment Check", description: "Validates website branding against declared business name." }, { name: "Policy Completeness Check", description: "Reviews all required policies for completeness." }, { name: "Domain Age Check", description: "Validates domain age and history." }, { name: "Product Catalog Check", description: "Verifies product listings align with MCC." }, { name: "Security Check", description: "Validates SSL and domain security posture." }] }],
    loginRequired: false, loginSkippable: true,
    loginDescription: "Website fully accessible without login for product browsing.",
    extractedBusinessName: "ShopNow", extractedLegalName: "ShopNow PLC",
    extractedAddress: "No. 45, Anna Nagar West, Chennai 600040", extractedContact: "+91-4412345678", extractedEmail: "support@shopnow.in",
    policyLinks: ["About Us", "Privacy Policy", "Terms & Conditions", "Refund Policy", "Shipping Policy", "Contact Us"],
    products: [],
  },
]

const mainTabs = ["Dashboard", "Cases", "Monitoring", "Configuration"]
const alertModalTabs = ["Application Documents", "Historical Records", "Profile Information", "Current Status"]

function AddCaseModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [activeTab, setActiveTab] = useState(alertModalTabs[0])
  const [dragActive, setDragActive] = useState(false)
  if (!isOpen) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card rounded-xl shadow-xl w-full max-w-2xl mx-4 max-h-[85vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Add Application</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-secondary transition-colors"><X className="size-5 text-muted-foreground" /></button>
        </div>
        <div className="px-6 pt-4 border-b border-border">
          <div className="flex gap-6">
            {alertModalTabs.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`pb-3 text-sm font-medium border-b-2 transition-colors ${activeTab === tab ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>{tab}</button>
            ))}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          {(activeTab === "Application Documents" || activeTab === "Historical Records" || activeTab === "Current Status") && (
            <div className={`border-2 border-dashed rounded-xl p-10 text-center transition-colors ${dragActive ? "border-primary bg-primary/5" : "border-border"}`}
              onDragOver={e => { e.preventDefault(); setDragActive(true) }}
              onDragLeave={() => setDragActive(false)}
              onDrop={e => { e.preventDefault(); setDragActive(false) }}>
              <h3 className="text-base font-semibold text-foreground mb-2">Upload {activeTab}</h3>
              <button className="mt-4 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors inline-flex items-center gap-2"><Upload className="size-4" />Upload Files</button>
            </div>
          )}
          {activeTab === "Profile Information" && (
            <div className="space-y-4">
              <div><label className="block text-sm font-medium text-foreground mb-1.5">Business Name</label><input type="text" placeholder="Enter business name" className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:border-primary" /></div>
              <div><label className="block text-sm font-medium text-foreground mb-1.5">Registration Number</label><input type="text" placeholder="Enter registration number" className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:border-primary" /></div>
            </div>
          )}
        </div>
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border bg-secondary/30">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-foreground border border-border rounded-lg hover:bg-secondary transition-colors">Cancel</button>
          <button className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">Upload</button>
        </div>
      </div>
    </div>
  )
}

function VerdictBadge({ verdict, size = "md" }: { verdict: Verdict; size?: "sm" | "md" }) {
  const cfg: Record<Verdict, { bg: string; text: string; border: string; icon: React.ReactNode }> = {
    Suspicious:   { bg: "bg-[#fff7ed]", text: "text-[#ea580c]", border: "border-[#fed7aa]", icon: <AlertTriangle className="size-3 flex-shrink-0" /> },
    Normal:       { bg: "bg-[#f0fdf4]", text: "text-[#059669]", border: "border-[#bbf7d0]", icon: <CheckCircle className="size-3 flex-shrink-0" /> },
    Legitimate:   { bg: "bg-[#f0fdf4]", text: "text-[#059669]", border: "border-[#bbf7d0]", icon: <CheckCircle className="size-3 flex-shrink-0" /> },
    Inconclusive: { bg: "bg-[#f8fafc]", text: "text-[#64748b]", border: "border-[#e2e8f0]", icon: <Minus className="size-3 flex-shrink-0" /> },
  }
  const c = cfg[verdict]
  return (
    <span className={cn("inline-flex items-center gap-1 border font-semibold rounded-full", size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]", c.bg, c.text, c.border)}>
      {c.icon}{verdict}
    </span>
  )
}

function InfoGrid({ items }: { items: { label: string; value: React.ReactNode }[][] }) {
  return (
    <div className="border border-border rounded-lg overflow-hidden">
      {items.map((row, ri) => (
        <div key={ri} className={cn("grid border-b border-border last:border-b-0", `grid-cols-${row.length}`)}>
          {row.map((cell, ci) => (
            <div key={ci} className="px-4 py-2.5 border-r border-border last:border-r-0">
              <div className="text-[9.5px] font-semibold text-muted-foreground/70 uppercase tracking-wide mb-1">{cell.label}</div>
              <div className="text-xs font-semibold text-foreground">{cell.value}</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

function FinalAssessment({ data }: { data: OnboardingCase }) {
  const [subTab, setSubTab] = useState<"overview" | "agents" | "detailed">("overview")
  const [selectedAgent, setSelectedAgent] = useState(0)
  const [expandedCheck, setExpandedCheck] = useState<string | null>(null)
  const [decided, setDecided] = useState<"approved" | "rejected" | null>(null)

  return (
    <div className="mt-5">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h2 className="text-lg font-bold text-foreground">Final Assessment</h2>
          <p className="text-xs text-muted-foreground mt-0.5">Merchant ID: {data.merchantId} ({data.merchantName})</p>
        </div>
        <div className="flex items-center gap-2">
          <div className={cn("inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold",
            data.verdict === "Suspicious" ? "bg-[#fff7ed] border-[#fed7aa] text-[#ea580c]" :
            (data.verdict === "Normal" || data.verdict === "Legitimate") ? "bg-[#f0fdf4] border-[#bbf7d0] text-[#059669]" :
            "bg-secondary border-border text-muted-foreground")}>
            <AlertTriangle className="size-3" />
            <span>{data.verdict}</span>
            <span className="ml-1 font-mono opacity-70">Risk Score: {data.riskScore}</span>
          </div>
          <button className="size-7 rounded-md border border-border flex items-center justify-center hover:bg-secondary transition-colors">
            <Download className="size-3.5 text-muted-foreground" />
          </button>
        </div>
      </div>

      <div className="flex border-b border-border mb-4">
        {(["Overview", "Agent Results", "Detailed Checks"] as const).map((t, i) => {
          const ids = ["overview", "agents", "detailed"] as const
          return (
            <button key={t} onClick={() => setSubTab(ids[i])} className={cn("px-4 py-2 text-xs font-medium border-b-2 transition-all -mb-px whitespace-nowrap",
              subTab === ids[i] ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground")}>{t}</button>
          )
        })}
      </div>

      {subTab === "overview" && (
        <div className="flex flex-col gap-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-foreground">Merchant Overview</h3>
              <div className="flex gap-1.5">
                <button className="size-6 rounded border border-border flex items-center justify-center hover:bg-secondary transition-colors"><FileText className="size-3 text-muted-foreground" /></button>
                <button className="size-6 rounded border border-border flex items-center justify-center hover:bg-secondary transition-colors"><Download className="size-3 text-muted-foreground" /></button>
              </div>
            </div>
            <div className="bg-secondary/40 border border-border rounded-lg px-4 py-3">
              <p className="text-xs text-muted-foreground leading-relaxed">{data.merchantOverview}</p>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-2">Execution Metrics</h3>
            <div className="bg-secondary/40 border border-border rounded-lg px-4 py-3 inline-block min-w-[120px]">
              <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1">Pages Scraped</div>
              <div className="text-xl font-bold text-foreground font-mono">{data.pagesScraped}</div>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-2">Case Indicators</h3>
            <div className="flex flex-col gap-1.5">
              {data.caseIndicators.map((ind, i) => (
                <div key={i} className={cn("flex items-start gap-2.5 px-3 py-2.5 rounded-r-md border-l-[3px] text-xs text-foreground bg-card border border-l-0 border-border",
                  ind.ok ? "border-l-success" : "border-l-danger")}>
                  <span className="leading-relaxed flex-1">{ind.text}</span>
                  <ExternalLink className="size-3 text-muted-foreground/50 flex-shrink-0 mt-0.5 cursor-pointer hover:text-primary transition-colors" />
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-2">Conclusion</h3>
            <div className="bg-secondary/40 border border-border rounded-lg px-4 py-3">
              <p className="text-xs text-muted-foreground leading-relaxed">{data.conclusion}</p>
            </div>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-border">
            <span className="text-xs text-muted-foreground">Ready to make a decision?</span>
            {decided ? (
              <div className={cn("inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold",
                decided === "approved" ? "bg-success-bg text-success border border-success/20" : "bg-danger-bg text-danger border border-danger/20")}>
                {decided === "approved" ? <CheckCircle className="size-4" /> : <XCircle className="size-4" />}
                {decided === "approved" ? "Application Approved" : "Application Rejected"}
              </div>
            ) : (
              <div className="flex gap-2.5">
                <button onClick={() => setDecided("rejected")} className="inline-flex items-center gap-1.5 px-4 py-1.5 border border-danger text-danger rounded-lg text-xs font-semibold hover:bg-danger-bg transition-colors">
                  <XCircle className="size-3.5" />Reject
                </button>
                <button onClick={() => setDecided("approved")} className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-semibold hover:bg-primary/90 transition-colors">
                  <CheckCircle className="size-3.5" />Approve
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {subTab === "agents" && (
        <div className="rounded-lg border border-border overflow-hidden">
          <table className="w-full">
            <thead>
              <tr style={{ background: "#1e5fd4" }}>
                <th className="px-3 py-2.5 text-left text-[10px] font-bold text-white uppercase tracking-wide w-10">No.</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-bold text-white uppercase tracking-wide">Analysis Agent</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-bold text-white uppercase tracking-wide w-32">Status</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-bold text-white uppercase tracking-wide">Outcome Summary</th>
              </tr>
            </thead>
            <tbody>
              {data.agentResults.map((agent, i) => (
                <tr key={i} className="border-b border-border last:border-b-0 hover:bg-secondary/20 transition-colors">
                  <td className="px-3 py-3 text-xs font-mono text-muted-foreground align-top">{agent.no}</td>
                  <td className="px-3 py-3 align-top"><span className="text-xs font-medium text-primary hover:underline cursor-pointer">{agent.name}</span></td>
                  <td className="px-3 py-3 align-top"><VerdictBadge verdict={agent.status} size="sm" /></td>
                  <td className="px-3 py-3 align-top">
                    <div className="flex flex-col gap-1">
                      {agent.outcomes.map((o, j) => (
                        <div key={j} className="flex items-start gap-1.5 text-xs text-muted-foreground">
                          {o.ok ? <CheckCircle className="size-3 text-success flex-shrink-0 mt-0.5" /> : <XCircle className="size-3 text-danger flex-shrink-0 mt-0.5" />}
                          {o.text}
                        </div>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {subTab === "detailed" && (
        <div className="grid grid-cols-[240px_1fr] gap-4 min-h-[360px]">
          <div className="border border-border rounded-lg overflow-hidden">
            <div className="px-3 py-2 bg-secondary/50 border-b border-border">
              <span className="text-[9.5px] font-bold text-muted-foreground uppercase tracking-wider">Analysis Agents</span>
            </div>
            <div className="divide-y divide-border">
              {data.agentDetails.map((agent, i) => (
                <button key={i} onClick={() => setSelectedAgent(i)} className={cn("w-full text-left px-3 py-2.5 transition-all hover:bg-secondary/50",
                  selectedAgent === i ? "bg-info-bg border-l-2 border-l-primary" : "border-l-2 border-l-transparent")}>
                  <div className={cn("text-xs font-medium leading-snug", selectedAgent === i ? "text-primary" : "text-foreground")}>{agent.name}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">{agent.checkCount} check{agent.checkCount !== 1 ? "s" : ""}</div>
                </button>
              ))}
            </div>
          </div>
          <div className="border border-border rounded-lg overflow-hidden">
            <div className="px-4 py-3 border-b border-border bg-secondary/30">
              <h4 className="text-sm font-semibold text-foreground">{data.agentDetails[selectedAgent]?.name}</h4>
            </div>
            <div className="divide-y divide-border">
              {data.agentDetails[selectedAgent]?.checks.map((chk, i) => {
                const key = `${selectedAgent}-${i}`
                const open = expandedCheck === key
                return (
                  <div key={i}>
                    <button onClick={() => setExpandedCheck(open ? null : key)} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-secondary/30 transition-colors text-left">
                      <ChevronRight className={cn("size-3.5 text-muted-foreground flex-shrink-0 transition-transform", open && "rotate-90")} />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-foreground">{chk.name}</div>
                        <div className="text-[10.5px] text-muted-foreground mt-0.5 leading-relaxed">{chk.description}</div>
                      </div>
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ProfileTab({ data }: { data: OnboardingCase }) {
  return (
    <div className="flex flex-col gap-5">
      <InfoGrid items={[
        [
          { label: "Alert ID", value: <span className="font-mono text-primary">{data.alertId}</span> },
          { label: "Merchant ID", value: <span className="font-mono">{data.merchantId}</span> },
          { label: "Registered Name", value: data.registeredName },
          { label: "Business Name", value: data.businessName },
        ],
        [
          { label: "Merchant Type", value: data.merchantType },
          { label: "Org Type", value: data.orgType },
          { label: "State", value: data.state },
          { label: "Merchant Website", value: <a href={data.website} className="text-primary hover:underline text-xs" target="_blank" rel="noopener noreferrer">{data.website}</a> },
        ],
        [
          { label: "Merchant App Link", value: data.merchantAppLink },
          { label: "MCC", value: <span className="text-primary font-mono">{data.mcc}</span> },
          { label: "Address", value: data.address },
          { label: "Username", value: data.username },
        ],
        [
          { label: "Password", value: data.password },
          { label: "", value: "" },
          { label: "", value: "" },
          { label: "", value: "" },
        ],
      ]} />
      <div className="flex justify-end">
        <button className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary text-primary-foreground rounded-md text-xs font-semibold hover:bg-primary/90 transition-all">
          <RefreshCw className="size-3.5" />Re-run Investigation
        </button>
      </div>
      <FinalAssessment data={data} />
    </div>
  )
}

function ExtractedDetailsTab({ data }: { data: OnboardingCase }) {
  const [productPage, setProductPage] = useState(1)
  const perPage = 10
  const totalPages = Math.ceil(data.products.length / perPage)
  const pagedProducts = data.products.slice((productPage - 1) * perPage, productPage * perPage)

  return (
    <div className="flex flex-col gap-5">
      <div className="border border-border rounded-lg overflow-hidden">
        <div className="px-4 py-2.5 bg-secondary/40 border-b border-border">
          <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Login Check</span>
        </div>
        <div className="px-4 py-3.5">
          <div className="flex items-center gap-2 mb-2.5">
            {!data.loginRequired && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success-bg border border-success/20 text-success text-[11px] font-semibold"><span className="size-1.5 rounded-full bg-success" />No Login Required</span>}
            {data.loginSkippable && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success-bg border border-success/20 text-success text-[11px] font-semibold"><span className="size-1.5 rounded-full bg-success" />Login Skippable</span>}
            {data.loginRequired && !data.loginSkippable && <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-warning-bg border border-warning/20 text-warning text-[11px] font-semibold"><span className="size-1.5 rounded-full bg-warning" />Login Required</span>}
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">{data.loginDescription}</p>
        </div>
      </div>

      <div className="border border-border rounded-lg overflow-hidden">
        <div className="px-4 py-2.5 bg-secondary/40 border-b border-border">
          <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Business Details</span>
        </div>
        <div className="p-4 grid grid-cols-2 gap-x-8 gap-y-3.5">
          <div><div className="text-[9.5px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">Business Name</div><div className="text-xs font-semibold text-foreground">{data.extractedBusinessName}</div></div>
          <div><div className="text-[9.5px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">Legal Name</div><div className="text-xs font-semibold text-foreground">{data.extractedLegalName}</div></div>
          <div><div className="text-[9.5px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">Address</div><div className="text-xs font-medium text-foreground">{data.extractedAddress}</div></div>
          <div><div className="text-[9.5px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">Contact</div><div className="text-xs font-medium text-foreground">{data.extractedContact}</div></div>
          <div><div className="text-[9.5px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">Email</div><div className="text-xs font-medium text-primary">{data.extractedEmail}</div></div>
          <div>
            <div className="text-[9.5px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">Policy Links</div>
            <div className="flex flex-wrap gap-1.5">
              {data.policyLinks.map(link => <span key={link} className="inline-flex items-center px-2 py-0.5 bg-secondary border border-border rounded text-[10.5px] font-medium text-foreground hover:border-primary hover:text-primary cursor-pointer transition-colors">{link}</span>)}
            </div>
          </div>
        </div>
      </div>

      <div className="border border-border rounded-lg overflow-hidden">
        <div className="px-4 py-2.5 bg-secondary/40 border-b border-border">
          <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Products ({data.products.length})</span>
        </div>
        {data.products.length === 0 ? (
          <div className="px-4 py-6 text-xs text-muted-foreground text-center">No products found.</div>
        ) : (
          <>
            <table className="w-full">
              <thead>
                <tr className="bg-secondary/30 border-b border-border">
                  <th className="px-4 py-2.5 text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wide w-10">#</th>
                  <th className="px-4 py-2.5 text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Product Name</th>
                  <th className="px-4 py-2.5 text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wide w-28">Price</th>
                  <th className="px-4 py-2.5 text-left text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">URL</th>
                </tr>
              </thead>
              <tbody>
                {pagedProducts.map((product, i) => (
                  <tr key={i} className="border-b border-border last:border-b-0 hover:bg-secondary/20 transition-colors">
                    <td className="px-4 py-2.5 text-xs text-muted-foreground">{(productPage - 1) * perPage + i + 1}</td>
                    <td className="px-4 py-2.5 text-xs text-foreground">{product.name}</td>
                    <td className="px-4 py-2.5 text-xs font-mono text-foreground">{product.price}</td>
                    <td className="px-4 py-2.5"><a href={product.url} target="_blank" rel="noopener noreferrer" className="text-[10.5px] text-primary hover:underline truncate block max-w-[320px]">{product.url}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-4 py-2.5 border-t border-border bg-secondary/20">
                <span className="text-[10.5px] text-muted-foreground">{(productPage - 1) * perPage + 1}–{Math.min(productPage * perPage, data.products.length)} of {data.products.length}</span>
                <div className="flex gap-1.5">
                  <button onClick={() => setProductPage(p => Math.max(1, p - 1))} disabled={productPage === 1} className="px-2.5 py-1 text-xs border border-border rounded hover:bg-secondary disabled:opacity-40 disabled:cursor-not-allowed transition-colors">← Prev</button>
                  <button onClick={() => setProductPage(p => Math.min(totalPages, p + 1))} disabled={productPage === totalPages} className="px-2.5 py-1 text-xs border border-border rounded hover:bg-secondary disabled:opacity-40 disabled:cursor-not-allowed transition-colors">Next →</button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <div className="flex justify-end">
        <button className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary text-primary-foreground rounded-md text-xs font-semibold hover:bg-primary/90 transition-all"><RefreshCw className="size-3.5" />Re-run Investigation</button>
      </div>
      <FinalAssessment data={data} />
    </div>
  )
}

const DETAIL_TABS = ["Profile", "Extracted Details"] as const
type DetailTab = typeof DETAIL_TABS[number]

function OnboardingCaseDetail({ data, onBack }: { data: OnboardingCase; onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<DetailTab>("Profile")
  return (
    <div className="flex flex-col" style={{ height: "calc(100vh - 52px)" }}>
      <div className="flex-shrink-0 bg-card border-b border-border px-5 py-3 flex items-center gap-4">
        <button onClick={onBack} className="inline-flex items-center gap-1 px-3 py-1.5 border border-border rounded-full text-xs font-medium text-muted-foreground hover:text-foreground hover:border-primary hover:bg-info-bg transition-all flex-shrink-0">
          <ChevronLeft className="size-3.5" />Back
        </button>
        <span className="text-lg font-bold text-foreground font-mono">{data.merchantId}</span>
        <div className="flex items-center gap-2 ml-1">
          {DETAIL_TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={cn("px-4 py-1.5 rounded-full text-xs font-semibold transition-all border",
                activeTab === tab
                  ? "bg-primary text-primary-foreground border-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary border-border"
              )}>
              {tab}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto min-h-0 bg-background px-6 py-5 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb]:rounded-full">
        {activeTab === "Profile" && <ProfileTab data={data} />}
        {activeTab === "Extracted Details" && <ExtractedDetailsTab data={data} />}
      </div>
    </div>
  )
}

function DashboardSegment() {
  const [caseTab, setCaseTab] = useState("All")
  return (
    <>
      <Banner icon={UserPlus} title="Merchant Onboarding Analytics" subtitle="KYC/KYB verification and compliance monitoring" gradient="bg-brand" />
      <Content>
        <div className="grid grid-cols-[220px_1fr_1.3fr] gap-3.5 items-start">
          <div className="bg-card border border-border rounded-xl p-4 shadow-sm flex flex-col">
            <div className="size-10 rounded-xl bg-info-bg flex items-center justify-center mb-3"><FileText className="size-[22px] text-primary" /></div>
            <div className="text-[11.5px] text-muted-foreground font-medium mb-1">Applications Received</div>
            <div className="text-[32px] font-semibold font-mono text-primary tracking-tight leading-none">1,247</div>
            <div className="flex items-center mt-2 text-[11px]"><span className="bg-danger-bg text-danger px-1.5 py-0.5 rounded font-mono font-medium text-[10.5px]">↑ 4%</span><span className="text-muted-foreground/70 ml-1.5">vs last period</span></div>
            <div className="mt-3.5"><Sparkline /></div>
            <div className="mt-3.5 pt-3.5 border-t border-border-secondary grid grid-cols-[1fr_auto_1fr_auto_1fr]">
              <div className="flex flex-col items-center gap-0.5"><span className="text-sm font-semibold font-mono text-success">720</span><span className="text-[10.5px] text-muted-foreground/70">Approved</span></div>
              <div className="w-px bg-border-secondary mx-0.5" />
              <div className="flex flex-col items-center gap-0.5"><span className="text-sm font-semibold font-mono text-warning">400</span><span className="text-[10.5px] text-muted-foreground/70">Pending</span></div>
              <div className="w-px bg-border-secondary mx-0.5" />
              <div className="flex flex-col items-center gap-0.5"><span className="text-sm font-semibold font-mono text-muted-foreground">127</span><span className="text-[10.5px] text-muted-foreground/70">Rejected</span></div>
            </div>
          </div>
          <DashboardCard title="Application Breakdown" subtitle="By status type" action={<Select options={[{ label: "Weekly", value: "Weekly" }]} value="Weekly" onChange={() => {}} className="h-7 text-[11.5px]" />} noPadding>
            <DataTable>
              <TableHeader><th>Status</th><th>Number</th><th>% of Total</th><th>Trend</th></TableHeader>
              <TableBody>
                {[{ label: "Approved", n: 720, pct: 57.7, color: "bg-success", trend: "↑ 5%", trendCls: "bg-success-bg text-success" }, { label: "Pending Review", n: 400, pct: 32.1, color: "bg-warning", trend: "→ 0%", trendCls: "bg-warning-bg text-warning" }, { label: "Rejected", n: 127, pct: 10.2, color: "bg-danger", trend: "↓ 2%", trendCls: "bg-success-bg text-success" }].map(row => (
                  <tr key={row.label}>
                    <td><div className="flex items-center gap-1.5"><span className={`size-2 rounded-sm ${row.color}`} /><CellName>{row.label}</CellName></div></td>
                    <td><span className="font-mono text-[12.5px] font-semibold text-foreground">{row.n}</span></td>
                    <td><div className="flex items-center gap-1.5"><div className="flex-1 h-[3px] bg-border rounded overflow-hidden"><div className={`h-full ${row.color} rounded`} style={{ width: `${row.pct}%` }} /></div><span className="font-mono text-[11px] text-muted-foreground/70 w-8">{row.pct}%</span></div></td>
                    <td><span className={`${row.trendCls} px-1.5 py-0.5 rounded font-mono font-medium text-[10px]`}>{row.trend}</span></td>
                  </tr>
                ))}
              </TableBody>
            </DataTable>
            <div className="flex gap-2.5 px-4 py-2.5 border-t border-border-secondary">
              <ChartLegend items={[{ color: "#28A745", label: "Approved" }, { color: "#F59E0B", label: "Pending" }, { color: "#DC2626", label: "Rejected" }]} />
            </div>
          </DashboardCard>
          <DashboardCard title="Trend Analysis" subtitle="Day on Day Application Analysis" action={<Select options={[{ label: "Weekly", value: "Weekly" }]} value="Weekly" onChange={() => {}} className="h-7 text-[11.5px]" />} noPadding>
            <TrendChart />
            <div className="flex items-center justify-between px-4 pb-3 text-[11px] text-muted-foreground/70 font-mono">
              <ChartLegend items={[{ color: "#0038C1", label: "Applications" }, { color: "#28A745", label: "Approved" }, { color: "#DC2626", label: "Rejected" }]} />
              <span>Mon — Sun</span>
            </div>
          </DashboardCard>
        </div>
        <div className="grid grid-cols-3 gap-3.5">
          <DashboardCard title="Top 5 Agents" subtitle="Applications processed by agent" action={<Select options={[{ label: "Weekly", value: "Weekly" }]} value="Weekly" onChange={() => {}} className="h-7 text-[11.5px]" />}>
            <div className="flex flex-col gap-2.5">
              <HorizontalBar label="Agent A" value={100} color="#0038C1" displayValue="45" />
              <HorizontalBar label="Agent B" value={84} color="#2253d4" displayValue="38" />
              <HorizontalBar label="Agent C" value={71} color="#3b6ee8" displayValue="32" />
              <HorizontalBar label="Agent D" value={62} color="#5b9bff" displayValue="28" />
              <HorizontalBar label="Agent E" value={49} color="#7aadff" displayValue="22" />
            </div>
          </DashboardCard>
          <DashboardCard title="Applications by Industry" subtitle="Industry distribution" action={<Select options={[{ label: "Weekly", value: "Weekly" }]} value="Weekly" onChange={() => {}} className="h-7 text-[11.5px]" />}>
            <div className="flex flex-col gap-2.5">
              <HorizontalBar label="E-commerce" value={92} color="#FFA500" displayValue="148" />
              <HorizontalBar label="Financial Services" value={68} color="#FFB733" displayValue="109" />
              <HorizontalBar label="Retail" value={51} color="#FFC966" displayValue="82" />
              <HorizontalBar label="Technology" value={35} color="#FFD999" displayValue="56" />
              <HorizontalBar label="Healthcare" value={22} color="#ffe8bb" displayValue="35" />
            </div>
          </DashboardCard>
          <DashboardCard title="Risk Distribution" subtitle="By risk category" action={<Select options={[{ label: "Weekly", value: "Weekly" }]} value="Weekly" onChange={() => {}} className="h-7 text-[11.5px]" />}>
            <div className="flex flex-col gap-2.5">
              <HorizontalBar label="Low Risk" value={65} color="#28A745" displayValue="324" />
              <HorizontalBar label="Medium Risk" value={45} color="#F59E0B" displayValue="225" />
              <HorizontalBar label="High Risk" value={18} color="#DC2626" displayValue="89" />
              <HorizontalBar label="Critical" value={8} color="#9f1239" displayValue="38" />
              <HorizontalBar label="Pending" value={14} color="#6b7280" displayValue="71" />
            </div>
          </DashboardCard>
        </div>
        <div className="grid grid-cols-[340px_1fr] gap-3.5 items-start">
          <DashboardCard title="Approval Rate by HITL" subtitle="Approved vs Not Approved" action={<Select options={[{ label: "Weekly", value: "Weekly" }]} value="Weekly" onChange={() => {}} className="h-7 text-[11.5px]" />}>
            <div className="flex items-center gap-7">
              <DonutChart value={78} color="#28A745" size={100} label="78%" sublabel="approved" />
              <div className="flex flex-col gap-3.5 flex-1">
                {[{ label: "Approved", pct: "78%", w: "78%", tc: "text-success", bc: "bg-success" }, { label: "Not Approved", pct: "22%", w: "22%", tc: "text-danger", bc: "bg-danger" }].map(i => (
                  <div key={i.label} className="flex flex-col gap-1">
                    <div className="flex justify-between items-center"><div className="flex items-center gap-1.5"><div className={`size-2.5 rounded-full ${i.bc}`} /><span className="text-xs text-muted-foreground">{i.label}</span></div><span className={`text-sm font-semibold font-mono ${i.tc}`}>{i.pct}</span></div>
                    <div className="h-1 bg-border rounded overflow-hidden"><div className={`h-full ${i.bc} rounded`} style={{ width: i.w }} /></div>
                  </div>
                ))}
              </div>
            </div>
          </DashboardCard>
          <DashboardCard title="Onboarding Case Queue" subtitle="Live · sorted by risk" action={<div className="flex gap-1.5"><RowButton>Filter</RowButton><RowButton>Export</RowButton></div>} noPadding>
            <Tabs tabs={[{ label: "All", count: 1247 }, { label: "Approved", count: 720 }, { label: "Pending", count: 400 }, { label: "Rejected", count: 127 }]} value={caseTab} onChange={setCaseTab} />
            <DataTable>
              <TableHeader><th>Case ID</th><th>Merchant</th><th>Category</th><th>Risk</th><th>Status</th><th>Agent</th><th>Time</th><th></th></TableHeader>
              <TableBody>
                {ONBOARDING_CASES.map(row => (
                  <tr key={row.id}>
                    <td><CellId>{row.id}</CellId></td>
                    <td><CellName>{row.merchantName}</CellName></td>
                    <td><CellType>{row.merchantType}</CellType></td>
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
        </div>
      </Content>
    </>
  )
}

function CasesSegment({ onAddCase, onCaseClick }: { onAddCase: () => void; onCaseClick: (id: string) => void }) {
  const [caseTab, setCaseTab] = useState("All")
  const [search, setSearch] = useState("")
  const filtered = ONBOARDING_CASES.filter(c =>
    c.merchantName.toLowerCase().includes(search.toLowerCase()) ||
    c.id.toLowerCase().includes(search.toLowerCase()) ||
    c.merchantId.toLowerCase().includes(search.toLowerCase())
  )
  return (
    <Content>
      <DashboardCard title="All Applications" subtitle="Click any row to open full merchant detail"
        action={
          <div className="flex items-center gap-2">
            <input type="text" placeholder="Search by name or ID…" value={search} onChange={e => setSearch(e.target.value)} className="h-8 px-3 text-sm bg-secondary border border-border rounded-lg outline-none focus:border-primary w-56" />
            <RowButton>Filter</RowButton>
            <RowButton>Export</RowButton>
            <button onClick={onAddCase} className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-semibold hover:bg-primary/90 transition-colors">
              <Plus className="size-3.5" />New Application
            </button>
          </div>
        }
        noPadding>
        <Tabs
          tabs={[
            { label: "All", count: ONBOARDING_CASES.length },
            { label: "Open", count: ONBOARDING_CASES.filter(c => c.status === "open").length },
            { label: "In Progress", count: ONBOARDING_CASES.filter(c => c.status === "progress").length },
            { label: "Escalated", count: ONBOARDING_CASES.filter(c => c.status === "escalated").length },
            { label: "Approved", count: ONBOARDING_CASES.filter(c => c.status === "done").length },
          ]}
          value={caseTab}
          onChange={setCaseTab}
        />
        <DataTable>
          <TableHeader>
            <th>Case ID</th><th>Merchant ID</th><th>Merchant Name</th><th>Type</th>
            <th>State</th><th>MCC</th><th>Risk</th><th>Verdict</th>
            <th>Status</th><th>Assigned</th><th>Time</th><th></th>
          </TableHeader>
          <TableBody>
            {filtered.map(row => (
              <tr key={row.id} onClick={() => onCaseClick(row.id)} className="cursor-pointer">
                <td><CellId>{row.id}</CellId></td>
                <td><span className="font-mono text-xs text-muted-foreground">{row.merchantId}</span></td>
                <td><CellName>{row.merchantName}</CellName></td>
                <td><CellType>{row.merchantType}</CellType></td>
                <td><CellType>{row.state}</CellType></td>
                <td><span className="font-mono text-xs text-primary">{row.mcc}</span></td>
                <td><RiskBadge level={row.risk >= 80 ? "high" : row.risk >= 50 ? "medium" : "low"} score={row.risk} /></td>
                <td><VerdictBadge verdict={row.verdict} size="sm" /></td>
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

const alertsOverTimeData = Array.from({ length: 24 }, (_, i) => ({ hour: `${i.toString().padStart(2, "0")}:00`, value: Math.floor(Math.random() * 30) + 5 }))

function MonitoringSegment({ period, setPeriod }: { period: string; setPeriod: (p: string) => void }) {
  const { title, subtitle } = getMonitoringTitle("onboarding")
  return (
    <Monitoring title={title} subtitle={subtitle} period={period} setPeriod={setPeriod}
      kpis={getMonitoringKPIs("onboarding")}
      alertsData={alertsOverTimeData.map(d => ({ hour: d.hour, value: d.value }))}
      showDistribution={true}
      distributionData={[{ label: "Approved", value: 42, color: "var(--success)" }, { label: "Pending Review", value: 18, color: "var(--warning)" }, { label: "Rejected", value: 8, color: "var(--danger)" }]}
      showThresholds={true}
      thresholds={[{ name: "Daily Application Limit", current: 68, threshold: 100, status: "ok" }, { name: "KYC Queue", current: 18, threshold: 50, status: "ok" }, { name: "Processing Time SLA", current: 1.5, threshold: 2, status: "ok" }]}
    />
  )
}

function ConfigurationSegment() {
  return (
    <Content>
      <Configuration title="Configuration" subtitle="Manage onboarding verification settings and thresholds"
        agents={getDefaultAgents("onboarding")} validationRules={getDefaultValidationRules("onboarding")}
        toggleSettings={getDefaultToggleSettings("onboarding")} onSave={data => console.log("Saved:", data)} />
    </Content>
  )
}

export default function MerchantOnboardingPage() {
  const [activeTab, setActiveTab] = useState(mainTabs[0])
  const [period, setPeriod] = useState("Last 7 Days")
  const [showAddCaseModal, setShowAddCaseModal] = useState(false)
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null)

  if (selectedCaseId) {
    const caseData = ONBOARDING_CASES.find(c => c.id === selectedCaseId) ?? ONBOARDING_CASES[0]
    return (
      <DashboardLayout>
        <Topbar title="Merchant Onboarding" subtitle={`Case: ${caseData.merchantId} · ${caseData.merchantName}`} />
        <OnboardingCaseDetail data={caseData} onBack={() => setSelectedCaseId(null)} />
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <Topbar
        title="Merchant Onboarding"
        tabs={mainTabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      >
        <Select options={[{ label: "Today", value: "Today" }, { label: "Last 7 Days", value: "Last 7 Days" }, { label: "Last 30 Days", value: "Last 30 Days" }]} value={period} onChange={setPeriod} />
        <button className="p-1.5 rounded-lg hover:bg-secondary transition-colors relative">
          <Settings className="size-4 text-muted-foreground" />
          <span className="absolute -top-0.5 -right-0.5 size-3.5 bg-danger text-[9px] text-white rounded-full flex items-center justify-center font-medium">2</span>
        </button>
        {activeTab === "Cases" && (
          <button onClick={() => setShowAddCaseModal(true)}
            className="inline-flex items-center gap-1.5 px-3 h-7 bg-primary text-primary-foreground rounded-md text-xs font-medium hover:bg-primary/90 transition-colors">
            <Plus className="size-3" />New Application
          </button>
        )}
      </Topbar>
      {activeTab === "Dashboard" && <DashboardSegment />}
      {activeTab === "Cases" && <CasesSegment onAddCase={() => setShowAddCaseModal(true)} onCaseClick={id => setSelectedCaseId(id)} />}
      {activeTab === "Monitoring" && <MonitoringSegment period={period} setPeriod={setPeriod} />}
      {activeTab === "Configuration" && <ConfigurationSegment />}
      <AddCaseModal isOpen={showAddCaseModal} onClose={() => setShowAddCaseModal(false)} />
    </DashboardLayout>
  )
}