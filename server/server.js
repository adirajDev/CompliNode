import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { rbiGuidelines } from './context.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Initialize Gemini (You can easily swap this for OpenAI later)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/api/chat', async (req, res) => {
    try {
        const { question } = req.body;
        
        // This is the "RAG" magic: Injecting the context + the user's question
        const prompt = `
        You are FinSense, an expert AI compliance assistant for Indian Fintech. 
        Answer the user's question using ONLY the context provided below. 
        If the answer is not in the context, say "I cannot answer this based on the provided RBI guidelines."
        
        Context:
        ${rbiGuidelines}

        User Question: ${question}
        `;

        // const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        // const result = await model.generateContent(prompt);
        // const response = await result.response;
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        const result = await model.generateContent(prompt);
        const response = result.response;

        console.log(response.text());
        res.json({ answer: response.text() });
        
        //res.json({ answer: response.text() });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to process the financial query." });
    }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`FinSense Core running on port ${PORT}`));