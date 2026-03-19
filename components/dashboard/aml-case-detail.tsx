"use client"

import { useState } from "react"
import {
  AlertTriangle, User, ArrowLeftRight, History, FileText,
  ChevronLeft, ArrowRight, Clock, Shield, TrendingUp,
  TrendingDown, CheckCircle, XCircle, AlertCircle,
  Activity, Bot, Zap,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface AlertDetail {
  alertId: string; alertDate: string; alertType: string
  severity: "Critical" | "High" | "Medium" | "Low"; description: string
}
interface KYCProfile {
  name: string; riskRating: "Critical" | "High" | "Medium" | "Low"
  customerNumber: string; countryOfCitizenship: string; dateOfBirth: string
  incomeType: string; accountNumber?: string; accountType?: string; occupation?: string
}
interface Transaction {
  date: string; refNo: string; type: string; description: string
  currency: string; debit: number; credit: number; balance: number; counterParty: string
}
interface HistoricalAlert {
  alertId: string; investigator: string; status: string; dateClosed: string; resolutionNotes: string
}
interface RMNote {
  noteId: string; date: string; author: string; note: string
}
export interface AMLCaseData {
  caseId: string; accountNumber: string; alertId: string; date: string; customerName: string
  alertDetail: AlertDetail; kycProfile: KYCProfile
  transactions: Transaction[]; historicalAlerts: HistoricalAlert[]; rmNotes: RMNote[]
}

function SeverityBadge({ severity, size = "md" }: { severity: AlertDetail["severity"]; size?: "sm" | "md" }) {
  const config = {
    Critical: { bg:"bg-[#fef2f2]", text:"text-[#dc2626]", border:"border-[#fecaca]", dot:"bg-[#dc2626]" },
    High:     { bg:"bg-[#fff7ed]", text:"text-[#ea580c]", border:"border-[#fed7aa]", dot:"bg-[#ea580c]" },
    Medium:   { bg:"bg-[#fffbeb]", text:"text-[#d97706]", border:"border-[#fde68a]", dot:"bg-[#d97706]" },
    Low:      { bg:"bg-[#f0fdf4]", text:"text-[#059669]", border:"border-[#bbf7d0]", dot:"bg-[#059669]" },
  }
  const c = config[severity]
  return (
    <span className={cn("inline-flex items-center gap-1 border font-semibold rounded-full", size==="sm"?"px-2 py-0.5 text-[10px]":"px-2 py-0.5 text-[11px]", c.bg, c.text, c.border)}>
      <span className={cn("rounded-full flex-shrink-0", size==="sm"?"size-1":"size-1.5", c.dot)} />
      {severity}
    </span>
  )
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[140px_1fr] gap-3 py-2 border-b border-border-secondary last:border-b-0 items-start">
      <span className="text-xs text-muted-foreground pt-0.5">{label}</span>
      <span className="text-xs font-medium text-foreground leading-relaxed">{value}</span>
    </div>
  )
}

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("bg-card border border-border rounded-lg overflow-hidden", className)}>{children}</div>
}
function CardHead({ icon: Icon, title, right, iconBg="bg-info-bg", iconColor="text-primary" }:
  { icon: React.ElementType; title: string; right?: React.ReactNode; iconBg?: string; iconColor?: string }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-secondary/30">
      <div className={cn("size-6 rounded-md flex items-center justify-center flex-shrink-0", iconBg)}>
        <Icon className={cn("size-3.5", iconColor)} />
      </div>
      <span className="text-xs font-semibold text-foreground">{title}</span>
      {right && <div className="ml-auto">{right}</div>}
    </div>
  )
}

const TABS = [
  { id: "alert",        label: "Alert Detail",     icon: AlertTriangle },
  { id: "kyc",          label: "KYC Profile",      icon: User },
  { id: "transactions", label: "Transactions",     icon: ArrowLeftRight },
  { id: "history",      label: "Historical Alerts",icon: History },
  { id: "rmnotes",      label: "RM Notes",         icon: FileText },
]

function AlertDetailTab({ data }: { data: AlertDetail }) {
  return (
    <div className="flex flex-col gap-3">
      <Card>
        <CardHead icon={AlertTriangle} title="Alert Details" iconBg="bg-warning-bg" iconColor="text-warning" />
        <div className="px-4 py-1">
          <Field label="Alert ID"    value={<span className="font-mono text-primary">{data.alertId}</span>} />
          <Field label="Alert Date"  value={data.alertDate} />
          <Field label="Alert Type"  value={<span className="font-medium">{data.alertType}</span>} />
          <Field label="Severity"    value={<SeverityBadge severity={data.severity} size="sm" />} />
          <Field label="Description" value={<span className="leading-relaxed text-muted-foreground">{data.description}</span>} />
        </div>
      </Card>
      <div className="rounded-lg border border-primary/15 bg-gradient-to-r from-primary/[0.04] to-transparent p-3.5">
        <div className="flex items-start gap-2.5">
          <div className="size-7 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Bot className="size-3.5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="text-[10px] font-bold text-primary uppercase tracking-wider">AI Risk Assessment</span>
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-primary/10 rounded text-[9px] font-bold text-primary">
                <Zap className="size-2" /> Agentic
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Multiple rapid UPI credits from unrelated counterparties within a 72-hour window is consistent with{" "}
              <strong className="text-foreground">mule recruitment via job scam typology</strong>. Student income profile and absence of contracts significantly elevates suspicion. Recommend Level 2 escalation.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function KYCProfileTab({ data }: { data: KYCProfile }) {
  const indicators = [
    { label: "PEP Match",       status: "clear",   icon: CheckCircle },
    { label: "Sanctions",       status: "clear",   icon: CheckCircle },
    { label: "Adverse Media",   status: "clear",   icon: CheckCircle },
    { label: "Income Mismatch", status: "flagged", icon: AlertCircle },
    { label: "Unusual Pattern", status: "flagged", icon: AlertCircle },
    { label: "Prior Alerts",    status: "review",  icon: XCircle },
  ]
  return (
    <div className="flex flex-col gap-3">
      <Card>
        <CardHead icon={User} title="KYC Details" />
        <div className="px-4 py-1">
          <Field label="Name"             value={data.name} />
          <Field label="Risk Rating"      value={<SeverityBadge severity={data.riskRating} size="sm" />} />
          <Field label="Customer Number"  value={<span className="font-mono">{data.customerNumber}</span>} />
          <Field label="Country"          value={data.countryOfCitizenship} />
          <Field label="Date of Birth"    value={data.dateOfBirth} />
          <Field label="Income Type"      value={data.incomeType} />
          {data.accountNumber && <Field label="Account Number" value={<span className="font-mono">{data.accountNumber}</span>} />}
          {data.accountType   && <Field label="Account Type"   value={data.accountType} />}
          {data.occupation    && <Field label="Occupation"     value={data.occupation} />}
        </div>
      </Card>
      <Card>
        <CardHead icon={Shield} title="Risk Indicators" iconBg="bg-warning-bg" iconColor="text-warning" />
        <div className="p-3 grid grid-cols-3 gap-2">
          {indicators.map((r) => (
            <div key={r.label} className={cn(
              "flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-[11px] font-medium",
              r.status==="clear"   ?"bg-success-bg border-[rgba(5,150,105,0.12)] text-success":
              r.status==="flagged" ?"bg-danger-bg border-[rgba(220,38,38,0.12)] text-danger":
                                    "bg-warning-bg border-[rgba(217,119,6,0.12)] text-warning"
            )}>
              <r.icon className="size-3 flex-shrink-0" />
              {r.label}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function TransactionDetailsTab({ data }: { data: Transaction[] }) {
  const totalDebit  = data.reduce((s, t) => s + t.debit, 0)
  const totalCredit = data.reduce((s, t) => s + t.credit, 0)
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-3 gap-2.5">
        {[
          { label:"Total Credits", value:`₹${totalCredit.toLocaleString()}`, icon:TrendingUp,   color:"text-success", bg:"bg-success-bg" },
          { label:"Total Debits",  value:`₹${totalDebit.toLocaleString()}`,  icon:TrendingDown, color:"text-danger",  bg:"bg-danger-bg" },
          { label:"Transactions",  value:String(data.length),                icon:Activity,     color:"text-primary", bg:"bg-info-bg" },
        ].map((s) => (
          <div key={s.label} className="bg-card border border-border rounded-lg p-3 flex items-center gap-2.5">
            <div className={cn("size-8 rounded-md flex items-center justify-center flex-shrink-0", s.bg)}>
              <s.icon className={cn("size-4", s.color)} />
            </div>
            <div>
              <div className={cn("text-base font-bold font-mono leading-none", s.color)}>{s.value}</div>
              <div className="text-[10.5px] text-muted-foreground mt-0.5">{s.label}</div>
            </div>
          </div>
        ))}
      </div>
      <Card>
        <CardHead icon={ArrowLeftRight} title="Transaction History" right={<span className="text-[10px] text-muted-foreground">{data.length} records</span>} />
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-secondary/50">
                {["Date","Ref No","Type","Description","Ccy","Debit","Credit","Balance","Counter-Party"].map(h => (
                  <th key={h} className="px-3 py-2 text-left text-[9.5px] font-semibold text-muted-foreground/70 uppercase tracking-wide whitespace-nowrap border-b border-border">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((tx, i) => (
                <tr key={tx.refNo} className={cn("border-b border-border-secondary last:border-b-0 hover:bg-secondary/30 transition-colors", i%2!==0&&"bg-secondary/[0.03]")}>
                  <td className="px-3 py-2 text-[11px] font-mono text-muted-foreground whitespace-nowrap">{tx.date}</td>
                  <td className="px-3 py-2 text-[11px] font-mono text-primary whitespace-nowrap">{tx.refNo}</td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    <span className={cn("inline-flex px-1.5 py-0.5 rounded text-[10px] font-semibold", tx.type.includes("Credit")?"bg-success-bg text-success":"bg-danger-bg text-danger")}>{tx.type}</span>
                  </td>
                  <td className="px-3 py-2 text-[11px] text-foreground" style={{maxWidth:180}}><span className="block truncate">{tx.description}</span></td>
                  <td className="px-3 py-2 text-[11px] text-muted-foreground">{tx.currency}</td>
                  <td className="px-3 py-2 text-[11px] font-mono font-semibold text-danger whitespace-nowrap">{tx.debit>0?tx.debit.toLocaleString():<span className="text-muted-foreground/30">—</span>}</td>
                  <td className="px-3 py-2 text-[11px] font-mono font-semibold text-success whitespace-nowrap">{tx.credit>0?tx.credit.toLocaleString():<span className="text-muted-foreground/30">—</span>}</td>
                  <td className="px-3 py-2 text-[11px] font-mono font-semibold text-foreground whitespace-nowrap">{tx.balance.toLocaleString()}</td>
                  <td className="px-3 py-2 text-[11px] text-muted-foreground whitespace-nowrap">{tx.counterParty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

function HistoricalAlertsTab({ data }: { data: HistoricalAlert[] }) {
  return (
    <Card>
      <CardHead icon={History} title="Historical Alerts" right={<span className="text-[10px] text-muted-foreground">{data.length} records</span>} />
      {data.length===0 ? (
        <div className="flex flex-col items-center justify-center py-10 gap-1.5 text-muted-foreground">
          <History className="size-7 opacity-20" /><p className="text-xs">No historical alerts</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-secondary/50">
                {["Alert ID","Investigator","Status","Date Closed","Resolution Notes"].map(h=>(
                  <th key={h} className="px-3 py-2 text-left text-[9.5px] font-semibold text-muted-foreground/70 uppercase tracking-wide border-b border-border whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((a) => (
                <tr key={a.alertId} className="border-b border-border-secondary last:border-b-0 hover:bg-secondary/30 transition-colors">
                  <td className="px-3 py-2.5 text-[11px] font-mono text-primary whitespace-nowrap">{a.alertId}</td>
                  <td className="px-3 py-2.5 text-[11px] font-medium text-foreground whitespace-nowrap">{a.investigator}</td>
                  <td className="px-3 py-2.5 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#fef9c3] border border-[#fde047]/60 text-[#a16207] text-[10px] font-semibold">
                      <CheckCircle className="size-2.5" />{a.status}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-[11px] font-mono text-muted-foreground whitespace-nowrap">{a.dateClosed}</td>
                  <td className="px-3 py-2.5 text-[11px] text-muted-foreground leading-relaxed" style={{maxWidth:260}}>{a.resolutionNotes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  )
}

function RMNotesTab({ data }: { data: RMNote[] }) {
  return (
    <Card>
      <CardHead icon={FileText} title="Relationship Manager Notes" right={<span className="text-[10px] text-muted-foreground">{data.length} notes</span>} />
      {data.length===0 ? (
        <div className="flex flex-col items-center justify-center py-10 gap-1.5 text-muted-foreground">
          <FileText className="size-7 opacity-20" /><p className="text-xs">No notes</p>
        </div>
      ) : (
        <div className="divide-y divide-border-secondary">
          {data.map((note) => (
            <div key={note.noteId} className="px-4 py-3 hover:bg-secondary/20 transition-colors">
              <div className="flex items-start gap-2.5">
                <div className="size-7 rounded-full bg-gradient-to-br from-primary/60 to-primary flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0 mt-0.5">
                  {note.author.split("_")[0]?.[0]?.toUpperCase()??note.author[0]?.toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-foreground">{note.author.replace(/_/g," ")}</span>
                    <span className="text-[10px] font-mono text-muted-foreground">{note.date}</span>
                    <span className="ml-auto text-[9px] font-mono text-muted-foreground/50 bg-secondary px-1.5 py-0.5 rounded">{note.noteId}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{note.note}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}

export function AMLCaseDetail({ data, onBack, onInvestigate }: { data: AMLCaseData; onBack: () => void; onInvestigate?: () => void }) {
  const [activeTab, setActiveTab] = useState("alert")

  return (
    <div className="flex flex-col" style={{ height: "calc(100vh - 52px)" }}>

      {/* Case header */}
      <div className="flex-shrink-0 bg-card border-b border-border px-5 py-2.5 flex items-center gap-3">
        <button onClick={onBack} className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-border rounded-md text-xs text-muted-foreground hover:text-foreground hover:border-primary hover:bg-info-bg transition-all flex-shrink-0">
          <ChevronLeft className="size-3.5" /> Back
        </button>
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <span className="text-sm font-bold text-foreground font-mono whitespace-nowrap">{data.caseId}</span>
          <span className="text-sm font-semibold text-primary whitespace-nowrap">{data.customerName}</span>
          <SeverityBadge severity={data.alertDetail.severity} size="sm" />
        </div>
        <div className="hidden lg:flex items-center gap-3 text-[10.5px] text-muted-foreground flex-shrink-0">
          <span>Acct: <span className="font-mono text-foreground">{data.accountNumber}</span></span>
          <span className="opacity-30">|</span>
          <span>Alert: <span className="font-mono text-foreground">{data.alertId}</span></span>
          <span className="opacity-30">|</span>
          <Clock className="size-3" /><span>{data.date}</span>
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex-shrink-0 bg-card border-b border-border px-4 flex items-end gap-0">
        {TABS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id
          return (
            <button key={id} onClick={() => setActiveTab(id)} className={cn(
              "flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium border-b-2 transition-all whitespace-nowrap -mb-px",
              active ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
            )}>
              <Icon className="size-3" />{label}
            </button>
          )
        })}
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto min-h-0 bg-background px-5 py-4 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb]:rounded-full">
        <div className="max-w-4xl mx-auto">
          {activeTab === "alert"        && <AlertDetailTab        data={data.alertDetail} />}
          {activeTab === "kyc"          && <KYCProfileTab         data={data.kycProfile} />}
          {activeTab === "transactions" && <TransactionDetailsTab data={data.transactions} />}
          {activeTab === "history"      && <HistoricalAlertsTab   data={data.historicalAlerts} />}
          {activeTab === "rmnotes"      && <RMNotesTab            data={data.rmNotes} />}
        </div>
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 bg-card border-t border-border px-5 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <Shield className="size-3.5 text-primary/60" />
          <span>AML Investigation · Level 1</span>
          <span className="inline-flex items-center gap-1 ml-2 px-1.5 py-0.5 rounded bg-warning-bg text-warning text-[10px] font-semibold">
            <span className="size-1 rounded-full bg-warning animate-pulse" />In Progress
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button className="px-3 py-1.5 border border-border rounded-md text-xs text-muted-foreground hover:text-foreground hover:border-primary hover:bg-info-bg transition-all">
            Assign to Me
          </button>
          <button className="px-3 py-1.5 border border-danger/25 rounded-md text-xs text-danger hover:bg-danger-bg transition-all">
            Escalate
          </button>
          <button onClick={onInvestigate} className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-primary text-primary-foreground rounded-md text-xs font-semibold hover:bg-primary/90 transition-all">
            <Bot className="size-3.5" />Investigate<ArrowRight className="size-3" />
          </button>
        </div>
      </div>
    </div>
  )
}