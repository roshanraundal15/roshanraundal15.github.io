// Main projects, in page order. The page text for these is in index.html.
export const featured = [
  { id:'rag', name:'Multi-Agent RAG', note:'Ask a database in plain English', tech:['Python','Multi-agent systems','RAG','FastAPI','PostgreSQL','SQLAlchemy','Pydantic','scikit-learn','Groq'] },
  { id:'drone', name:'Drone Security Agent', note:'Turns drone patrols into alerts and answers', tech:['Python','LangChain','Gemini API','SQLite','OpenCV','Pydantic','Streamlit'] },
  { id:'bazaar', name:'Bazaar Bataye', note:'Runner Up, GDG Cloud Mumbai hackathon', tech:['Python','TypeScript','React','Tailwind CSS','Streamlit','Prophet','Gemini API','OpenCV'] },
  { id:'support', name:'AI Support Operations', note:'LLM triage with its own evaluation suite', tech:['Python','LLM evaluation','FastAPI','Pydantic','Groq','Streamlit','BM25'] },
  { id:'strix', name:'Strix AI', note:'Finalist, HackUp', tech:['Python','JavaScript','Flask','React','MongoDB','scikit-learn','Isolation Forest'] }
];

export const jobs = [
  { id:'job-fs', name:'Financial statements', note:'Trial balance to Schedule III statements', tech:['Python','Multi-agent systems','Vertex AI','Streamlit'] },
  { id:'job-gst', name:'GST reconciliation', note:'Books against GSTR-9, 9C and 8A', tech:['Python','Streamlit','PostgreSQL'] },
  { id:'job-tender', name:'Tender screening', note:'Scores tenders for eligibility', tech:['n8n','Python','Multi-agent systems'] }
];

export const more = [
  { name:'Gistly', text:'Team hackathon project that explains GitHub commits in plain language and gives each a risk level.', tech:['Python','Django','React','Tailwind CSS','Gemini API','SQLite'] },
  { name:'FinTrack', text:'Sorts bank and UPI transactions, flags unusual spending and answers budget questions.', tech:['Python','TypeScript','React','Node.js','Express','scikit-learn','Isolation Forest','Groq','Streamlit','Pandas'] },
  { name:'expliRL', text:'Team-built explainable AI library: SHAP, LIME and reinforcement-learning counterfactuals.', tech:['Python','PyTorch','SHAP','LIME','FastAPI','scikit-learn'], link:'https://pypi.org/project/explirl/', tag:'PyPI' },
  { name:'MedScribe', text:'Transcribes a consultation live and fills in structured clinical fields.', tech:['Python','JavaScript','FastAPI','WebSockets','Whisper','Groq','Pydantic'] },
  { name:'QA-BOT', text:'Reviews support calls: who spoke, what was said, and when the mood dropped.', tech:['Python','Speech recognition','Sentiment analysis'] },
  { name:'HackNova', text:'Campus gate check that reads a QR code, a number plate and a face, in that order.', tech:['Python','YOLOv8','OpenCV','Tesseract OCR'] },
  { name:'Legal affidavit agent', text:'Drafts an affidavit from case facts, then checks its own output for errors.', tech:['Python','LLM evaluation','Groq','Streamlit'] },
  { name:'Insurance loss classifier', text:'Labels news as an insured loss only when the rules and the LLM agree. The rest goes to a person.', tech:['Python','Groq'] },
  { name:'Zero-Trust Auto-Scaling', text:'Containers that scale with load, with isolated services and live monitoring.', tech:['Docker','Kubernetes','Prometheus','Grafana'] },
  { name:'IPFS-QuickVault', text:'Team project for file sharing, with each file’s fingerprint stored on Ethereum.', tech:['JavaScript','React','Node.js','Express','Solidity','Ethereum','MySQL'] }
];

export const groups = [
  ['AI and machine learning',['LangChain','RAG','Multi-agent systems','LLM evaluation','Gemini API','Groq','Vertex AI','PyTorch','scikit-learn','Isolation Forest','Prophet','SHAP','LIME','BM25']],
  ['Vision and speech',['OpenCV','YOLOv8','Tesseract OCR','Whisper','Speech recognition','Sentiment analysis']],
  ['Backend',['Python','FastAPI','Flask','Django','Node.js','Express','Pydantic','SQLAlchemy','WebSockets','Pandas']],
  ['Data',['PostgreSQL','MySQL','MongoDB','SQLite']],
  ['Cloud and infrastructure',['Docker','Kubernetes','Prometheus','Grafana','n8n']],
  ['Frontend and web3',['TypeScript','JavaScript','React','Tailwind CSS','Streamlit','Solidity','Ethereum']]
];
