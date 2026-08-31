/**
 * Vector Search & Cosine Similarity Engine
 * Formula: CosineSimilarity(A, B) = (A . B) / (||A|| * ||B||)
 */

class VectorSearchEngine {
  constructor() {
    this.documents = [];
    this.vocabulary = new Set();
    this.idf = new Map();
  }

  indexPages(pagesData) {
    this.documents = [];
    this.vocabulary.clear();
    this.idf.clear();

    pagesData.forEach(page => {
      const paragraphs = page.text.split(/(?<=[.?!])\s+/);
      let currentChunk = "";

      paragraphs.forEach(para => {
        currentChunk += " " + para;
        if (currentChunk.length > 180) {
          const tokens = this.tokenize(currentChunk);
          tokens.forEach(t => this.vocabulary.add(t));
          
          this.documents.push({
            pageNum: page.pageNum,
            text: currentChunk.trim(),
            tokens: tokens
          });
          currentChunk = "";
        }
      });

      if (currentChunk.trim().length > 0) {
        const tokens = this.tokenize(currentChunk);
        tokens.forEach(t => this.vocabulary.add(t));
        this.documents.push({
          pageNum: page.pageNum,
          text: currentChunk.trim(),
          tokens: tokens
        });
      }
    });

    const numDocs = this.documents.length;
    this.vocabulary.forEach(term => {
      let docFreq = 0;
      this.documents.forEach(doc => {
        if (doc.tokens.includes(term)) docFreq++;
      });
      this.idf.set(term, Math.log((numDocs + 1) / (docFreq + 1)) + 1);
    });

    this.documents.forEach(doc => {
      doc.vector = this.computeTFIDF(doc.tokens);
    });
  }

  tokenize(text) {
    return text.toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .split(/\s+/)
      .filter(t => t.length > 2);
  }

  computeTFIDF(tokens) {
    const tf = new Map();
    tokens.forEach(t => tf.set(t, (tf.get(t) || 0) + 1));

    const vector = new Map();
    tf.forEach((count, term) => {
      const termFrequency = count / tokens.length;
      const idfVal = this.idf.get(term) || 1.0;
      vector.set(term, termFrequency * idfVal);
    });
    return vector;
  }

  cosineSimilarity(vecA, vecB) {
    let dotProduct = 0.0;
    let normA = 0.0;
    let normB = 0.0;

    vecA.forEach((valA, term) => {
      normA += valA * valA;
      if (vecB.has(term)) {
        dotProduct += valA * vecB.get(term);
      }
    });

    vecB.forEach(valB => { normB += valB * valB; });

    if (normA === 0 || normB === 0) return 0.0;
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  search(query, topK = 3) {
    const queryTokens = this.tokenize(query);
    const queryVec = this.computeTFIDF(queryTokens);

    const results = this.documents.map(doc => {
      const score = this.cosineSimilarity(queryVec, doc.vector);
      return { pageNum: doc.pageNum, text: doc.text, score: score };
    });

    results.sort((a, b) => b.score - a.score);
    const filtered = results.filter(r => r.score > 0.05).slice(0, topK);
    
    if (filtered.length === 0 && this.documents.length > 0) return [this.documents[0]];
    return filtered;
  }
}
