import { streamText } from 'ai';
import { openai } from '@ai-sdk/openai';
import { convertToModelMessages } from 'ai'; 

export async function POST(req) {
  const { messages } = await req.json();

  const coreMessages = convertToModelMessages(messages);

  const result = streamText({
    model: openai('gpt-4o'),
    system: 'You are a helpful assistant.',
    messages: coreMessages, 
  });

  return result.toUIMessageStreamResponse();
}