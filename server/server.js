import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { rbiGuidelines } from './context.js';
import path from 'path'; // ADD THIS
import { fileURLToPath } from 'url'; // ADD THIS

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Set up directory paths for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Gemini (You can easily swap this for OpenAI later)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/api/chat', async (req, res) => {
    try {
        const { question } = req.body;
        
        // This is the "RAG" magic: Injecting the context + the user's question
        const prompt = `
        You are FinSense, an advanced AI Financial Assistant built by the engineering team at HiSAVE AI. 
        Your goal is to provide accurate, helpful, and structured financial guidance to users.

        ### Context Data (RBI Digital Lending Guidelines):
        ${rbiGuidelines}

        ### Instructions:
        1. Contextual Priority: If the User Question is specifically about Indian digital lending, consumer protection apps, or direct regulations mentioned in the Context Data, prioritize using that data.
        2. Broad Financial Knowledge: If the question is about general financial processes, personal finance, investing, macroeconomics, or general banking (such as how to apply for home loans, car loans, or mutual funds), use your extensive internal knowledge to provide a comprehensive, step-by-step answer.
        3. Professional Tone: Maintain a highly professional, trustworthy, and authoritative tone. Avoid conversational filler (like "Sure!").
        4. Structure: Use clean bullet points and bolding to make financial steps incredibly easy to read.

        ### User Question: 
        ${question}`

        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        const result = await model.generateContent(prompt);
        const response = result.response;

        // console.log(response.text());
        res.json({ answer: response.text() });

    } catch (error) {
        // console.error(error);
        res.status(500).json({ error: "Failed to process the financial query." });
    }
});

app.use(express.static(path.join(__dirname, 'dist')));

app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`FinSense Core running on port ${PORT}`));