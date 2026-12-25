const gh = 'https://github.com/roshanraundal15/';

// Main projects, in page order. The page text for these is in index.html.
export const featured = [
  { id:'gistly', name:'Gistly', note:'AI commit analysis with LangChain and RAG', tech:['Python','LangChain','RAG','FastAPI','Gemini API','FAISS','Redis','PostgreSQL','Docker','Pydantic'] },
  { id:'rag', name:'Multi-Agent RAG', note:'Ask a database in plain English', tech:['Python','Multi-agent systems','RAG','FastAPI','PostgreSQL','SQLAlchemy','Pydantic','scikit-learn','Groq'], link:gh+'axs_assignment' },
  { id:'bazaar', name:'Bazaar Bataye', note:'Runner Up, GDG Cloud Mumbai hackathon', tech:['Python','TypeScript','React','Tailwind CSS','Streamlit','Prophet','Gemini API','Vertex AI','OpenCV'] },
  { id:'support', name:'AI Support Operations', note:'LLM triage with its own evaluation suite', tech:['Python','LLM evaluation','FastAPI','Pydantic','Groq','Streamlit','BM25'], link:gh+'ticket-triage-system' },
  { id:'strix', name:'Strix AI', note:'Finalist, HackUp', tech:['Python','JavaScript','Flask','React','MongoDB','scikit-learn','Isolation Forest'], link:gh+'StrixAI' }
];

export const jobs = [
  { id:'job-fs', name:'Financial statements', note:'Trial balance to Schedule III statements, at Taxpert', tech:['Python','Multi-agent systems','Vertex AI','Streamlit'] },
  { id:'job-gst', name:'GST reconciliation', note:'Books against GSTR-9, 9C and 8A, at Taxpert', tech:['Python','Streamlit','PostgreSQL'] },
  { id:'job-tender', name:'Tender screening', note:'Scores tenders for eligibility, at Taxpert', tech:['n8n','Python','Multi-agent systems'] },
  { id:'job-notice', name:'GST notice replies', note:'Drafts replies for an accountant to review, at Taxpert', tech:['Python','Streamlit','Local LLM'] },
  { id:'job-itr', name:'Income tax returns', note:'Prepares the return file from client documents, at Taxpert', tech:['Python','Streamlit','Embeddings','PostgreSQL'] },
  { id:'job-crm', name:'Client CRM', note:'Clients, leads and tracked email campaigns, at Taxpert', tech:['PostgreSQL','Amazon SES','AWS'] }
];

export const more = [
  { name:'FinTrack', text:'Sorts bank and UPI transactions, flags unusual spending and answers budget questions.', tech:['Python','TypeScript','React','Node.js','Express','scikit-learn','Isolation Forest','Groq','Streamlit','Pandas'], link:gh+'mumbai_hacks' },
  { name:'expliRL', text:'Team-built explainable AI library: SHAP, LIME and reinforcement-learning counterfactuals.', tech:['Python','PyTorch','SHAP','LIME','FastAPI','scikit-learn'], link:'https://pypi.org/project/explirl/', tag:'PyPI' },
  { name:'MedScribe', text:'Transcribes a consultation live and fills in structured clinical fields.', tech:['Python','JavaScript','FastAPI','WebSockets','Whisper','Groq','Pydantic'], link:gh+'trrev' },
  { name:'QA-BOT', text:'Reviews support calls: who spoke, what was said, and when the mood dropped.', tech:['Python','Speech recognition','Sentiment analysis'], tag:'Private code' },
  { name:'HackNova', text:'Campus gate check that reads a QR code, a number plate and a face, in that order.', tech:['Python','YOLOv8','OpenCV','Tesseract OCR'], link:gh+'HackNova_ML' },
  { name:'Legal affidavit agent', text:'Drafts an affidavit from case facts, then checks its own output for errors.', tech:['Python','LLM evaluation','Groq','Streamlit'], link:gh+'brainwonders_assignment' },
  { name:'Insurance loss classifier', text:'Labels news as an insured loss only when the rules and the LLM agree. The rest goes to a person.', tech:['Python','Groq'], link:gh+'Roshan_Raundal_Exercise' },
  { name:'Zero-Trust Auto-Scaling', text:'Containers that scale with load, with isolated services and live monitoring.', tech:['Docker','Kubernetes','Prometheus','Grafana'], tag:'Private code' },
  { name:'IPFS-QuickVault', text:'Team project for file sharing, with each file’s fingerprint stored on Ethereum.', tech:['JavaScript','React','Node.js','Express','Solidity','Ethereum','IPFS','MySQL'] }
];

export const groups = [
  ['AI and machine learning',['LangChain','RAG','Multi-agent systems','LLM evaluation','FAISS','Gemini API','Groq','Vertex AI','PyTorch','scikit-learn','Isolation Forest','Prophet','SHAP','LIME','BM25','Local LLM','Embeddings']],
  ['Vision and speech',['OpenCV','YOLOv8','Tesseract OCR','Whisper','Speech recognition','Sentiment analysis']],
  ['Backend',['Python','FastAPI','Flask','Node.js','Express','Pydantic','SQLAlchemy','WebSockets','Pandas']],
  ['Data',['PostgreSQL','MySQL','MongoDB','Redis']],
  ['Cloud and infrastructure',['AWS','Amazon SES','Docker','Kubernetes','Prometheus','Grafana','n8n']],
  ['Frontend and web3',['TypeScript','JavaScript','React','Tailwind CSS','Streamlit','Solidity','Ethereum','IPFS']]
];
