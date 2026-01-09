# Cloudflare Deployment Guide for ALBXYN

## Prerequisites
- Node.js 18+ installed
- Cloudflare account at https://dash.cloudflare.com
- Wrangler CLI installed: npm install -g @cloudflare/wrangler@latest

## Setup Steps

### 1. Install Dependencies
\\\ash
npm install
\\\

### 2. Configure Environment Variables

Add your OpenAI API key to Cloudflare:

\\\ash
wrangler secret put OPENAI_API_KEY
\\\

When prompted, paste your OpenAI API key and press Enter.

### 3. Local Development

Run the local development server:

\\\ash
npm run dev
\\\

The worker will be available at \http://localhost:8787\

### 4. Deploy to Cloudflare

First, authenticate with Cloudflare:

\\\ash
wrangler auth
\\\

Then deploy:

\\\ash
npm run deploy
\\\

Or directly:

\\\ash
wrangler deploy
\\\

### 5. Configure Custom Domain (Optional)

If you have a custom domain:

1. Edit \wrangler.toml\
2. Update the \oute\ and \zone_id\ values
3. Run \wrangler deploy\ again

## Verification

After deployment, test the API:

\\\ash
curl -X POST https://your-worker.workers.dev/api/chat \\
  -H \"Content-Type: application/json\" \\
  -d '{\"pyetja\": \"Si jesh?\"}'
\\\

## Troubleshooting

### Secret Not Found Error
Make sure you've set the OPENAI_API_KEY secret:
\\\ash
wrangler secret put OPENAI_API_KEY
\\\

### Build Errors
- Clear .wrangler cache: \m -rf .wrangler\
- Reinstall dependencies: \m -rf node_modules && npm install\

### CORS Issues
The worker includes CORS headers for cross-origin requests from web clients.

## Project Structure

\\\
shqipai/
 src/
    worker.js          # Main Cloudflare Worker code
 index.html              # Static HTML for testing
 package.json            # Node.js dependencies
 wrangler.toml          # Cloudflare Workers configuration
 .env.local.example     # Example environment file
 DEPLOY.md              # This file
\\\

## Support

For more info on Cloudflare Workers: https://developers.cloudflare.com/workers/
For Wrangler docs: https://developers.cloudflare.com/workers/wrangler/
