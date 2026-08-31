# SmartPDF AI • Multi-Document Parser, Summarizer & Q&A Engine 🧠📄

![Domain](https://img.shields.io/badge/Domain-AI%20SaaS%20%2F%20NLP-indigo)
![Algorithm](https://img.shields.io/badge/Algorithm-Vector%20Search%20%2F%20Cosine%20Similarity-blue)
![Architecture](https://img.shields.io/badge/Architecture-RAG%20Document%20Intelligence-purple)
![Language](https://img.shields.io/badge/Language-JavaScript%20%2F%20HTML5-orange)

A **production-grade AI Document Intelligence Web Application** built for multi-document text parsing, executive summarization, and semantic vector Q&A with exact **Page Number Citations**.

This tool allows users to drag & drop any PDF document (research papers, datasheets, contracts), extracts structured text streams, computes **TF-IDF & Cosine Similarity vectors**, and answers questions with page-accurate evidence.

---

## 🏛️ System Architecture

* **Client-Side PDF Text Extraction Engine (`pdf_parser.js`):** Parses multi-page PDF documents page by page, cleaning text streams, whitespace, and structural page metadata.
* **TF-IDF Vector Indexer & Cosine Similarity (`search_engine.js`):** Segments text into indexed document chunks. Computes Term Frequency-Inverse Document Frequency (TF-IDF) vectors and ranks paragraphs against search queries using **Cosine Similarity Math**:
  $$S_C(A, B) = \frac{A \cdot B}{\|A\| \|B\|} = \frac{\sum_{i=1}^{n} A_i B_i}{\sqrt{\sum_{i=1}^{n} A_i^2} \sqrt{\sum_{i=1}^{n} B_i^2}}$$
* **Extractive Executive Summarizer (`ai_summarizer.js`):** Generates document executive overviews, word frequency statistics, and key takeaway bullets tagged with exact page numbers.
* **Interactive Web Application UI (`index.html`):** Modern glassmorphic dark UI with drag-and-drop dropzone, live page counter, sample document runner, AI chatbot console with **[Page #] Citation Badges**, and downloadable text report export.

---

## 💻 How to Run (100% Free in Browser)

1. Open [`index.html`](./index.html) in any web browser.
2. Click **Load Sample ECE Datasheet 🧪** to test the system instantly with pre-loaded data!
3. Or drag and drop any of your own PDF files (textbooks, papers, reports).
4. Type questions in the Q&A box (e.g. *"What is the operating voltage?"*) to receive instant answers with **Page Citations**!

---

## 📝 Resume Bullet Points

* **SmartPDF AI Document Intelligence & Vector Q&A Engine** *(JavaScript, RAG Architecture, Vector Search, Cosine Similarity, HTML5)*
  * Built a full-stack AI document processing web application featuring multi-page PDF text extraction, executive summarization, and vector search.
  * Implemented TF-IDF vectorization and Cosine Similarity algorithms to rank document chunks and return page-accurate citations.
  * Designed an interactive AI Q&A chatbot console and automated executive summary generator with downloadable report export.
