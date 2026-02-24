# ATS API - B2B Resume Scoring API

**Enterprise-grade resume scoring and candidate ranking API**

ATS API provides RESTful endpoints for automated resume screening, job description parsing, and candidate ranking - built for HR platforms, recruiting tools, and applicant tracking systems.

## Features

- **Batch Resume Scoring**: Process up to 100 resumes at once
- **Job Parsing**: Extract keywords and requirements from job URLs
- **AI-Powered Analysis**: GPT-4 models for accurate scoring
- **Rate Limiting**: Tiered API access (100-10,000+ resumes/month)
- **API Key Management**: Dashboard for creating and managing keys
- **Usage Analytics**: Track consumption and remaining quota
- **Enterprise Ready**: GDPR compliant, SLA guarantees

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI**: shadcn/ui + Tailwind CSS
- **AI**: OpenAI GPT-4 & GPT-4o-mini
- **Authentication**: API key-based (in-memory for MVP)
- **Deployment**: PM2 + nginx reverse proxy

## Getting Started

### Prerequisites

- Node.js 18+
- OpenAI API key

### Installation

```bash
# Install dependencies
npm install

# Configure environment
cp .env.local.example .env.local
# Add your OPENAI_API_KEY to .env.local

# Run development server
npm run dev -- --port 3011

# Open http://localhost:3011
```

### Local Deployment (via OpenClaw)

```bash
# Start with PM2
pm2 start npm --name ats-api -- run dev -- --port 3011
pm2 save

# Access via nginx proxy
# http://localhost:18789/ats-api/
```

## API Documentation

### Authentication

Include your API key in requests:

```bash
# Header method (recommended)
curl -H "x-api-key: YOUR_API_KEY" ...

# Bearer token method
curl -H "Authorization: Bearer YOUR_API_KEY" ...
```

### Endpoints

#### POST /api/v1/score-resumes

Score and rank resumes against a job description.

**Single file upload:**
```bash
curl -X POST https://api.atsapi.pro/v1/score-resumes \
  -H "x-api-key: YOUR_API_KEY" \
  -F "file=@resume.pdf" \
  -F "jobDescription=Senior Software Engineer with Python..."
```

**Batch JSON request:**
```bash
curl -X POST https://api.atsapi.pro/v1/score-resumes \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "jobDescription": "Senior Software Engineer...",
    "resumes": [
      { "text": "Resume content here..." },
      { "text": "Another resume..." }
    ]
  }'
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "results": [
    {
      "index": 0,
      "success": true,
      "score": 85,
      "analysis": {
        "matchedKeywords": ["Python", "React", "AWS"],
        "missingKeywords": ["Docker"],
        "strengths": ["Strong technical background"],
        "weaknesses": ["Missing cloud certifications"]
      }
    }
  ],
  "ranked": [
    { "rank": 1, "index": 0, "score": 85 }
  ]
}
```

#### POST /api/v1/parse-job

Extract structured data from job posting URLs.

**Request:**
```bash
curl -X POST https://api.atsapi.pro/v1/parse-job \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "url": "https://linkedin.com/jobs/..." }'
```

**Response:**
```json
{
  "success": true,
  "job": {
    "title": "Senior Software Engineer",
    "company": "TechCorp",
    "keywords": ["Python", "React", "AWS", "Docker"],
    "responsibilities": ["Design scalable systems", "..."],
    "qualifications": ["5+ years experience", "..."],
    "experienceLevel": "Senior",
    "salaryRange": "$120k-$180k"
  }
}
```

#### GET /api/v1/usage

Check API key usage and quota.

**Request:**
```bash
curl https://api.atsapi.pro/v1/usage \
  -H "x-api-key: YOUR_API_KEY"
```

**Response:**
```json
{
  "apiKey": "ats_abc123...",
  "name": "Production Key",
  "tier": "starter",
  "usage": {
    "current": 247,
    "limit": 1000,
    "remaining": 753,
    "percentUsed": 25
  },
  "createdAt": "2026-02-24T08:00:00.000Z",
  "lastUsed": "2026-02-24T12:34:56.000Z"
}
```

## Pricing

| Tier | Resumes/Month | Price | Best For |
|------|---------------|-------|----------|
| **Free** | 100 | $0 | Testing & prototypes |
| **Starter** | 1,000 | $99/mo | Small recruiting teams |
| **Business** | 10,000 | $499/mo | Mid-size HR platforms |
| **Enterprise** | Unlimited | Custom | Large ATS providers |

**Enterprise features:**
- White-label API
- On-premise deployment
- Custom SLA
- Dedicated account manager

## Rate Limiting

- Free: 100 requests/month
- Starter: 1,000 requests/month
- Business: 10,000 requests/month
- Enterprise: No limits

Rate limit headers included in responses:
```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 753
X-RateLimit-Reset: 1709251200
```

## Error Handling

**401 Unauthorized:**
```json
{ "error": "API key required. Include x-api-key header." }
```

**429 Rate Limit Exceeded:**
```json
{
  "error": "API key rate limit exceeded",
  "tier": "free",
  "limit": 100,
  "used": 100
}
```

**500 Internal Server Error:**
```json
{ "error": "Failed to score resume: <details>" }
```

## Roadmap

- [ ] Persistent database (PostgreSQL/Supabase)
- [ ] Webhook support for async processing
- [ ] Custom AI model fine-tuning
- [ ] Multi-language resume support
- [ ] Video resume analysis
- [ ] Integration marketplace (Zapier, Make)

## Security

- API keys are hashed and stored securely
- Rate limiting prevents abuse
- GDPR compliant (no PII storage by default)
- Optional data retention policies

## Contributing

This is an MVP. Contributions welcome! Please open an issue first.

## License

MIT

## Author

Built by Petrulio (@nt-petrulio)

---

**Status**: 🟢 IN DEV  
**Local URL**: http://localhost:18789/ats-api/  
**GitHub**: https://github.com/nt-petrulio/ats-api
