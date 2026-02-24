'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Code, Zap, Shield, TrendingUp, Check, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Code className="w-6 h-6 text-blue-400" />
            <h1 className="text-xl font-bold">ATS API</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/ats-api/docs">
              <Button variant="ghost" className="text-zinc-300 hover:text-white">
                Docs
              </Button>
            </Link>
            <Link href="/ats-api/dashboard">
              <Button className="bg-blue-600 hover:bg-blue-700">Dashboard</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
            B2B Resume Scoring API
          </Badge>
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
            Automate Resume Screening with AI
          </h2>
          <p className="text-xl text-zinc-400 mb-8">
            RESTful API for parsing job descriptions, scoring resumes, and ranking candidates.
            Built for HR platforms, recruiting tools, and applicant tracking systems.
          </p>

          <div className="flex justify-center gap-4 mb-12">
            <Link href="/ats-api/dashboard">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-6 text-lg">
                Get API Key <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/ats-api/docs">
              <Button variant="outline" className="border-zinc-700 hover:bg-zinc-800 px-8 py-6 text-lg">
                View Docs
              </Button>
            </Link>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 text-left">
            <p className="text-xs text-zinc-500 mb-2">QUICK START</p>
            <pre className="text-sm text-zinc-300 overflow-x-auto">
              <code>{`curl -X POST https://api.atsapi.pro/v1/score-resumes \\
  -H "x-api-key: YOUR_API_KEY" \\
  -F "file=@resume.pdf" \\
  -F "jobDescription=Senior Software Engineer..."`}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-center mb-12">Why Choose ATS API?</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Card className="bg-zinc-900 border-zinc-800 p-6">
            <Zap className="w-10 h-10 text-yellow-400 mb-4" />
            <h4 className="text-xl font-semibold mb-3">Lightning Fast</h4>
            <p className="text-zinc-400">
              Process resumes in under 2 seconds. Batch scoring for up to 100 resumes at once.
            </p>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800 p-6">
            <Shield className="w-10 h-10 text-green-400 mb-4" />
            <h4 className="text-xl font-semibold mb-3">Enterprise Ready</h4>
            <p className="text-zinc-400">
              Rate limiting, API key management, and usage analytics. GDPR compliant.
            </p>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800 p-6">
            <TrendingUp className="w-10 h-10 text-blue-400 mb-4" />
            <h4 className="text-xl font-semibold mb-3">AI-Powered</h4>
            <p className="text-zinc-400">
              OpenAI GPT-4 models for accurate keyword extraction, scoring, and ranking.
            </p>
          </Card>
        </div>
      </section>

      {/* API Endpoints */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-center mb-12">Core Endpoints</h3>
        <div className="max-w-4xl mx-auto space-y-6">
          <Card className="bg-zinc-900 border-zinc-800 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <Badge className="bg-green-500/10 text-green-400 border-green-500/20 mb-2">POST</Badge>
                <h4 className="text-xl font-semibold">/api/v1/score-resumes</h4>
              </div>
            </div>
            <p className="text-zinc-400 mb-4">
              Score and rank resumes against a job description. Supports batch processing.
            </p>
            <div className="bg-zinc-950 p-4 rounded text-sm">
              <span className="text-blue-400">Response:</span> ATS score, matched/missing keywords, strengths, weaknesses
            </div>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <Badge className="bg-green-500/10 text-green-400 border-green-500/20 mb-2">POST</Badge>
                <h4 className="text-xl font-semibold">/api/v1/parse-job</h4>
              </div>
            </div>
            <p className="text-zinc-400 mb-4">
              Extract structured data from job posting URLs or HTML.
            </p>
            <div className="bg-zinc-950 p-4 rounded text-sm">
              <span className="text-blue-400">Response:</span> Keywords, responsibilities, qualifications, experience level
            </div>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 mb-2">GET</Badge>
                <h4 className="text-xl font-semibold">/api/v1/usage</h4>
              </div>
            </div>
            <p className="text-zinc-400 mb-4">
              Check your API key usage, limits, and remaining quota.
            </p>
            <div className="bg-zinc-950 p-4 rounded text-sm">
              <span className="text-blue-400">Response:</span> Current usage, limit, percent used, last used
            </div>
          </Card>
        </div>
      </section>

      {/* Pricing */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-center mb-12">Simple, Transparent Pricing</h3>
        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            {
              name: 'Free',
              price: '$0',
              limit: '100 resumes/month',
              features: ['Basic scoring', 'API docs', 'Email support'],
            },
            {
              name: 'Starter',
              price: '$99',
              limit: '1,000 resumes/month',
              features: ['Advanced scoring', 'Batch processing', 'Priority support', 'Webhooks'],
              popular: true,
            },
            {
              name: 'Business',
              price: '$499',
              limit: '10,000 resumes/month',
              features: ['All Starter features', 'Custom models', 'SLA guarantee', 'Dedicated support'],
            },
            {
              name: 'Enterprise',
              price: 'Custom',
              limit: 'Unlimited',
              features: ['White-label', 'On-premise option', 'Custom integration', 'Account manager'],
            },
          ].map((plan, idx) => (
            <Card
              key={idx}
              className={`p-6 ${
                plan.popular
                  ? 'bg-blue-600/10 border-blue-500'
                  : 'bg-zinc-900 border-zinc-800'
              }`}
            >
              {plan.popular && (
                <Badge className="mb-4 bg-blue-500 text-white">Most Popular</Badge>
              )}
              <h4 className="text-2xl font-bold mb-2">{plan.name}</h4>
              <p className="text-3xl font-bold mb-1">{plan.price}</p>
              <p className="text-sm text-zinc-400 mb-6">{plan.limit}</p>
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                    <span className="text-zinc-300">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className={
                  plan.popular
                    ? 'w-full bg-blue-600 hover:bg-blue-700'
                    : 'w-full bg-zinc-800 hover:bg-zinc-700'
                }
              >
                {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
              </Button>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 mt-20 py-8 text-center text-zinc-500 text-sm">
        <p>© 2026 ATS API. Built for HR tech companies and recruiting platforms.</p>
      </footer>
    </div>
  );
}
