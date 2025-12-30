import { OpenRouter } from "@openrouter/sdk";

const openRouter = new OpenRouter({
  apiKey: process.env.API_KEY,
});

export const askModelForProjectType = async (prompt: string) => {
  const response: any = await openRouter.chat.send({
    model: "openai/gpt-4o",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    maxTokens: 200,
    responseFormat: {
      type: "json_schema",
      jsonSchema: {
        name: "project_choice",
        strict: true,
        schema: {
          type: "object",
          properties: {
            choice: {
              type: "string",
              enum: ["node", "react"],
              description: "Chosen tech stack",
            },
          },
          required: ["choice"],
          additionalProperties: false,
        },
      },
    },
  });
  const result = JSON.parse(response.choices[0].message.content);
  return result;
};
