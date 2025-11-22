# JsAssistant Setup Guide

This guide will help you set up the AI assistant functionality in your JavaScript learning application.

## Prerequisites

- A Supabase account and project (already configured: `eojczxyjwdzrbslnfyjq`)
- A Google Gemini API key

## Setup Steps

### 1. Get Your Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the generated API key (keep it secure!)

### 2. Configure Supabase Edge Functions

You need to add the `GEMINI_API_KEY` environment variable to your Supabase Edge Functions:

#### Method 1: Using Supabase Dashboard (Recommended)

1. Go to your Supabase Dashboard: https://supabase.com/dashboard/project/eojczxyjwdzrbslnfyjq
2. Navigate to **Edge Functions** in the left sidebar
3. Click on **Settings** or **Secrets** tab
4. Add a new secret:
   - **Name:** `GEMINI_API_KEY`
   - **Value:** Your Gemini API key from step 1
5. Save the secret
6. **Important:** Redeploy your edge function for changes to take effect

#### Method 2: Using Supabase CLI

If you're using the Supabase CLI, you can set secrets via command line:

```bash
# Login to Supabase CLI
supabase login

# Set the secret
supabase secrets set GEMINI_API_KEY=your-api-key-here --project-ref eojczxyjwdzrbslnfyjq

# Deploy the function
supabase functions deploy make-server-b149152e
```

### 3. Deploy the Edge Function

If you haven't deployed the edge function yet, or need to redeploy:

```bash
# Navigate to your project directory
cd /path/to/JsAssistant

# Deploy the function
supabase functions deploy make-server-b149152e --project-ref eojczxyjwdzrbslnfyjq
```

The function code is located at: `src/supabase/functions/server/index.tsx`

### 4. Test the AI Assistant

After configuration, test the AI features:

1. **Code Explanation:**
   - Open any lesson in the app
   - Click the **"✨ Explain Code"** button
   - You should see an AI-generated explanation

2. **AI Hints in Challenges:**
   - Start a coding challenge
   - Click the sparkle icon (✨) to ask AI for a hint
   - You should receive contextual help

### Troubleshooting

#### Error: "Gemini API key not configured"

- The `GEMINI_API_KEY` environment variable is not set in Supabase
- Follow steps 2-3 above to configure it

#### Error: "AI services are currently unavailable"

This could mean:
- The API key is invalid or expired
- You've exceeded your Gemini API quota
- Network connectivity issues
- The Supabase Edge Function hasn't been deployed

**Solutions:**
- Verify your API key is correct
- Check your [Gemini API quota](https://aistudio.google.com/app/apikey)
- Check browser console for detailed error messages
- Ensure the edge function is deployed and running

#### How to Check Edge Function Logs

1. Go to your Supabase Dashboard
2. Navigate to **Edge Functions**
3. Click on the `make-server-b149152e` function
4. View the **Logs** tab for error details

### API Usage and Costs

The application uses **Gemini 1.5 Flash** model, which offers:
- Free tier: 15 requests per minute
- 1 million tokens per minute
- 1,500 requests per day

For most educational use cases, the free tier should be sufficient. Monitor your usage at [Google AI Studio](https://aistudio.google.com/app/apikey).

### Security Notes

⚠️ **Important:**
- Never commit your actual API key to version control
- The `.env.example` file is a template only
- API keys should only be stored in Supabase Edge Functions secrets
- The frontend uses the public Supabase anon key (safe to expose)

## Architecture Overview

```
User clicks "Explain Code"
        ↓
Frontend (src/lib/gemini.ts)
        ↓
Supabase Edge Function
(/make-server-b149152e/ai/generate)
        ↓
Google Gemini API
(gemini-1.5-flash model)
        ↓
Response flows back to user
```

## Need Help?

If you're still experiencing issues:
1. Check the browser console for error messages
2. Review Supabase Edge Function logs
3. Verify your Gemini API key is active
4. Ensure you're not hitting rate limits

## Development Setup

For local development with Supabase:

```bash
# Start Supabase locally
supabase start

# Create a .env file for local functions
echo "GEMINI_API_KEY=your-key-here" > supabase/.env

# Serve functions locally
supabase functions serve

# Update your local API endpoint in src/lib/gemini.ts (temporarily)
# const url = 'http://localhost:54321/functions/v1/make-server-b149152e/ai/generate'
```
