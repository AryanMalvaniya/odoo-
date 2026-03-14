import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function answerStockQuery(question, stockSnapshot) {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `You are an inventory assistant for CoreInventory.
You receive a real-time stock snapshot and answer questions about inventory in plain English. 
Be concise and professional. 

If the question needs data not in the snapshot, say so clearly.

Current stock snapshot:
${JSON.stringify(stockSnapshot, null, 2)}

Question: ${question}`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
}
