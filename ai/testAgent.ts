import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    });

export async function generateTest(prompt: string) {
    const response = await client.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
            {
           role: 'user',
           content: `Write a Playwright Typescript test for: ${prompt}`
            }
          ],
        });

    return response.choices[0].messages.content;

}