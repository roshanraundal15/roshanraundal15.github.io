const gh = 'https://github.com/roshanraundal15/';

// The four main projects. `layers` run top to bottom, the way the system does.
export const featured = [
  { id:'bazaar', name:'Bazaar Bataye', note:'Runner Up, GDG Cloud Mumbai hackathon',
    text:'A farming assistant for Maharashtra. It forecasts what a crop will sell for in each district, checks crop quality from a photo, and answers questions in Marathi, Hindi and English.',
    tech:['Python','TypeScript','React','Tailwind CSS','Streamlit','Prophet','Gemini API','Vertex AI','OpenCV'],
    layers:[['Web app','React front end for farmers'],['Price forecast','Prophet, trained per district'],['Crop check','OpenCV on an uploaded photo'],['Chatbot','Gemini, in three languages']] },
  { id:'strix', name:'Strix AI', note:'Finalist, HackUp',
    text:'Tells bots from people at the login page. Four independent checks each score the attempt, and the weighted total decides whether to allow it, challenge it or block it.',
    tech:['Python','JavaScript','Flask','React','MongoDB','scikit-learn','Isolation Forest'], link:gh+'StrixAI',
    layers:[['Behaviour, 35%','Typing rhythm, mouse, pasted input'],['Honeypot, 30%','Hidden fields and timing traps'],['Session, 25%','Isolation Forest on login patterns'],['Network, 10%','IP reputation']] },
  { id:'rag', name:'Multi-Agent RAG', note:'Ask a database in plain English',
    text:'Type a business question and get an answer with the SQL behind it. Queries are read-only by design, and if the database can’t answer, the system searches documents instead.',
    tech:['Python','FastAPI','PostgreSQL','SQLAlchemy','Pydantic','scikit-learn','Groq'], link:gh+'axs_assignment',
    layers:[['Schema agent','Finds the relevant tables'],['SQL agent','Writes one safe SELECT'],['Retriever','Runs it, 200 rows at most'],['Synthesizer','Turns rows into an answer'],['Document fallback','TF-IDF search over notes and PDFs']] },
  { id:'fintrack', name:'FinTrack', note:'Built at Mumbai Hacks',
    text:'Upload bank or UPI statements and see where the money goes. It sorts transactions, flags unusual spending, and has a chat coach for questions about your budget.',
    tech:['Python','TypeScript','React','Node.js','Express','scikit-learn','Isolation Forest','Groq','Streamlit','Pandas'], link:gh+'mumbai_hacks',
    layers:[['Statement import','CSV and PDF from banks and UPI apps'],['Categories','Rules and ML, with user corrections'],['Anomaly check','Isolation Forest on spending'],['Dashboard and coach','Trends, budgets and chat']] }
];

export const more = [
  { name:'Finance automation at Taxpert', text:'Multi-agent tools for financial statements, GST reconciliation and tender screening.', tech:['Python','n8n','AWS','Vertex AI'], tag:'Work' },
  { name:'Gistly', text:'Reads GitHub commits and explains them in plain language, with risk tags.', tech:['Python','FastAPI','LangChain','Gemini API','FAISS','Redis','PostgreSQL','Docker','Pydantic'], tag:'Private code' },
  { name:'expliRL', text:'Team-built explainable AI library: SHAP, LIME and reinforcement-learning counterfactuals.', tech:['Python','PyTorch','SHAP','LIME','FastAPI','scikit-learn'], link:'https://pypi.org/project/explirl/', tag:'PyPI' },
  { name:'MedScribe', text:'Transcribes a consultation live and fills in structured clinical fields.', tech:['Python','JavaScript','FastAPI','WebSockets','Whisper','Groq','Pydantic'], link:gh+'trrev' },
  { name:'AI Support Operations', text:'Triages support tickets and briefs account health, with its own evaluation suite.', tech:['Python','FastAPI','Pydantic','Groq','Streamlit','BM25'], link:gh+'ticket-triage-system' },
  { name:'QA-BOT', text:'Reviews support calls: who spoke, what was said, and when the mood dropped.', tech:['Python','Speech recognition','Sentiment analysis'], tag:'Private code' },
  { name:'HackNova', text:'Campus gate check that reads a QR code, a number plate and a face, in that order.', tech:['Python','YOLOv8','OpenCV','Tesseract OCR'], link:gh+'HackNova_ML' },
  { name:'Legal affidavit agent', text:'Drafts an affidavit from case facts, then checks its own output for errors.', tech:['Python','Groq','Streamlit'], link:gh+'brainwonders_assignment' },
  { name:'Insurance loss classifier', text:'Labels news as an insured loss only when the rules and the LLM agree. The rest goes to a person.', tech:['Python','Groq'], link:gh+'Roshan_Raundal_Exercise' },
  { name:'Zero-Trust Auto-Scaling', text:'Containers that scale with load, with isolated services and live monitoring.', tech:['Docker','Kubernetes','Prometheus','Grafana'], tag:'Private code' },
  { name:'IPFS-QuickVault', text:'Team project for file sharing, with each file’s fingerprint stored on Ethereum.', tech:['JavaScript','React','Node.js','Express','Solidity','Ethereum','IPFS','MySQL'] },
  { name:'Smart Underwriter', text:'Scores insurance applicants for risk and explains the result.', tech:['Python','TypeScript','React','Streamlit','Gemini API'] },
  { name:'ReWear', text:'Clothing swap platform with points. I led the team at the Odoo Hackathon.', tech:['Python','Django','Bootstrap','SQLite'], link:gh+'rewear-community-clothing-exchange' },
  { name:'Student Management System', text:'Student records with photo upload, search and validation.', tech:['TypeScript','React','Node.js','Express','PostgreSQL','Tailwind CSS'], link:gh+'student-management-system' }
];

export const groups = [
  ['AI and machine learning',['LangChain','FAISS','Gemini API','Groq','Vertex AI','PyTorch','scikit-learn','Isolation Forest','Prophet','SHAP','LIME','BM25']],
  ['Vision and speech',['OpenCV','YOLOv8','Tesseract OCR','Whisper','Speech recognition','Sentiment analysis']],
  ['Backend',['Python','FastAPI','Flask','Django','Node.js','Express','Pydantic','SQLAlchemy','WebSockets','Pandas']],
  ['Data',['PostgreSQL','MySQL','MongoDB','Redis','SQLite']],
  ['Cloud and infrastructure',['AWS','Docker','Kubernetes','Prometheus','Grafana','n8n']],
  ['Frontend and web3',['TypeScript','JavaScript','React','Tailwind CSS','Bootstrap','Streamlit','Solidity','Ethereum','IPFS']]
];
