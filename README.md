# JS Assistant - JavaScript Learning Platform

This is a JavaScript learning platform with AI-powered assistance. The original project is available at https://www.figma.com/design/LReGGu3eBylgX8BRaoMICc/Implement-Dark-Light-Mode.

## Quick Start

1. Install dependencies:
   ```bash
   npm i
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

## AI Assistant Setup

**Important:** The AI features require configuration to work properly.

The application includes an AI assistant that can:
- Explain code examples in simple terms
- Provide hints for coding challenges
- Help students learn JavaScript concepts

**To enable AI features, follow the setup guide:**
📖 [**View SETUP.md for complete AI configuration instructions**](./SETUP.md)

Quick summary:
1. Get a free Google Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Add it to your Supabase Edge Functions secrets as `GEMINI_API_KEY`
3. Deploy/redeploy the edge function

## Features

- 📚 Structured JavaScript curriculum from beginner to advanced
- 💡 Interactive coding challenges
- ✨ AI-powered code explanations
- 🎯 Progress tracking
- 🌓 Dark/Light mode support
- 📱 Mobile-responsive design

## Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Styling:** Tailwind CSS, Radix UI
- **Backend:** Supabase Edge Functions
- **AI:** Google Gemini 1.5 Flash
- **Database:** Supabase (PostgreSQL)

## Project Structure

```
src/
├── components/        # React components
├── lib/              # Utilities and API clients
│   ├── gemini.ts     # AI API integration
│   ├── data.tsx      # Curriculum content
│   └── supabase.ts   # Supabase client
├── supabase/
│   └── functions/    # Edge Functions (backend API)
└── utils/            # Helper functions
```

## Troubleshooting

**AI features not working?**
- See [SETUP.md](./SETUP.md) for configuration instructions
- Check browser console for error messages
- Verify Supabase Edge Functions are deployed

**Progress not saving?**
- Progress is saved locally and synced to Supabase
- Check your network connection
- Verify Supabase project is accessible
