# ClickDealer Postback Tracker

A modern, full-stack Next.js application for tracking ClickDealer CPA network postbacks. Features include real-time dashboard, Sub ID performance reports, and easy integration with ClickDealer.

## 🚀 Features

### Dashboard
- **Real-time Statistics**: View total clicks, leads, revenue, and conversion rate
- **Postback History**: Complete log of all clicks and leads with detailed information
- **Country Flags**: Visual country identification with emoji flags
- **Test Data**: Add sample data to test the integration

### Sub ID Report
- **Date Range Filter**: Analyze performance over any time period
- **Performance Metrics**: View clicks, leads, revenue, and conversion rate per Sub ID
- **CSV Export**: Download reports for offline analysis
- **Sort by Revenue**: Easily identify top-performing Sub IDs

### Settings
- **Postback URL Configuration**: Easy setup with one-click copy
- **Parameter Reference**: Complete documentation of postback parameters
- **Integration Guide**: Step-by-step instructions

## 📁 Project Structure

```
my-project/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── postback/
│   │   │   │   └── route.ts          # POST/GET/DELETE endpoint for postbacks
│   │   │   ├── stats/
│   │   │   │   └── route.ts          # GET endpoint for statistics
│   │   │   ├── report/
│   │   │   │   └── route.ts          # GET endpoint for Sub ID reports
│   │   │   └── settings/
│   │   │       └── route.ts          # GET/POST endpoint for settings
│   │   ├── page.tsx                   # Dashboard page
│   │   ├── report/
│   │   │   └── page.tsx              # Report page
│   │   ├── settings/
│   │   │   └── page.tsx              # Settings page
│   │   ├── layout.tsx                # Root layout
│   │   └── globals.css              # Global styles
│   ├── components/
│   │   └── ui/                       # shadcn/ui components
│   ├── hooks/
│   │   ├── use-mobile.ts
│   │   └── use-toast.ts
│   └── lib/
│       ├── postback-storage.ts       # In-memory data storage
│       ├── db.ts
│       └── utils.ts
├── public/
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
└── README.md
```

## 🔧 Setup & Installation

### Prerequisites
- Node.js 18+ or Bun
- npm, yarn, or bun

### Installation

1. **Clone or navigate to the project directory:**
```bash
cd /home/z/my-project
```

2. **Install dependencies:**
```bash
bun install
# or
npm install
# or
yarn install
```

3. **Start the development server:**
```bash
bun run dev
# or
npm run dev
# or
yarn dev
```

4. **Open your browser:**
Navigate to `http://localhost:3000`

## 📡 API Endpoints

### POST `/api/postback`
Receive postback data from ClickDealer.

**Request Body:**
```json
{
  "subid": "your_subid_123",
  "payout": 5.50,
  "country": "ID",
  "type": "lead",
  "ip": "192.168.1.1",
  "time": "2024-01-15T10:30:00Z"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Postback received successfully",
  "data": {
    "id": "1705306200000-abc123xyz",
    "subid": "your_subid_123",
    "payout": 5.50,
    "country": "ID",
    "type": "lead",
    "ip": "192.168.1.1",
    "time": "2024-01-15T10:30:00Z"
  }
}
```

### GET `/api/postback`
Retrieve all postback data.

### DELETE `/api/postback`
Clear all postback data.

### GET `/api/stats`
Get statistics (total clicks, leads, revenue, conversion rate).

### GET `/api/report?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD`
Get Sub ID performance report for a date range.

### GET `/api/settings`
Get current settings.

### POST `/api/settings`
Save settings.

**Request Body:**
```json
{
  "postbackUrl": "https://yourdomain.com/api/postback"
}
```

## 🔌 ClickDealer Integration

### Step 1: Copy Your Postback URL
1. Go to the Settings page (`/settings`)
2. Copy the Postback URL shown at the top
3. The URL format is: `https://yourdomain.com/api/postback`

### Step 2: Configure ClickDealer
1. Log in to your ClickDealer account
2. Navigate to the Postback URL settings
3. Paste the URL you copied
4. Configure the postback parameters:
   - `subid`: Sub ID from your tracking link
   - `payout`: Lead payout amount
   - `country`: Country code (2 letters)
   - `type`: Event type (lead/click)
   - `ip`: User IP address
   - `time`: Timestamp

### Step 3: Add Sub IDs to Your Tracking Links
Include Sub IDs in your ClickDealer tracking links to track performance:
```
https://your-clickdealer-link.com?subid=your_unique_subid
```

### Step 4: Test the Integration
1. Go to the Dashboard page
2. Click "Add Test Data" to add sample postbacks
3. Verify data appears correctly in the dashboard

## 🚀 Deployment

### Deploy to Vercel

1. **Push your code to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/your-repo.git
git push -u origin main
```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

3. **Your app is live!**
   Vercel will provide a URL like `https://your-project.vercel.app`

### Deploy to Netlify

1. **Build your Next.js app:**
```bash
bun run build
```

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `.next` folder
   - Or connect your GitHub repository

### Environment Variables (Optional)

If needed, you can add environment variables:

```env
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

## ⚠️ Important Notes

### Data Persistence
This application uses **in-memory storage** for demonstration purposes:
- ✅ Works perfectly for testing and demos
- ✅ No database setup required
- ✅ Works on serverless platforms (Vercel, Netlify)
- ⚠️ **Data is lost when the server restarts or after deployment**

### For Production Use
For a production environment, consider:
1. Using a database service:
   - **Supabase** (Free tier available)
   - **PlanetScale** (MySQL, free tier available)
   - **Neon** (PostgreSQL, free tier available)
   - **Vercel KV** (Redis-based, paid)
   - **Vercel Postgres** (PostgreSQL, paid)

2. Modify `src/lib/postback-storage.ts` to use a database instead of in-memory storage.

### Scaling
- In-memory storage is suitable for:
  - Development and testing
  - Low-traffic demos
  - Prototyping

- Database storage is recommended for:
  - Production use
  - High-traffic applications
  - Long-term data retention

## 🎨 Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui (New York style)
- **Icons**: Lucide React
- **State Management**: React Hooks
- **Toast Notifications**: Sonner

## 📊 Postback Parameters Reference

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `subid` | string | Yes | Sub ID from your tracking link |
| `payout` | number | For leads | Lead payout amount in USD |
| `country` | string | Yes | 2-letter country code (US, ID, GB, etc.) |
| `type` | string | Yes | Event type: "lead" or "click" |
| `ip` | string | Yes | User's IP address |
| `time` | string | Yes | ISO 8601 timestamp |

## 🌍 Supported Countries

The application displays emoji flags for the following countries (and more):
- 🇺🇸 US (United States)
- 🇮🇩 ID (Indonesia)
- 🇬🇧 GB (United Kingdom)
- 🇫🇷 FR (France)
- 🇩🇪 DE (Germany)
- 🇨🇦 CA (Canada)
- 🇦🇺 AU (Australia)
- 🇯🇵 JP (Japan)
- 🇮🇳 IN (India)
- 🇧🇷 BR (Brazil)
- ... and many more

For unsupported country codes, a globe emoji 🌐 is displayed.

## 🐛 Troubleshooting

### Postbacks not appearing
1. Check ClickDealer postback URL configuration
2. Verify the endpoint is accessible (test with curl or Postman)
3. Check server logs for errors
4. Ensure all required parameters are included

### Data lost after restart
This is expected behavior with in-memory storage. Use a database for production.

### CORS errors
If you encounter CORS issues when testing from a different domain:
1. Ensure your API is publicly accessible
2. Check Vercel/Netlify security settings

## 📝 License

This project is part of the Z.ai Code Scaffold and is available for use in your projects.

## 🤝 Support

For issues or questions, refer to the Z.ai Code documentation or create an issue in your repository.

---

**Built with ❤️ using Next.js, TypeScript, and shadcn/ui**
