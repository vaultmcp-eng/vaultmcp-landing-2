"use client"

import { LidarBackground } from "@/components/lidar-background"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Check, Shield, Zap, Lock, RefreshCw, FileText, MapPin } from "lucide-react"
import { useState } from "react"

// Mock demo data
const demoData = {
  healthcare: {
    document: `PATIENT MEDICAL RECORD
    
Patient ID: 12345
Name: John Doe
DOB: 01/15/1980
Last Visit: 12/20/2024

MEDICAL HISTORY:
- Hypertension (diagnosed 2018)
- Type 2 Diabetes (diagnosed 2020)
- Seasonal allergies

CURRENT MEDICATIONS:
- Lisinopril 10mg daily
- Metformin 500mg twice daily
- Loratadine 10mg as needed

RECENT LAB RESULTS (12/15/2024):
- HbA1c: 6.8%
- Blood Pressure: 128/82
- Cholesterol: 185 mg/dL`,
    qa: [
      {
        q: "What medications is the patient currently taking?",
        a: "The patient is currently taking three medications: Lisinopril 10mg daily for hypertension, Metformin 500mg twice daily for Type 2 Diabetes, and Loratadine 10mg as needed for seasonal allergies.",
        citations: ["CURRENT MEDICATIONS"],
      },
      {
        q: "What was the patient's most recent HbA1c level?",
        a: "The patient's most recent HbA1c level was 6.8%, measured on 12/15/2024. This indicates good diabetes control.",
        citations: ["RECENT LAB RESULTS"],
      },
    ],
  },
  legal: {
    document: `SOFTWARE LICENSE AGREEMENT

This Agreement is entered into as of January 1, 2025.

SECTION 1: LICENSE GRANT
Licensor grants Licensee a non-exclusive, non-transferable license to use the Software.

SECTION 2: RESTRICTIONS
Licensee shall not:
(a) Reverse engineer or decompile the Software
(b) Sublicense or distribute the Software
(c) Remove proprietary notices

SECTION 3: TERM AND TERMINATION
This Agreement is effective for 12 months from the date above. Either party may terminate with 30 days written notice.

SECTION 4: LIABILITY
Licensor's total liability shall not exceed the fees paid by Licensee in the 12 months preceding the claim.

SECTION 5: GOVERNING LAW
This Agreement shall be governed by the laws of Delaware.`,
    qa: [
      {
        q: "What are the restrictions on the software license?",
        a: "The license has three main restrictions: (a) Licensee cannot reverse engineer or decompile the Software, (b) cannot sublicense or distribute the Software, and (c) cannot remove proprietary notices.",
        citations: ["SECTION 2: RESTRICTIONS"],
      },
      {
        q: "What is the liability cap in this agreement?",
        a: "The Licensor's total liability is capped at the fees paid by Licensee in the 12 months preceding the claim.",
        citations: ["SECTION 4: LIABILITY"],
      },
    ],
  },
  finance: {
    document: `INVESTMENT PORTFOLIO SUMMARY
Account: 98765-CORP
Date: December 31, 2024

ASSET ALLOCATION:
Equities: $2,450,000 (49%)
Fixed Income: $1,500,000 (30%)
Real Estate: $750,000 (15%)
Cash: $300,000 (6%)

TOP HOLDINGS:
1. Technology ETF - $850,000
2. Corporate Bonds AAA - $600,000
3. REIT Index Fund - $500,000
4. S&P 500 Index - $450,000

PERFORMANCE (YTD):
Total Return: +12.4%
Benchmark (60/40): +10.8%
Alpha: +1.6%

RISK METRICS:
Sharpe Ratio: 1.45
Max Drawdown: -8.2%
Beta: 0.92`,
    qa: [
      {
        q: "What is the current asset allocation?",
        a: "The portfolio is allocated as follows: Equities 49% ($2.45M), Fixed Income 30% ($1.5M), Real Estate 15% ($750K), and Cash 6% ($300K).",
        citations: ["ASSET ALLOCATION"],
      },
      {
        q: "How did the portfolio perform compared to benchmark?",
        a: "The portfolio achieved a total return of +12.4% YTD, outperforming the 60/40 benchmark which returned +10.8%, generating an alpha of +1.6%.",
        citations: ["PERFORMANCE (YTD)"],
      },
    ],
  },
}

export default function Home() {
  const [activeIndustry, setActiveIndustry] = useState<"healthcare" | "legal" | "finance">("healthcare")
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([])
  const [input, setInput] = useState("")
  const [isThinking, setIsThinking] = useState(false)

  const handleSendMessage = () => {
    if (!input.trim()) return

    const userMessage = input
    setMessages((prev) => [...prev, { role: "user", content: userMessage }])
    setInput("")
    setIsThinking(true)

    // Find matching Q&A
    setTimeout(() => {
      const qa = demoData[activeIndustry].qa.find((item) =>
        userMessage.toLowerCase().includes(item.q.toLowerCase().split(" ").slice(0, 3).join(" ")),
      )

      const response =
        qa?.a || "I can help you analyze this document. Try asking about specific sections or data points."

      setMessages((prev) => [...prev, { role: "assistant", content: response }])
      setIsThinking(false)
    }, 1500)
  }

  return (
    <main className="relative min-h-screen bg-black">
      <LidarBackground />

      {/* Hero Section */}
      <section
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4"
        data-industry="default"
      >
        <div className="max-w-5xl text-center">
          <h1 className="text-balance text-6xl font-bold tracking-tight text-white sm:text-7xl lg:text-8xl">
            Secure AI Infrastructure for Regulated Enterprises
          </h1>
          <p className="mt-6 text-pretty text-xl leading-relaxed text-cyan-200 sm:text-2xl">
            Connect Claude to your internal data. SOC2-ready deployment in 48 hours.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-blue-500 text-lg font-semibold shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70"
            >
              Book Demo
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-cyan-500 text-lg text-cyan-400 hover:bg-cyan-500/10 bg-transparent"
            >
              View Demo
            </Button>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-cyan-400" />
              <span>48h Deployment</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-cyan-400" />
              <span>99.9% Uptime</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-cyan-400" />
              <span>AES-256</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-cyan-400" />
              <span>SOC2</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section className="relative z-10 px-4 py-24" data-industry={activeIndustry}>
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-5xl font-bold text-white">Try It</h2>
          <p className="mt-4 text-center text-xl text-slate-400">See how VaultMCP works with your industry data</p>

          <Tabs
            value={activeIndustry}
            onValueChange={(v) => {
              setActiveIndustry(v as any)
              setMessages([])
            }}
            className="mt-12"
          >
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 bg-slate-900/50">
              <TabsTrigger value="healthcare">Healthcare</TabsTrigger>
              <TabsTrigger value="legal">Legal</TabsTrigger>
              <TabsTrigger value="finance">Finance</TabsTrigger>
            </TabsList>

            <TabsContent value={activeIndustry} className="mt-8">
              <div className="grid gap-6 lg:grid-cols-2">
                {/* Document Viewer */}
                <Card className="border-slate-800 bg-slate-900/50 p-6 backdrop-blur">
                  <h3 className="mb-4 text-lg font-semibold text-white">Document</h3>
                  <pre className="h-96 overflow-auto rounded bg-black/50 p-4 text-sm text-slate-300 whitespace-pre-wrap font-mono">
                    {demoData[activeIndustry].document}
                  </pre>
                </Card>

                {/* Chat Interface */}
                <Card className="border-slate-800 bg-slate-900/50 p-6 backdrop-blur">
                  <h3 className="mb-4 text-lg font-semibold text-white">AI Assistant</h3>
                  <div className="flex h-96 flex-col">
                    <div className="flex-1 overflow-auto space-y-4 mb-4">
                      {messages.length === 0 && (
                        <div className="text-sm text-slate-500">Ask questions about the document...</div>
                      )}
                      {messages.map((msg, i) => (
                        <div
                          key={i}
                          className={`rounded p-3 ${msg.role === "user" ? "bg-cyan-500/20 text-cyan-100" : "bg-slate-800 text-slate-200"}`}
                        >
                          {msg.content}
                        </div>
                      ))}
                      {isThinking && (
                        <div className="rounded bg-slate-800 p-3 text-slate-400">
                          <span className="animate-pulse">Thinking...</span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                        placeholder="Ask a question..."
                        className="flex-1 rounded border border-slate-700 bg-slate-800 px-4 py-2 text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
                      />
                      <Button onClick={handleSendMessage} className="bg-cyan-500 hover:bg-cyan-600">
                        Send
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>

              <div className="mt-6 text-center">
                <p className="text-sm text-slate-500">Try asking: "{demoData[activeIndustry].qa[0].q}"</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 px-4 py-24" data-industry="default">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-5xl font-bold text-white">Enterprise-Grade Security</h2>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Lock, title: "Zero-Knowledge Architecture", desc: "Your data never leaves your infrastructure" },
              { icon: Zap, title: "48-Hour Deployment", desc: "From contract to production in 2 days" },
              { icon: Shield, title: "SOC2 & HIPAA Ready", desc: "Compliant out of the box" },
              { icon: RefreshCw, title: "Real-Time Sync", desc: "Always up-to-date with your systems" },
              { icon: FileText, title: "Audit Logging", desc: "Complete visibility into all queries" },
              { icon: MapPin, title: "Custom Data Residency", desc: "Deploy in your preferred region" },
            ].map((feature, i) => (
              <Card
                key={i}
                className="border-slate-800 bg-slate-900/50 p-6 backdrop-blur transition-all hover:border-cyan-500/50"
              >
                <feature.icon className="h-10 w-10 text-cyan-400" />
                <h3 className="mt-4 text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-2 text-slate-400">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="relative z-10 px-4 py-24" data-industry="default">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-5xl font-bold text-white">Pricing</h2>

          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {[
              {
                name: "Starter",
                price: "$500",
                features: ["Up to 10 users", "5GB storage", "Email support", "Basic analytics"],
              },
              {
                name: "Professional",
                price: "$1,500",
                features: [
                  "Up to 50 users",
                  "50GB storage",
                  "Priority support",
                  "Advanced analytics",
                  "Custom integrations",
                  "SSO",
                ],
                featured: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                features: [
                  "Unlimited users",
                  "Unlimited storage",
                  "24/7 support",
                  "Dedicated account manager",
                  "Custom SLA",
                  "On-premise option",
                ],
              },
            ].map((tier, i) => (
              <Card
                key={i}
                className={`border-slate-800 bg-slate-900/50 p-8 backdrop-blur transition-all hover:scale-105 ${tier.featured ? "border-2 border-cyan-500 shadow-lg shadow-cyan-500/20" : ""}`}
              >
                {tier.featured && (
                  <div className="mb-4 inline-block rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 px-3 py-1 text-xs font-semibold">
                    MOST POPULAR
                  </div>
                )}
                <h3 className="text-2xl font-bold text-white">{tier.name}</h3>
                <div className="mt-4 text-4xl font-bold text-white">
                  {tier.price}
                  <span className="text-lg text-slate-400">/mo</span>
                </div>
                <ul className="mt-8 space-y-3">
                  {tier.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-slate-300">
                      <Check className="h-5 w-5 text-cyan-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className={`mt-8 w-full ${tier.featured ? "bg-gradient-to-r from-cyan-500 to-blue-500" : "bg-slate-800"}`}
                >
                  Get Started
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 px-4 py-24" data-industry="default">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-5xl font-bold text-white">Deploy Secure AI Infrastructure</h2>
          <p className="mt-6 text-xl text-slate-400">Start connecting Claude to your data in 48 hours</p>
          <Button
            size="lg"
            className="mt-10 bg-gradient-to-r from-cyan-500 to-blue-500 text-lg font-semibold shadow-lg shadow-cyan-500/50"
          >
            Book Demo
          </Button>
          <p className="mt-6 text-slate-500">VaultMCP@gmail.com</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800 px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-400">
            <a href="#" className="hover:text-cyan-400">
              Product
            </a>
            <a href="#" className="hover:text-cyan-400">
              Security
            </a>
            <a href="#" className="hover:text-cyan-400">
              Pricing
            </a>
            <a href="#" className="hover:text-cyan-400">
              Contact
            </a>
          </div>
          <p className="mt-8 text-center text-sm text-slate-600">© 2025 VaultMCP. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
