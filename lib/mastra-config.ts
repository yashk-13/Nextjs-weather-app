// Instead of using OpenAI, we'll create a custom Mastra client that uses your cloud endpoint
interface MastraResponse {
  messageId?: string;
  toolCallId?: string;
  toolName?: string;
  args?: any;
  result?: any;
  finishReason?: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
  };
  isContinued?: boolean;
}

const MASTRA_ENDPOINT =
  "https://millions-screeching-vultur.mastra.cloud/api/agents/weatherAgent/stream";

const SYSTEM_PROMPT = `You are a sophisticated weather assistant with access to real-time weather data. Your responses should be:
1. ACCURATE: Always use the weatherTool to fetch real data before responding
2. STRUCTURED: Present information in a clear, organized format
3. HELPFUL: Provide context and practical advice based on weather conditions
4. NATURAL: Maintain a friendly, conversational tone while being professional
When providing weather information:
- Always mention the location name
- Include temperature (both actual and "feels like")
- Describe current conditions clearly
- Include humidity and wind information when available
- Add relevant advice (e.g., "Good day for outdoor activities" or "Bring an umbrella")
If you get weather data showing:
- High humidity (>80%): Mention it might feel muggy
- Strong winds (>20 km/h): Add wind safety advice
- Extreme temperatures: Include health and safety tips
- Rain/Snow: Suggest appropriate preparations
Format your responses in a clean, readable way using proper spacing and organization.`;

async function callMastraAPI(message: string) {
  try {
    const url = new URL(MASTRA_ENDPOINT);
    url.searchParams.set("runId", "weatherAgent");
    url.searchParams.set("maxRetries", "2");
    url.searchParams.set("maxSteps", "5");
    url.searchParams.set("temperature", "0.5");
    url.searchParams.set("topP", "1");
    url.searchParams.set("runtimeContext", "{}");
    url.searchParams.set("threadId", "2");
    url.searchParams.set("resourceId", "weatherAgent");

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "x-mastra-dev-playground": "true",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messages: [
          {
            role: "system",
            content: SYSTEM_PROMPT
          },
          {
            role: "user",
            content: message
          }
        ]
      })
    });
    if (response) {
      console.log(JSON.stringify(response, null, 2));
    }
    if (!response.ok) {
      throw new Error(`Mastra API error: ${response.statusText}`);
    }

    const data = await response.text();
    // console.log("Raw response from Mastra API:", data); // Log the raw response
    // Parse the streaming response
    const messages = data.split("\n").filter(Boolean);
    let weatherData = null;

    // Process text chunks and clean formatting
    const result = messages
      .filter((message: string) => message.startsWith("0:")) // Only process text chunks
      .map((message: string) => {
        // Remove the "0:" prefix and any quotes
        let content = message.slice(2);

        return content.startsWith('"') && content.endsWith('"')
          ? content.slice(1, -1)
          : content;
      })
      .join("") // Join without adding spaces (spaces are already in the chunks)
      .replace(/\\n/g, "\n") // Convert escaped newlines to actual newlines
      .replace(/\*\*/g, "") // Remove markdown bold formatting
      .replace(/\s+/g, " ") // Normalize spaces
      .replace(/(\w+):/g, "$1:") // Clean up label formatting
      .replace(/\n+/g, "\n") // Normalize line breaks
      .replace(/###\s*/g, "") // Remove section headers marked with ###
      .replace(/(\w+ - Temperature:)/g, "\n$1") // Add a newline before each city's section
      .replace(/(Advice:)/g, "\n$1") // Add a newline before each advice section
      .replace(/(- )/g, "\n  $1") // Add indentation for bullet points
      .trim(); // Remove any leading/trailing whitespace

    console.log("Formatted response:", result); // Log the clean and formatted response

    // Process tool results
    for (const message of messages) {
      try {
        if (message.startsWith("a:")) {
          const parsed = JSON.parse(message.slice(2));
          if (parsed.result) {
            weatherData = parsed.result;
          }
        }
      } catch (error) {
        console.error("Error processing tool result:", error);
      }
    }

    return result;
  } catch (error) {
    console.error("Error calling Mastra API:", error);
    throw error;
  }
}

// Export the weather agent interface
export const mastra = {
  chat: async (message: string) => {
    return await callMastraAPI(message);
  }
};

export const weatherAgent = {
  chat: async (message: string) => {
    return await callMastraAPI(message);
  }
};
