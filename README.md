# Weather Assistant with Mastra AI

A sophisticated Next.js application that provides intelligent weather information using Mastra AI. The app features a chat interface where users can ask natural language questions about weather conditions and receive structured, informative responses.

## Features

- 🤖 **AI-Powered Weather Assistant**: Utilizes Mastra AI for natural language understanding and weather data processing
- 💬 **Interactive Chat Interface**: User-friendly chat interface for weather queries
- 📱 **Responsive Design**: Works seamlessly across desktop and mobile devices
- 🎨 **Modern UI Components**: Built with shadcn/ui for a sleek, modern appearance
- 🌐 **Shareable Conversations**: Support for sharing weather conversation threads
- 🎯 **Structured Responses**: Clear, organized weather information with practical advice

## Tech Stack

- **Frontend Framework**: Next.js with TypeScript
- **UI Components**: shadcn/ui component library
- **AI Integration**: Mastra AI with custom weather agent
- **Styling**: Tailwind CSS
- **State Management**: React hooks and context
- **Development Tools**: ESLint, Prettier

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd frontend-next-app
   ```

2. Install dependencies:

   ```bash
   npm install
   # or
   yarn install
   ```

3. Start the development server:

   ```bash
   npm run dev
   # or
   yarn dev
   ```

4 . Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
frontend-next-app/
├── app/                    # Next.js app router pages
│   ├── api/               # API routes
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── chat/             # Chat-related components
│   └── ui/               # UI components
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions and configurations
├── public/              # Static assets
├── styles/              # Global styles
└── types/               # TypeScript type definitions
```

## Features in Detail

### Weather Assistant Capabilities

The Mastra AI weather assistant provides:

- Real-time weather data
- Temperature (actual and "feels like")
- Current conditions description
- Humidity and wind information
- Context-aware advice based on conditions
- Special alerts for extreme weather

### Chat Interface

- Real-time message updates
- Message history preservation
- Typing indicators
- Error handling and retry mechanisms
- Mobile-optimized layout

### Response Formatting

Responses are automatically formatted to include:

- Location information
- Structured weather data
- Practical advice
- Safety tips for extreme conditions
- Clear visual organization

## Deployment

The application is optimized for deployment on Vercel:

1. Connect your repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy with automatic CI/CD

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## Environment Variables

Required environment variables:

- `MASTRA_ENDPOINT`: The endpoint URL for the Mastra AI weather agent

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Weather data powered by Mastra AI
