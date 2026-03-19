"use client"

import { useState } from "react"
import {
  ChevronLeft, RefreshCw, Download, AlertTriangle, ExternalLink,
  ChevronRight, ChevronDown, CheckCircle, XCircle, Minus,
  Edit3, Globe, Shield, FileText, ArrowLeftRight, Package,
  Bot, AlertCircle
} from "lucide-react"
import { cn } from "@/lib/utils"

// ─── Types ────────────────────────────────────────────
type Verdict = "Suspicious" | "Normal" | "Inconclusive"

interface AgentResult {
  no: number
  name: string
  status: Verdict
  outcomes: { ok: boolean; text: string }[]
}

interface DetailedCheck {
  name: string
  description: string
  result?: string
  status?: "pass" | "fail" | "warn"
}

interface AgentDetail {
  name: string
  checkCount: number
  checks: DetailedCheck[]
}

interface CaseIndicator {
  ok: boolean
  text: string
}

export interface MerchantCaseData {
  merchantId: string
  alertId: string
  alertTimestampCreated: string
  alertTimestampUpdated: string
  reasonCategory: string
  subtype: string
  tmComment: string
  mrComment: string
  // Profile fields
  registeredName: string
  businessName: string
  merchantType: string
  orgType: string
  state: string
  merchantWebsite: string
  merchantAppLink: string
  cinFlag: string
  gstFlag: string
  companyPanFlag: string
  ownerPanFlag: string
  ownerAadharFlag: string
  mcc: string
  pgTtl: string
  ftsGmv: string; cbkGmv: string; dtsGmv: string; threeMonthsPgGmv: string
  threeMonthsPgTxnCount: string; failedCount: string; threeMonthsFailedGmv: string; roundValueCount: string
  userDroppedAmount: string; userDroppedCount: string; threeMonthsCollectGmv: string; threeMonthsCollectCount: string
  threeMonthsIntentGmv: string; threeMonthsIntentCount: string; threeMonthsPlGmv: string; threeMonthsPfGmv: string
  threeMonthsIpgCount: string; threeMonthsIpgGmv: string; threeMonthsDistinctCards: string; address: string
  // Final Assessment
  verdict: Verdict
  gmv: string
  merchantOverview: string
  pagesScraped: number
  caseIndicators: CaseIndicator[]
  conclusion: string
  userDisposition: string
  agentResults: AgentResult[]
  agentDetails: AgentDetail[]
  // Historical Transactions
  transactions: TxRow[]
  // Extracted Details
  loginRequired: boolean
  loginSkippable: boolean
  loginDescription: string
  extractedBusinessName: string
  extractedLegalName: string
  extractedAddress: string
  extractedContact: string
  extractedEmail: string
  policyLinks: string[]
  products: string[]
}

interface TxRow {
  timestamp: string; txId: string; merchantId: string; amount: number; currency: string
  status: "SUCCESS" | "USER_DROPPED" | "FAILED"; message: string
  paymentMode: string; upiRequestType: string; cardType: string; cardCountry: string
  ipgFlag: string; ipAddress: string; city: string; regionState: string
}

// ─── Sample Data ──────────────────────────────────────
export const SAMPLE_MERCHANT_CASE: MerchantCaseData = {
  merchantId: "1114704", alertId: "575683",
  alertTimestampCreated: "2025-12-05T01:02:00", alertTimestampUpdated: "2025-12-05T01:02:00",
  reasonCategory: "N/A", subtype: "merchant", tmComment: "N/A", mrComment: "N/A",
  registeredName: "DAVARIYA VAIBHAV RAJESHBHAI", businessName: "Davariya Shops",
  merchantType: "Ecommerce/Retail", orgType: "Individual", state: "Gujarat",
  merchantWebsite: "https://wtflex.in/", merchantAppLink: "None",
  cinFlag: "No", gstFlag: "No", companyPanFlag: "Yes",
  ownerPanFlag: "Yes", ownerAadharFlag: "No", mcc: "5611", pgTtl: "4",
  ftsGmv: "0", cbkGmv: "99", dtsGmv: "0", threeMonthsPgGmv: "99012",
  threeMonthsPgTxnCount: "920", failedCount: "2005", threeMonthsFailedGmv: "219751", roundValueCount: "3",
  userDroppedAmount: "191072", userDroppedCount: "1739", threeMonthsCollectGmv: "4068", threeMonthsCollectCount: "31",
  threeMonthsIntentGmv: "93952", threeMonthsIntentCount: "879", threeMonthsPlGmv: "0", threeMonthsPfGmv: "0",
  threeMonthsIpgCount: "0", threeMonthsIpgGmv: "N/A", threeMonthsDistinctCards: "4", address: "",
  verdict: "Suspicious", gmv: "99,012",
  merchantOverview: "The merchant operates under MCC 5611 (Men's and Boys' Clothing). The website is functional, aligned with ecommerce retail, and shows active social media presence. Domain age is over 4 years and security posture is clean.",
  pagesScraped: 6,
  caseIndicators: [
    { ok: true,  text: "Fraud, chargeback, dispute ratios acceptable; physical address verified with minor differences" },
    { ok: false, text: "Extracted legal name 'WHAT THE FLEX' mismatches registered name 'Davariya Shops'" },
    { ok: true,  text: "Website functional, aligned with registered business, compliant Contact Us, Privacy Policy, Shipping, Terms and Conditions, social media shows organic growth, no brand impersonation or fraud detected" },
    { ok: false, text: "Missing About Us section and refund processing timeline in refund policy" },
    { ok: true,  text: "No SKUs/products listed, no violation of banned item policies detected" },
    { ok: true,  text: "Website HTTPS with valid SSL, domain >4 years active, no VirusTotal threats, registration client transfer prohibited" },
    { ok: false, text: "87% transactions low-value surpass threshold; 2 customers performed 5 rapid attempts in 3 mins; user drop-off 55.7% high, hinting scripted tests or payment issues" },
    { ok: true,  text: "Transaction amounts reasonable for men's retail; payment link usage under 1%; payment methods normal with risk within acceptable limits; late-night transaction timing normal" },
    { ok: true,  text: "No abnormal IP behaviour detected throughout merchant's transaction history" },
    { ok: true,  text: "81.8% positive reviews highlight good service and product quality" },
    { ok: false, text: "1 fraud-related review with multiple similar allegations, six suspicious low-text 5-star reviews suggest possible manipulation, two reviews report unprofessional staff and operational issues" },
  ],
  conclusion: "Despite a functional website and stable domain/security posture, the case shows substantial risk signals: a major KYC name mismatch, suspicious transaction behaviour (rapid bursts, excessive low-value attempts, high drop-offs), and fraud allegations in reviews. These patterns collectively point toward potential misrepresentation and testing-style activity. The merchant should be treated as suspicious pending deeper KYC validation and transaction monitoring.",
  userDisposition: "Merchant Termination",
  agentResults: [
    { no:1, name:"Merchant Profile and KYC Analysis Agent", status:"Suspicious", outcomes:[
      {ok:false,text:"Extracted legal name 'WHAT THE FLEX' does not match registered name 'Davariya Shops'"},
      {ok:true, text:"Fraud, chargeback, and dispute ratios are within acceptable limits"},
      {ok:true, text:"Physical address matches verified location with minor acceptable differences"},
    ]},
    { no:2, name:"Merchant Website Analysis Agent", status:"Suspicious", outcomes:[
      {ok:false,text:"Refund policy missing a refund processing timeline."},
      {ok:false,text:"About Us section missing on the website."},
      {ok:true, text:"Website is functional and strongly aligned with registered business."},
      {ok:true, text:"Social media engagement consistent with probable organic growth."},
      {ok:true, text:"No signs of brand impersonation or fraud detected."},
      {ok:true, text:"Policies for Contact Us, Privacy Policy, Shipping, and Terms and Conditions are compliant."},
    ]},
    { no:3, name:"Merchant SKU Analysis Agent", status:"Normal", outcomes:[
      {ok:true, text:"No SKUs/products available indicating no violation of banned item policies."},
    ]},
    { no:4, name:"Merchant Website Security Analysis Agent", status:"Normal", outcomes:[
      {ok:true, text:"The website uses HTTPS with a valid SSL certificate."},
      {ok:true, text:"Domain has a long operational history of over 4 years."},
      {ok:true, text:"No malicious or suspicious domain activity detected by VirusTotal."},
      {ok:true, text:"Domain registration secured with client transfer prohibited status."},
    ]},
    { no:5, name:"Merchant Transaction Analysis Agent", status:"Suspicious", outcomes:[
      {ok:false,text:"Two customers showed rapid transaction bursts with 5 attempts in 3 minutes."},
      {ok:false,text:"86.1% of transactions were low-value, exceeding the 80% threshold."},
      {ok:false,text:"User drop-off rate is high at 55.7%, suggesting potential scripted testing or payment issues."},
      {ok:true, text:"Transaction amounts are reasonable for men's clothing retail."},
      {ok:true, text:"Payment link usage is very low, under 1%."},
      {ok:true, text:"Payment method distribution is normal and within acceptable risk levels."},
      {ok:true, text:"Transaction timing during late-night hours is within normal limits."},
    ]},
    { no:6, name:"Merchant Geolocation Analysis Agent", status:"Normal", outcomes:[
      {ok:true, text:"No abnormal IP behaviour detected throughout the merchant's transaction history"},
    ]},
    { no:7, name:"Merchant Social Media and Reviews Analysis Agent", status:"Suspicious", outcomes:[
      {ok:false,text:"Fraud/scam allegations: 1 review contains explicit fraud keywords with multiple similar allegations, indicating high risk."},
      {ok:false,text:"Six suspicious low-text 5-star reviews indicate possible manipulation."},
      {ok:false,text:"Two reviews cite unprofessional staff and operational issues."},
      {ok:true, text:"Majority of reviews (81.6%) are positive and highlight good service and product quality."},
    ]},
    { no:8, name:"Merchant App Analysis Agent", status:"Inconclusive", outcomes:[
      {ok:false,text:"No merchant app link available for analysis."},
    ]},
  ],
  agentDetails: [
    { name:"Merchant Profile and KYC Analysis Agent", checkCount:5, checks:[
      {name:"Business Vintage Check", description:"Evaluates business age/vintage using Official Registry data from pre-fetched profile"},
      {name:"Checkout Accessibility and Pricing Check", description:"Evaluates checkout accessibility, price differences, and payment aggregator presence."},
      {name:"Fraud Ratio Check", description:"Checks the ratio of fraud, chargeback and dispute transactions to the total transactions for the merchant."},
      {name:"Legal Name Check", description:"Validates the merchant's legal name"},
      {name:"Offline Presence Check", description:"Verifies the merchant's address by scraping the website and comparing with external sources"},
    ]},
    { name:"Merchant Website Analysis Agent", checkCount:5, checks:[
      {name:"About Us Check", description:"Checks if the merchant website has an About Us page with company information."},
      {name:"Contact Information Check", description:"Verifies contact details are present and accessible on the website."},
      {name:"Policy Compliance Check", description:"Reviews Privacy Policy, Terms & Conditions, Shipping, and Refund Policy for compliance."},
      {name:"Brand Impersonation Check", description:"Detects signs of brand impersonation or fraudulent content."},
      {name:"Social Media Alignment Check", description:"Validates that social media presence aligns with the registered business."},
    ]},
    { name:"Merchant SKU Analysis Agent", checkCount:1, checks:[
      {name:"Prohibited Items Check", description:"Reviews product listings to identify any banned or high-risk item categories."},
    ]},
    { name:"Merchant Website Security Analysis Agent", checkCount:3, checks:[
      {name:"SSL Certificate Validation", description:"Checks for a valid HTTPS/SSL certificate on the merchant website."},
      {name:"Domain Age and History Check", description:"Evaluates domain age and operational history using WHOIS data."},
      {name:"VirusTotal Security Scan", description:"Scans domain against VirusTotal for malicious activity or threat flags."},
    ]},
    { name:"Merchant Transaction Analysis Agent", checkCount:7, checks:[
      {name:"Low Value Transaction Check", description:"Flags merchants where a high percentage of transactions are below a value threshold."},
      {name:"Rapid Burst Detection", description:"Detects rapid repeated transaction attempts within a short time window."},
      {name:"Drop-off Rate Analysis", description:"Measures user drop-off rate to identify payment friction or scripted testing."},
      {name:"Transaction Amount Reasonableness", description:"Checks that transaction amounts align with the declared MCC category."},
      {name:"Payment Link Usage Check", description:"Reviews payment link usage frequency for abnormal patterns."},
      {name:"Payment Method Distribution Check", description:"Analyses spread across payment methods for risk indicators."},
      {name:"Late Night Transaction Check", description:"Evaluates transaction timing patterns for anomalies."},
    ]},
    { name:"Merchant Geolocation Analysis Agent", checkCount:4, checks:[
      {name:"IP Geolocation Check", description:"Validates IP addresses against expected merchant transaction locations."},
      {name:"Velocity-based IP Analysis", description:"Detects abnormal geographic velocity in transaction IP history."},
      {name:"Proxy/VPN Detection", description:"Identifies use of proxy or VPN services in transactions."},
      {name:"Location Clustering", description:"Checks for unusual clustering of transactions from specific geographic areas."},
    ]},
    { name:"Merchant Social Media and Reviews Analysis Agent", checkCount:3, checks:[
      {name:"Review Sentiment Analysis", description:"Analyses customer reviews for fraud allegations, manipulation, and sentiment patterns."},
      {name:"Star Rating Distribution Check", description:"Evaluates distribution of star ratings for signs of manipulation."},
      {name:"Social Media Engagement Check", description:"Validates organic vs. inorganic social media engagement patterns."},
    ]},
  ],
  transactions: [
    {timestamp:"09:21:00 2025-11-15",txId:"4581249198",merchantId:"1114704",amount:99, currency:"INR",status:"SUCCESS",     message:"00::TRANSACTION HAS BEEN APPROVED",                                    paymentMode:"UPI",upiRequestType:"INTENT",cardType:"N/A",cardCountry:"N/A",ipgFlag:"No",ipAddress:"152.56.3.75",   city:"Majalgaon",  regionState:"Maharashtra"},
    {timestamp:"09:21:00 2025-11-15",txId:"4581248513",merchantId:"1114704",amount:99, currency:"INR",status:"USER_DROPPED",message:"User dropped and did not complete the two factor authentication", paymentMode:"UPI",upiRequestType:"N/A",   cardType:"N/A",cardCountry:"N/A",ipgFlag:"No",ipAddress:"152.56.71.223",city:"Kulu",       regionState:"Himachal Pradesh"},
    {timestamp:"09:21:00 2025-11-15",txId:"4581248344",merchantId:"1114704",amount:99, currency:"INR",status:"SUCCESS",     message:"00::TRANSACTION HAS BEEN APPROVED",                                    paymentMode:"UPI",upiRequestType:"INTENT",cardType:"N/A",cardCountry:"N/A",ipgFlag:"No",ipAddress:"157.37.141.195",city:"Azadpur",    regionState:"Delhi"},
    {timestamp:"09:21:00 2025-11-15",txId:"4581247496",merchantId:"1114704",amount:149,currency:"INR",status:"SUCCESS",     message:"00::Transaction Success",                                             paymentMode:"UPI",upiRequestType:"INTENT",cardType:"N/A",cardCountry:"N/A",ipgFlag:"No",ipAddress:"152.59.164.149",city:"Kalimpong", regionState:"West Bengal"},
    {timestamp:"09:21:00 2025-11-15",txId:"4581247321",merchantId:"1114704",amount:99, currency:"INR",status:"USER_DROPPED",message:"User dropped and did not complete the two factor authentication", paymentMode:"UPI",upiRequestType:"INTENT",cardType:"N/A",cardCountry:"N/A",ipgFlag:"No",ipAddress:"223.237.156.221",city:"Aizawl",    regionState:"Mizoram"},
    {timestamp:"09:21:00 2025-11-15",txId:"4581247317",merchantId:"1114704",amount:99, currency:"INR",status:"USER_DROPPED",message:"User dropped and did not complete the two factor authentication", paymentMode:"UPI",upiRequestType:"INTENT",cardType:"N/A",cardCountry:"N/A",ipgFlag:"No",ipAddress:"103.215.227.106",city:"Egra",      regionState:"West Bengal"},
    {timestamp:"09:20:00 2025-11-15",txId:"4581242898",merchantId:"1114704",amount:149,currency:"INR",status:"SUCCESS",     message:"00::TRANSACTION HAS BEEN APPROVED",                                    paymentMode:"UPI",upiRequestType:"INTENT",cardType:"N/A",cardCountry:"N/A",ipgFlag:"No",ipAddress:"152.59.48.118", city:"Bhopal",     regionState:"Madhya Pradesh"},
    {timestamp:"09:19:00 2025-11-15",txId:"4581241344",merchantId:"1114704",amount:99, currency:"INR",status:"SUCCESS",     message:"00::TRANSACTION HAS BEEN APPROVED",                                    paymentMode:"UPI",upiRequestType:"INTENT",cardType:"N/A",cardCountry:"N/A",ipgFlag:"No",ipAddress:"152.58.162.215",city:"Mankur",     regionState:"West Bengal"},
    {timestamp:"09:19:00 2025-11-15",txId:"4581240490",merchantId:"1114704",amount:99, currency:"INR",status:"SUCCESS",     message:"00::TRANSACTION HAS BEEN APPROVED",                                    paymentMode:"UPI",upiRequestType:"INTENT",cardType:"N/A",cardCountry:"N/A",ipgFlag:"No",ipAddress:"112.79.24.29",  city:"Mumbai",     regionState:"Maharashtra"},
    {timestamp:"09:18:00 2025-11-15",txId:"4581237691",merchantId:"1114704",amount:99, currency:"INR",status:"FAILED",      message:"U69:::COLLECT EXPIRED",                                                paymentMode:"UPI",upiRequestType:"COLLECT",cardType:"N/A",cardCountry:"N/A",ipgFlag:"No",ipAddress:"47.15.9.35",    city:"Fatehpur",   regionState:"Uttar Pradesh"},
  ],
  loginRequired: false, loginSkippable: true,
  loginDescription: "The website displays products and allows browsing without prompting for login. There are icons for login and cart at the top, indicating that login is optional and likely only required for actions such as purchasing or accessing account-specific features.",
  extractedBusinessName: "WHAT THE FLEX", extractedLegalName: "WHAT THE FLEX",
  extractedAddress: "503A, Goregaon One Aspect, Goregaon West, Mumbai 400104",
  extractedContact: "+91 9111553117 / 8369814990 / 8369812994 (12:00pm to 8:00pm)",
  extractedEmail: "support@wtflex.in",
  policyLinks: ["About Us","Privacy Policy","Terms & Conditions","Refund Policy","Shipping Policy","Contact Us"],
  products: [],
}

// ─── Helpers ──────────────────────────────────────────
function VerdictBadge({ verdict, size = "md" }: { verdict: Verdict; size?: "sm" | "md" }) {
  const cfg = {
    Suspicious:   { bg:"bg-[#fff7ed]", text:"text-[#ea580c]", border:"border-[#fed7aa]", icon:<AlertTriangle className="size-3 flex-shrink-0" /> },
    Normal:       { bg:"bg-[#f0fdf4]", text:"text-[#059669]", border:"border-[#bbf7d0]", icon:<CheckCircle className="size-3 flex-shrink-0" /> },
    Inconclusive: { bg:"bg-[#f8fafc]", text:"text-[#64748b]", border:"border-[#e2e8f0]", icon:<Minus className="size-3 flex-shrink-0" /> },
  }
  const c = cfg[verdict]
  return (
    <span className={cn(
      "inline-flex items-center gap-1 border font-semibold rounded-full",
      size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]",
      c.bg, c.text, c.border
    )}>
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
            <div key={ci} className={cn("px-4 py-2.5 border-r border-border last:border-r-0", ri === 0 ? "" : "")}>
              <div className="text-[9.5px] font-semibold text-muted-foreground/70 uppercase tracking-wide mb-1">{cell.label}</div>
              <div className="text-xs font-semibold text-foreground">{cell.value}</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

// ─── Final Assessment (shared across tabs) ────────────
function FinalAssessment({ data }: { data: MerchantCaseData }) {
  const [subTab, setSubTab] = useState<"overview"|"agents"|"detailed">("overview")
  const [selectedAgent, setSelectedAgent] = useState(0)
  const [expandedCheck, setExpandedCheck] = useState<string|null>(null)

  return (
    <div className="mt-5">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h2 className="text-lg font-bold text-foreground">Final Assessment</h2>
          <p className="text-xs text-muted-foreground mt-0.5">Merchant ID: {data.merchantId}({data.businessName})</p>
          <p className="text-xs text-muted-foreground">GMV (in INR): {data.gmv}</p>
        </div>
        <div className="flex items-center gap-2">
          <VerdictBadge verdict={data.verdict} />
          <button className="size-7 rounded-md border border-border flex items-center justify-center hover:bg-secondary transition-colors">
            <Download className="size-3.5 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Sub-tab bar */}
      <div className="flex border-b border-border mb-4 gap-0">
        {(["Overview","Agent Results","Detailed Checks"] as const).map((t, i) => {
          const ids = ["overview","agents","detailed"] as const
          return (
            <button key={t} onClick={() => setSubTab(ids[i])} className={cn(
              "px-4 py-2 text-xs font-medium border-b-2 transition-all -mb-px whitespace-nowrap",
              subTab === ids[i] ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
            )}>{t}</button>
          )
        })}
      </div>

      {/* OVERVIEW */}
      {subTab === "overview" && (
        <div className="flex flex-col gap-4">
          {/* Merchant Overview */}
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

          {/* Execution Metrics */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-2">Execution Metrics</h3>
            <div className="bg-secondary/40 border border-border rounded-lg px-4 py-3 inline-block">
              <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1">Pages Scraped</div>
              <div className="text-xl font-bold text-foreground font-mono">{data.pagesScraped}</div>
            </div>
          </div>

          {/* Case Indicators */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-2">Case Indicators</h3>
            <div className="flex flex-col gap-1.5">
              {data.caseIndicators.map((ind, i) => (
                <div key={i} className={cn(
                  "flex items-start gap-2.5 px-3 py-2.5 rounded-r-md border-l-[3px] text-xs text-foreground bg-card border border-l-0 border-border",
                  ind.ok ? "border-l-success" : "border-l-danger"
                )}>
                  <span className="leading-relaxed flex-1">{ind.text}</span>
                  <ExternalLink className="size-3 text-muted-foreground/50 flex-shrink-0 mt-0.5" />
                </div>
              ))}
            </div>
          </div>

          {/* Conclusion */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-2">Conclusion</h3>
            <div className="bg-secondary/40 border border-border rounded-lg px-4 py-3">
              <p className="text-xs text-muted-foreground leading-relaxed">{data.conclusion}</p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-1 border-t border-border">
            <button className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
              <Edit3 className="size-3.5 text-primary" />
              Want to edit feedback?
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-1.5 bg-danger text-white rounded-md text-xs font-semibold hover:bg-danger/90 transition-colors">
              User Disposition: {data.userDisposition}
            </button>
          </div>
        </div>
      )}

      {/* AGENT RESULTS */}
      {subTab === "agents" && (
        <div className="rounded-lg border border-border overflow-hidden">
          <table className="w-full">
            <thead>
              <tr style={{background:"#1e5fd4"}}>
                <th className="px-3 py-2.5 text-left text-[10px] font-bold text-white uppercase tracking-wide w-12">No.</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-bold text-white uppercase tracking-wide">Analysis Head</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-bold text-white uppercase tracking-wide w-36">Status</th>
                <th className="px-3 py-2.5 text-left text-[10px] font-bold text-white uppercase tracking-wide">Outcome Summary</th>
              </tr>
            </thead>
            <tbody>
              {data.agentResults.map((agent, i) => (
                <tr key={i} className="border-b border-border last:border-b-0 hover:bg-secondary/20 transition-colors">
                  <td className="px-3 py-3 text-xs font-mono text-muted-foreground align-top">{agent.no}</td>
                  <td className="px-3 py-3 align-top">
                    <span className="text-xs font-medium text-primary hover:underline cursor-pointer">{agent.name}</span>
                  </td>
                  <td className="px-3 py-3 align-top"><VerdictBadge verdict={agent.status} size="sm" /></td>
                  <td className="px-3 py-3 align-top">
                    <div className="flex flex-col gap-1">
                      {agent.outcomes.map((o, j) => (
                        <div key={j} className="flex items-start gap-1.5 text-xs text-muted-foreground">
                          {o.ok
                            ? <CheckCircle className="size-3 text-success flex-shrink-0 mt-0.5" />
                            : <XCircle    className="size-3 text-danger  flex-shrink-0 mt-0.5" />
                          }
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

      {/* DETAILED CHECKS */}
      {subTab === "detailed" && (
        <div className="grid grid-cols-[260px_1fr] gap-4 min-h-[400px]">
          {/* Left: Agent list */}
          <div className="border border-border rounded-lg overflow-hidden">
            <div className="px-3 py-2 bg-secondary/50 border-b border-border">
              <span className="text-[9.5px] font-bold text-muted-foreground uppercase tracking-wider">Analysis Agents</span>
            </div>
            <div className="divide-y divide-border">
              {data.agentDetails.map((agent, i) => (
                <button key={i} onClick={() => setSelectedAgent(i)} className={cn(
                  "w-full text-left px-3 py-2.5 transition-all hover:bg-secondary/50",
                  selectedAgent === i ? "bg-info-bg border-l-2 border-l-primary" : "border-l-2 border-l-transparent"
                )}>
                  <div className={cn("text-xs font-medium leading-snug", selectedAgent===i?"text-primary":"text-foreground")}>
                    {agent.name}
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">{agent.checkCount} check{agent.checkCount!==1?"s":""}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Checks for selected agent */}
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
                    <button
                      onClick={() => setExpandedCheck(open ? null : key)}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-secondary/30 transition-colors text-left"
                    >
                      <ChevronRight className={cn("size-3.5 text-muted-foreground flex-shrink-0 transition-transform", open&&"rotate-90")} />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-foreground">{chk.name}</div>
                        <div className="text-[10.5px] text-muted-foreground mt-0.5 leading-relaxed">{chk.description}</div>
                      </div>
                    </button>
                    {open && chk.result && (
                      <div className="px-9 pb-3 text-xs text-muted-foreground bg-secondary/20 leading-relaxed">{chk.result}</div>
                    )}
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

// ─── Tab: Alert Details ───────────────────────────────
function AlertDetailsTab({ data }: { data: MerchantCaseData }) {
  return (
    <div>
      <InfoGrid items={[
        [
          { label: "Alert ID",                  value: <span className="font-mono text-primary">{data.alertId}</span> },
          { label: "Merchant ID",               value: <span className="font-mono">{data.merchantId}</span> },
          { label: "Alert Timestamp Created",   value: data.alertTimestampCreated },
          { label: "Alert Timestamp Updated",   value: data.alertTimestampUpdated },
        ],
        [
          { label: "Reason Category", value: data.reasonCategory },
          { label: "Subtype",         value: data.subtype },
          { label: "TM Comment",      value: data.tmComment },
          { label: "MR Comment",      value: data.mrComment },
        ],
      ]} />
      <div className="flex justify-end mt-4">
        <button className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary text-primary-foreground rounded-md text-xs font-semibold hover:bg-primary/90 transition-all">
          <RefreshCw className="size-3.5" />Re-run Investigation
        </button>
      </div>
      <FinalAssessment data={data} />
    </div>
  )
}

// ─── Tab: Profile ─────────────────────────────────────
function ProfileTab({ data }: { data: MerchantCaseData }) {
  const fields = [
    [
      { label:"Merchant ID",      value:<span className="font-mono">{data.merchantId}</span> },
      { label:"Alert ID",         value:<span className="font-mono text-primary">{data.alertId}</span> },
      { label:"Registered Name",  value:data.registeredName },
      { label:"Business Name",    value:data.businessName },
    ],
    [
      { label:"Merchant Type",    value:data.merchantType },
      { label:"Org Type",         value:data.orgType },
      { label:"State",            value:data.state },
      { label:"Merchant Website", value:<a href={data.merchantWebsite} className="text-primary hover:underline text-xs" target="_blank" rel="noopener noreferrer">{data.merchantWebsite}</a> },
    ],
    [
      { label:"Merchant App Link", value:data.merchantAppLink },
      { label:"CIN Flag",          value:data.cinFlag },
      { label:"GST Flag",          value:data.gstFlag },
      { label:"Company PAN Flag",  value:data.companyPanFlag },
    ],
    [
      { label:"Owner PAN Flag",    value:data.ownerPanFlag },
      { label:"Owner Aadhar Flag", value:data.ownerAadharFlag },
      { label:"MCC",               value:<span className="text-primary font-mono">{data.mcc}</span> },
      { label:"PG TTL",            value:data.pgTtl },
    ],
    [
      { label:"FT$ GMV",              value:data.ftsGmv },
      { label:"CBK GMV",              value:data.cbkGmv },
      { label:"DT$ GMV",              value:data.dtsGmv },
      { label:"3M PG GMV",            value:data.threeMonthsPgGmv },
    ],
    [
      { label:"3M PG TXN Count",      value:data.threeMonthsPgTxnCount },
      { label:"Failed Count",         value:data.failedCount },
      { label:"3M Failed GMV",        value:data.threeMonthsFailedGmv },
      { label:"Round Value Count",    value:data.roundValueCount },
    ],
    [
      { label:"User Dropped Amount",  value:data.userDroppedAmount },
      { label:"User Dropped Count",   value:data.userDroppedCount },
      { label:"3M Collect GMV",       value:data.threeMonthsCollectGmv },
      { label:"3M Collect Count",     value:data.threeMonthsCollectCount },
    ],
    [
      { label:"3M Intent GMV",        value:data.threeMonthsIntentGmv },
      { label:"3M Intent Count",      value:data.threeMonthsIntentCount },
      { label:"3M PL GMV",            value:data.threeMonthsPlGmv },
      { label:"3M PF GMV",            value:data.threeMonthsPfGmv },
    ],
    [
      { label:"3M IPG Count",         value:data.threeMonthsIpgCount },
      { label:"3M IPG GMV",           value:data.threeMonthsIpgGmv },
      { label:"3M Distinct Cards",    value:data.threeMonthsDistinctCards },
      { label:"Address",              value:data.address||"—" },
    ],
    [
      { label:"Username", value:"N/A" },
      { label:"Password", value:"N/A" },
      { label:"",         value:"" },
      { label:"",         value:"" },
    ],
  ]
  return (
    <div>
      <InfoGrid items={fields} />
      <div className="flex justify-end mt-4">
        <button className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary text-primary-foreground rounded-md text-xs font-semibold hover:bg-primary/90 transition-all">
          <RefreshCw className="size-3.5" />Re-run Investigation
        </button>
      </div>
      <FinalAssessment data={data} />
    </div>
  )
}

// ─── Tab: Historical Transactions ─────────────────────
const TX_COLS = [
  "Transaction Timestamp","Transaction ID","Merchant ID","Amount","Currency",
  "Status","Message","Payment Mode","UPI Request Type","Card Type","Card Country",
  "IPG Flag","IP Address","City","Region/State",
]

function HistoricalTransactionsTab({ data }: { data: MerchantCaseData }) {
  const statusCfg = {
    SUCCESS:      "bg-success-bg text-success",
    USER_DROPPED: "bg-warning-bg text-warning",
    FAILED:       "bg-danger-bg text-danger",
  }
  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr style={{background:"#1e5fd4"}}>
              {TX_COLS.map(h => (
                <th key={h} className="px-2.5 py-2.5 text-left text-[9.5px] font-bold text-white uppercase tracking-wide whitespace-nowrap border-r border-white/10 last:border-r-0">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.transactions.map((tx, i) => (
              <tr key={tx.txId} className={cn("border-b border-border last:border-b-0 hover:bg-secondary/30 transition-colors", i%2!==0&&"bg-secondary/[0.02]")}>
                <td className="px-2.5 py-2 text-[10.5px] font-mono text-muted-foreground whitespace-nowrap">{tx.timestamp}</td>
                <td className="px-2.5 py-2 text-[10.5px] font-mono text-primary whitespace-nowrap">{tx.txId}</td>
                <td className="px-2.5 py-2 text-[10.5px] font-mono whitespace-nowrap">{tx.merchantId}</td>
                <td className="px-2.5 py-2 text-[10.5px] font-mono font-semibold whitespace-nowrap">{tx.amount}</td>
                <td className="px-2.5 py-2 text-[10.5px] text-muted-foreground whitespace-nowrap">{tx.currency}</td>
                <td className="px-2.5 py-2 whitespace-nowrap">
                  <span className={cn("inline-flex px-1.5 py-0.5 rounded text-[9.5px] font-semibold", statusCfg[tx.status])}>{tx.status}</span>
                </td>
                <td className="px-2.5 py-2 text-[10.5px] text-muted-foreground max-w-[200px]"><span className="block truncate">{tx.message}</span></td>
                <td className="px-2.5 py-2 text-[10.5px] whitespace-nowrap">{tx.paymentMode}</td>
                <td className="px-2.5 py-2 text-[10.5px] whitespace-nowrap">{tx.upiRequestType}</td>
                <td className="px-2.5 py-2 text-[10.5px] whitespace-nowrap">{tx.cardType}</td>
                <td className="px-2.5 py-2 text-[10.5px] whitespace-nowrap">{tx.cardCountry}</td>
                <td className="px-2.5 py-2 text-[10.5px] whitespace-nowrap">{tx.ipgFlag}</td>
                <td className="px-2.5 py-2 text-[10.5px] font-mono whitespace-nowrap">{tx.ipAddress}</td>
                <td className="px-2.5 py-2 text-[10.5px] whitespace-nowrap">{tx.city}</td>
                <td className="px-2.5 py-2 text-[10.5px] whitespace-nowrap">{tx.regionState}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─── Tab: Extracted Details ───────────────────────────
function ExtractedDetailsTab({ data }: { data: MerchantCaseData }) {
  return (
    <div className="flex flex-col gap-4">
      {/* Login Check */}
      <div className="border border-border rounded-lg overflow-hidden">
        <div className="px-4 py-2 bg-secondary/40 border-b border-border">
          <span className="text-[9.5px] font-bold text-muted-foreground uppercase tracking-wider">Login Check</span>
        </div>
        <div className="px-4 py-3">
          <div className="flex items-center gap-2 mb-2">
            {!data.loginRequired && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-bg border border-[rgba(5,150,105,0.15)] text-success text-[10px] font-semibold">
                <span className="size-1.5 rounded-full bg-success" />No Login Required
              </span>
            )}
            {data.loginSkippable && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success-bg border border-[rgba(5,150,105,0.15)] text-success text-[10px] font-semibold">
                <span className="size-1.5 rounded-full bg-success" />Login Skippable
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">{data.loginDescription}</p>
        </div>
      </div>

      {/* Business Details */}
      <div className="border border-border rounded-lg overflow-hidden">
        <div className="px-4 py-2 bg-secondary/40 border-b border-border">
          <span className="text-[9.5px] font-bold text-muted-foreground uppercase tracking-wider">Business Details</span>
        </div>
        <div className="p-4 grid grid-cols-2 gap-x-8 gap-y-3">
          <div>
            <div className="text-[9.5px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">Business Name</div>
            <div className="text-xs font-semibold text-foreground">{data.extractedBusinessName}</div>
          </div>
          <div>
            <div className="text-[9.5px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">Legal Name</div>
            <div className="text-xs font-semibold text-foreground">{data.extractedLegalName}</div>
          </div>
          <div>
            <div className="text-[9.5px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">Address</div>
            <div className="text-xs font-medium text-foreground">{data.extractedAddress}</div>
          </div>
          <div>
            <div className="text-[9.5px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">Contact</div>
            <div className="text-xs font-medium text-foreground">{data.extractedContact}</div>
          </div>
          <div>
            <div className="text-[9.5px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">Email</div>
            <div className="text-xs font-medium text-primary">{data.extractedEmail}</div>
          </div>
          <div>
            <div className="text-[9.5px] font-semibold text-muted-foreground uppercase tracking-wide mb-1">Policy Links</div>
            <div className="flex flex-wrap gap-1.5">
              {data.policyLinks.map(link => (
                <span key={link} className="inline-flex items-center gap-0.5 px-2 py-0.5 bg-secondary border border-border rounded text-[10px] font-medium text-foreground hover:border-primary hover:text-primary cursor-pointer transition-colors">
                  {link}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="border border-border rounded-lg overflow-hidden">
        <div className="px-4 py-2 bg-secondary/40 border-b border-border">
          <span className="text-[9.5px] font-bold text-muted-foreground uppercase tracking-wider">Products ({data.products.length})</span>
        </div>
        <div className="px-4 py-4 text-xs text-muted-foreground">
          {data.products.length === 0 ? "No products found." : data.products.join(", ")}
        </div>
      </div>

      <div className="flex justify-end">
        <button className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary text-primary-foreground rounded-md text-xs font-semibold hover:bg-primary/90 transition-all">
          <RefreshCw className="size-3.5" />Re-run Investigation
        </button>
      </div>
      <FinalAssessment data={data} />
    </div>
  )
}

// ─── Main Component ───────────────────────────────────
const OUTER_TABS = ["Alert Details","Profile","Historical Transactions","Extracted Details"] as const
type OuterTab = typeof OUTER_TABS[number]

interface MerchantCaseDetailProps {
  data: MerchantCaseData
  onBack: () => void
}

export function MerchantCaseDetail({ data, onBack }: MerchantCaseDetailProps) {
  const [activeTab, setActiveTab] = useState<OuterTab>("Alert Details")

  return (
    <div className="flex flex-col" style={{ height: "calc(100vh - 52px)" }}>

      {/* Top bar: Back + ID + tabs */}
      <div className="flex-shrink-0 bg-card border-b border-border px-5 py-2.5 flex items-center gap-4">
        <button onClick={onBack} className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-border rounded-md text-xs text-muted-foreground hover:text-foreground hover:border-primary hover:bg-info-bg transition-all flex-shrink-0">
          <ChevronLeft className="size-3.5" />Back
        </button>
        <span className="text-base font-bold text-foreground font-mono">{data.merchantId}</span>
        <div className="flex items-end gap-0 ml-2">
          {OUTER_TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={cn(
              "px-4 py-2 text-xs font-medium border-b-2 transition-all whitespace-nowrap",
              activeTab === tab ? "border-primary text-primary bg-info-bg/50" : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
            )}>{tab}</button>
          ))}
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto min-h-0 bg-background px-6 py-4
        [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb]:rounded-full">
        {activeTab === "Alert Details"           && <AlertDetailsTab          data={data} />}
        {activeTab === "Profile"                 && <ProfileTab               data={data} />}
        {activeTab === "Historical Transactions" && <HistoricalTransactionsTab data={data} />}
        {activeTab === "Extracted Details"       && <ExtractedDetailsTab       data={data} />}
      </div>
    </div>
  )
}