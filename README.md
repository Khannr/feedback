# Feedback

Generate professional, legally-safe candidate feedback in seconds.

## Setup

1. Open `index.html` in your browser
2. Click "Generate Feedback" - you'll be prompted for an NVIDIA API key
3. Get your **free** API key from [NVIDIA Build](https://build.nvidia.com) (1,000 free credits on signup)
4. The key is stored locally in your browser (localStorage)

**Why IBM Granite?** This app showcases IBM's Granite 3.3 8B model - an enterprise-grade, open-source LLM built for business applications. Hosted via NVIDIA NIM for fast inference.

## Usage

1. **Select Industry** - Tech, Consulting, Finance/IB, VC, or General
2. **Select Stage** - The rejection stage (Resume Screen, Phone Screen, etc.)
3. **Enter Candidate Info** - Name and email (optional)
4. **Select Quick Tags** - Click tags that apply to the rejection reason
5. **Add Notes** - Add any additional context (optional)
6. **Generate** - AI transforms your selections into professional feedback
7. **Copy or Email** - Copy to clipboard or open email compose

## Features

- **60+ feedback tags** organized by stage and category
- **Industry-specific tags** for Consulting, Finance, and VC
- **AI-powered transformation** - Turns blunt notes into professional language
- **Legal safeguards** - Prompts designed to avoid discriminatory language
- **Copy + mailto** - Easy delivery to candidates

## Tech Stack

- Vanilla HTML/CSS/JavaScript
- **IBM Granite 3.3 8B** via NVIDIA NIM API
- No backend required

## Files

- `index.html` - Main application UI
- `styles.css` - Styling
- `config.js` - Industry, stage, and tag definitions
- `ai.js` - OpenAI API integration and prompt engineering
- `app.js` - Application logic and state management
