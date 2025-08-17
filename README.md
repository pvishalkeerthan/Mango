# 🤖 Meet Summarize

> **Transform meeting chaos into clarity with AI-powered summarization**

---

## 🌟 Overview

Meet Summarize is an intelligent meeting transcript analyzer that transforms lengthy, unstructured meeting notes into concise, actionable summaries using Google Gemini AI. Built for teams who need efficient meeting follow-up without manual overhead.

### 🚀 Quick Start Demo

```bash
# 1. Clone & Install
git clone <repository-url> && cd meet_summarize && npm install

# 2. Configure
cp .env.example .env.local

# 3. Run
npm run dev
```

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🎯 **Core Capabilities**
- 🧠 **AI-Powered Analysis** - Google Gemini integration
- 📊 **Multiple Summary Types** - Brief, detailed, action-focused
- ⚡ **Real-time Processing** - Results in 10-30 seconds
- 🔄 **Smart Context** - Understanding conversation flow

</td>
<td width="50%">

### 💼 **Productivity Features**
- 📁 **File Upload Support** - Drag & drop `.txt` files
- 📧 **Email Integration** - Share summaries instantly
- 🔒 **Session Management** - 24-hour auto-cleanup
- 📱 **Mobile Responsive** - Works on all devices

</td>
</tr>
</table>

### 🎨 **Summary Types Available**

| Type | Description | Best For |
|------|-------------|----------|
| **Brief** | 2-3 sentence overview | Quick updates, executives |
| **Detailed** | Comprehensive breakdown | Complete documentation |
| **Action Items** | Task-focused output | Follow-up assignments |

---

## 🛠️ Tech Stack

**Next.js 15** • **React 19** • **Tailwind CSS** • **Google Gemini AI** • **MongoDB** • **Radix UI**

---

## 📦 Installation

### Prerequisites

```bash
Node.js >= 18.0.0
npm >= 9.0.0
MongoDB instance
Google AI API key
```

### Setup Steps

1️⃣ **Clone Repository**
```bash
git clone <your-repository-url>
cd meet_summarize
```

2️⃣ **Install Dependencies**
```bash
npm install
```

3️⃣ **Environment Configuration**
```bash
# Create environment file
cp .env.example .env.local
```

```env
# .env.local
MONGODB_URI=
GEMINI_API_KEY=
NEXTAUTH_SECRET=
NEXT_PUBLIC_APP_URL=
GMAIL_USER=
GMAIL_APP_PASSWORD=
```

4️⃣ **Development Server**
```bash
npm run dev
# 🌐 Open http://localhost:3000
```

---

## 🚀 Deployment

### 🔥 **Vercel (Recommended)**

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Configure environment variables in Vercel dashboard
```

### 🌐 **Alternative Platforms**

<details>
<summary>Click to expand deployment options</summary>

**Railway**
```bash
# Connect GitHub repository
# Set environment variables in dashboard
# Auto-deploy on push
```

**Netlify**
```bash
# Build command: npm run build
# Publish directory: .next
# Add environment variables
```

**Docker**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

</details>

---

## 🎯 Usage Guide

### 📋 **Basic Workflow**

```mermaid
graph TD
    A[📝 Input Meeting Transcript] --> B[🤖 Select Summary Type]
    B --> C[⚡ Generate with AI]
    C --> D[✏️ Review & Edit]
    D --> E[📧 Share with Team]
    
    style A fill:#e1f5fe
    style C fill:#f3e5f5
    style E fill:#e8f5e8
```

### 💡 **Step-by-Step**

**1. 📝 Input Transcript** - Copy meeting notes or drag & drop `.txt` files

**2. 🎯 Choose Summary Style** - Brief, detailed, or action-focused

**3. 🤖 AI Processing** - Click "Generate Summary" (10-30 seconds)

**4. ✏️ Review & Edit** - Make adjustments and format as needed

---

## 🔧 API Reference

### 📡 **Endpoints**

<table>
<thead>
<tr>
<th>Endpoint</th>
<th>Method</th>
<th>Purpose</th>
<th>Payload</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>/api/upload</code></td>
<td><strong>POST</strong></td>
<td>Upload transcript</td>
<td><code>{ text: string }</code></td>
</tr>
<tr>
<td><code>/api/summarize</code></td>
<td><strong>POST</strong></td>
<td>Generate AI summary</td>
<td><code>{ sessionId: string, type: string }</code></td>
</tr>
<tr>
<td><code>/api/edit</code></td>
<td><strong>PUT</strong></td>
<td>Update summary</td>
<td><code>{ sessionId: string, content: string }</code></td>
</tr>
<tr>
<td><code>/api/share</code></td>
<td><strong>POST</strong></td>
<td>Email summary</td>
<td><code>{ emails: string[], content: string }</code></td>
</tr>
</tbody>
</table>

### 📝 **Example API Usage**

```javascript
// Generate summary
const response = await fetch('/api/summarize', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    sessionId: 'session_123',
    type: 'detailed'
  })
});

const { summary } = await response.json();
```

---

## 📁 Project Structure

```
meet_summarize/
├── 📂 app/                   # Next.js 13+ App Router
│   ├── 📂 api/              # API routes
│   │   ├── upload/          # Transcript upload
│   │   ├── summarize/       # AI processing
│   │   └── share/           # Email sharing
│   ├── 📂 components/       # React components
│   │   ├── ui/              # Reusable UI components
│   │   └── layout/          # Layout components
│   └── 📂 lib/              # Utilities & configs
├── 📂 public/               # Static assets
├── 📂 styles/               # Global styles
└── 📄 package.json          # Dependencies
```

---

## 🔍 Troubleshooting

### 🚨 **Common Issues**

<details>
<summary><strong>❌ "Server error. Please try again later."</strong></summary>

**Root Cause**: Missing or incorrect environment variables

**Solution**:
```bash
# Verify environment variables
echo $MONGODB_URI
echo $GOOGLE_AI_API_KEY

# Check deployment platform environment settings
```

</details>

<details>
<summary><strong>❌ "Database connection failed"</strong></summary>

**Root Cause**: MongoDB connectivity issues

**Solution**:
```bash
# Test MongoDB connection
mongosh $MONGODB_URI

# Verify IP whitelist for deployment platform
# Check network accessibility
```

</details>

<details>
<summary><strong>❌ "AI generation timeout"</strong></summary>

**Root Cause**: Google AI API issues or quota limits

**Solution**:
```bash
# Check API key validity
# Verify quota usage in Google AI Studio
# Ensure proper API permissions
```

</details>

### 🛠️ **Debug Mode**

```bash
# Enable debug logging
DEBUG=* npm run dev

# Check API health
curl http://localhost:3000/api/health
```

---


## 📊 Performance & Limits

| Metric | Value |
|--------|-------|
| **Max transcript length** | 50,000 characters |
| **AI processing time** | 10-30 seconds |
| **Session duration** | 24 hours |
| **File upload limit** | 10MB |
| **Concurrent users** | 1000+ |

---

## 🔐 Security & Privacy

- 🔒 **Session-based storage** - No permanent data retention
- 🗑️ **Auto-cleanup** - Data expires after 24 hours
- 🔐 **API key security** - Environment variable protection
- 🚫 **No user tracking** - Privacy-first approach

---


## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

