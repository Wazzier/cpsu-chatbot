const express = require("express");
const cors = require("cors");
const multer = require("multer");
const mammoth = require("mammoth");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 100 * 1024 * 1024 }
});

let documentChunks = [];
let chunkIndex = new Map();
let fullText = "";
let currentDocumentType = "";

// ==================== TEXT EXTRACTION ====================
async function extractTextFromWord(fileBuffer) {
  try {
    const result = await mammoth.extractRawText({ buffer: fileBuffer });
    return {
      success: true,
      text: result.value,
      length: result.value.length,
      source: "word"
    };
  } catch (err) {
    return {
      success: false,
      text: "",
      error: `Word extraction failed: ${err.message}`
    };
  }
}

function extractTextFromPDF(fileBuffer) {
  try {
    const bufferString = fileBuffer.toString('binary');
    let extractedText = "";
    
    // Simple PDF text extraction
    const textMatches = bufferString.match(/\((.*?)\)/g) || [];
    textMatches.forEach(match => {
      const text = match.slice(1, -1).replace(/\\\(/g, '(').replace(/\\\)/g, ')');
      if (text.length > 3 && /[a-zA-Z]/.test(text)) {
        extractedText += text + " ";
      }
    });
    
    // Fallback to ASCII extraction
    if (extractedText.length < 500) {
      extractedText = bufferString.replace(/[^\x20-\x7E\r\n\t]/g, ' ');
    }
    
    return {
      success: extractedText.length > 200,
      text: extractedText.replace(/\s+/g, ' ').trim(),
      length: extractedText.length,
      source: "pdf"
    };
  } catch (err) {
    return {
      success: false,
      text: "",
      error: `PDF extraction failed: ${err.message}`
    };
  }
}

// ==================== OPTIMIZED TEXT PROCESSING ====================
function processText(text) {
  console.log(`Processing text (${text.length} chars)`);
  
  // Clean text
  const cleanedText = text
    .replace(/\s+/g, ' ')
    .replace(/[^\x20-\x7E\r\n\t]/g, ' ')
    .trim();
  
  // Create smarter chunks
  const chunks = [];
  const sentences = cleanedText.split(/[.!?]+/).filter(s => s.trim().length > 20);
  
  let currentChunk = "";
  for (const sentence of sentences) {
    const trimmed = sentence.trim();
    if (trimmed.length < 10) continue;
    
    if (currentChunk.length + trimmed.length < 400) {
      currentChunk += (currentChunk ? " " : "") + trimmed;
    } else {
      if (currentChunk.length > 50) {
        chunks.push(currentChunk);
      }
      currentChunk = trimmed;
    }
    
    if (chunks.length >= 50) break;
  }
  
  if (currentChunk.length > 50) {
    chunks.push(currentChunk);
  }
  
  // Build search index
  chunkIndex.clear();
  chunks.forEach((chunk, idx) => {
    const words = chunk.toLowerCase().match(/\b[a-zA-Z]{3,}\b/g) || [];
    words.forEach(word => {
      if (!chunkIndex.has(word)) {
        chunkIndex.set(word, []);
      }
      if (!chunkIndex.get(word).includes(idx)) {
        chunkIndex.get(word).push(idx);
      }
    });
  });
  
  console.log(`Created ${chunks.length} chunks with ${chunkIndex.size} indexed words`);
  return chunks;
}

// ==================== FAST CHUNK SEARCH ====================
function findRelevantChunks(query, limit = 5) {
  const queryLower = query.toLowerCase();
  const queryWords = queryLower.match(/\b[a-zA-Z]{3,}\b/g) || [];
  
  // Score chunks based on word matches
  const scores = new Array(documentChunks.length).fill(0);
  const chunkLowerCache = documentChunks.map(chunk => chunk.toLowerCase());
  
  queryWords.forEach(word => {
    const chunkIndices = chunkIndex.get(word) || [];
    chunkIndices.forEach(idx => {
      // Exact word match
      const regex = new RegExp(`\\b${word}\\b`, 'gi');
      const matches = (chunkLowerCache[idx].match(regex) || []).length;
      scores[idx] += matches * 10;
      
      // Context bonus
      if (word === 'cpsu' || word === 'mission' || word === 'vision') {
        scores[idx] += 15;
      }
    });
  });
  
  // Bonus for exact phrase match
  chunkLowerCache.forEach((chunk, idx) => {
    if (chunk.includes(queryLower)) {
      scores[idx] += 30;
    }
  });
  
  // Get top chunks
  const chunkScores = scores.map((score, idx) => ({ idx, score }));
  chunkScores.sort((a, b) => b.score - a.score);
  
  return chunkScores
    .filter(item => item.score > 0)
    .slice(0, limit)
    .map(item => documentChunks[item.idx]);
}

// ==================== OLLAMA RESPONSE ====================
async function getAIResponse(prompt) {
  try {
    console.log("🔍 Querying Ollama...");
    
    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: "llama3.1:8b-instruct-q5_K_M",
        prompt: prompt,
        stream: false,
        options: { 
          temperature: 0.1,
          num_predict: 500
        }
      })
    });
    
    if (!response.ok) {
      console.error(`❌ Ollama API error: ${response.status}`);
      return null;
    }
    
    const data = await response.json();
    console.log("✅ Ollama response received");
    return data.response || "";
  } catch (err) {
    console.error("❌ Ollama API error:", err.message);
    return null;
  }
}

// ==================== UPLOAD ENDPOINT ====================
app.post("/upload-document", upload.single("document"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    // Reset
    documentChunks = [];
    chunkIndex.clear();
    fullText = "";
    currentDocumentType = "";
    
    const fileBuffer = req.file.buffer;
    const fileName = req.file.originalname.toLowerCase();
    
    let result;
    
    if (fileName.endsWith('.docx')) {
      currentDocumentType = "word";
      result = await extractTextFromWord(fileBuffer);
    } else if (fileName.endsWith('.pdf')) {
      currentDocumentType = "pdf";
      result = extractTextFromPDF(fileBuffer);
    } else {
      return res.status(400).json({
        success: false,
        error: "Unsupported file type"
      });
    }
    
    if (!result.success) {
      return res.status(400).json({
        success: false,
        error: result.error
      });
    }
    
    fullText = result.text;
    documentChunks = processText(fullText);
    
    if (documentChunks.length === 0) {
      return res.status(400).json({
        success: false,
        error: "No readable content"
      });
    }
    
    res.json({
      success: true,
      message: "Document processed!",
      chunks: documentChunks.length,
      words: fullText.split(/\s+/).length
    });
    
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({
      success: false,
      error: "Upload failed"
    });
  }
});

// ==================== OPTIMIZED CHAT ENDPOINT ====================
app.post("/api/chat", async (req, res) => {
  console.log(`\n💬 Query: "${req.body?.message}"`);
  
  try {
    const { message } = req.body;

    if (!message?.trim()) {
      return res.status(400).json({ error: "Message required" });
    }

    if (documentChunks.length === 0) {
      return res.json({
        success: false,
        response: "Please upload a document first.",
        fallback: true
      });
    }
    
    // FAST SEARCH - Get relevant chunks
    const relevantChunks = findRelevantChunks(message.trim(), 3);
    
    if (relevantChunks.length === 0) {
      return res.json({
        success: true,
        response: "I couldn't find relevant information in the document. Try asking about general topics.",
        matches: 0
      });
    }
    
    const context = relevantChunks.join("\n\n---\n\n");
    
    // SIMPLIFIED PROMPT
    const prompt = `Answer this question based ONLY on the provided text. If the answer isn't in the text, say "Based on the document, I don't have specific information about that."

TEXT:
${context}

QUESTION: ${message}

ANSWER:`;
    
    console.log(`Found ${relevantChunks.length} relevant chunks, querying AI...`);
    
    // Get AI response with timeout
    const aiResponse = await Promise.race([
      getAIResponse(prompt),
      new Promise(resolve => {
        setTimeout(() => {
          console.log("⏰ AI response timeout");
          resolve(null);
        }, 25000)
      })
    ]);
    
    let finalResponse;
    
    if (aiResponse) {
      // Clean response
      finalResponse = aiResponse
        .replace(/^(As an AI|I am an AI).*?\./i, '')
        .replace(/^(Based on my|According to my).*?knowledge/i, 'Based on the document')
        .replace(/I don't have access to.*?\./i, '')
        .trim();
      
      if (!finalResponse || finalResponse.length < 10) {
        finalResponse = "Based on the document, I don't have specific information about that.";
      }
    } else {
      // Fallback: Return most relevant chunk
      console.log("🔄 Using fallback response");
      const chunkText = relevantChunks[0].substring(0, 500);
      finalResponse = `Based on the document: ${chunkText}${chunkText.length === 500 ? '...' : ''}`;
    }
    
    console.log(`📤 Sending response: ${finalResponse.substring(0, 100)}...`);
    
    res.json({
      success: true,
      response: finalResponse,
      matches: relevantChunks.length,
      ai_used: !!aiResponse
    });
    
  } catch (err) {
    console.error("Chat error:", err);
    res.status(500).json({
      success: false,
      response: "Error processing request. Please try again.",
      error: true
    });
  }
});

// ==================== SIMPLE ENDPOINTS ====================
app.get("/document-status", (req, res) => {
  res.json({
    ready: documentChunks.length > 0,
    chunks: documentChunks.length,
    type: currentDocumentType
  });
});

app.get("/test-ollama", async (req, res) => {
  try {
    console.log("Testing Ollama connection...");
    
    const response = await fetch('http://localhost:11434/api/tags');
    
    if (response.ok) {
      const data = await response.json();
      console.log("Ollama models:", data);
      res.json({ 
        success: true, 
        models: data.models,
        message: "Ollama is running"
      });
    } else {
      res.json({ 
        success: false, 
        message: "Ollama not responding",
        status: response.status 
      });
    }
  } catch (err) {
    console.error("Ollama test error:", err.message);
    res.json({ 
      success: false, 
      message: `Cannot connect to Ollama: ${err.message}`
    });
  }
});

app.post("/clear", (req, res) => {
  documentChunks = [];
  chunkIndex.clear();
  fullText = "";
  currentDocumentType = "";
  res.json({ success: true });
});

app.listen(port, () => {
  console.log(`
╔══════════════════════════════════════════╗
║   ChatHat - OPTIMIZED VERSION            ║
║   Port: ${port}                                ║
╚══════════════════════════════════════════╝

✅ OPTIMIZATIONS:
• Faster chunk searching with index
• Simplified AI prompts
• Better error handling
• Timeout protection

📊 Endpoints:
• POST /upload-document
• POST /api/chat
• GET  /document-status
• GET  /test-ollama
• POST /clear

Server ready at http://localhost:${port}
  `);
});