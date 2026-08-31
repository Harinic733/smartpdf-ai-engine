/**
 * Executive Document Summarization Engine
 */

class AISummarizerEngine {
  constructor() {}

  generateSummary(pagesData) {
    if (!pagesData || pagesData.length === 0) {
      return { executiveOverview: "No document data parsed.", keyTakeaways: [], topKeywords: [], totalWords: 0 };
    }

    let allText = "";
    let totalWords = 0;
    const wordFreq = new Map();
    const stopWords = new Set(["the","and","for","that","this","with","from","your","have","more","will","an","are","was","were","been","which","their","they","what","when","where","who","how","all","any","both","each","few","more","most","other","some","such","no","nor","not","only","own","same","so","than","too","very","can","just","should","now"]);

    pagesData.forEach(p => {
      allText += " " + p.text;
      totalWords += p.wordCount;

      const words = p.text.toLowerCase().replace(/[^a-z0-9]/g, ' ').split(/\s+/);
      words.forEach(w => {
        if (w.length > 3 && !stopWords.has(w)) {
          wordFreq.set(w, (wordFreq.get(w) || 0) + 1);
        }
      });
    });

    const sortedWords = Array.from(wordFreq.entries())
      .sort((a, b) => b[1] - a[1]).slice(0, 6).map(entry => entry[0].toUpperCase());

    const keyTakeaways = [];
    pagesData.forEach(p => {
      const sentences = p.text.split(/(?<=[.?!])\s+/);
      if (sentences.length > 0) {
        let bestSentence = sentences[0];
        sentences.forEach(s => {
          if (s.length > bestSentence.length && s.length < 150) bestSentence = s;
        });
        if (bestSentence.length > 30) {
          keyTakeaways.push({ pageNum: p.pageNum, text: bestSentence.trim() });
        }
      }
    });

    const firstPageSentences = pagesData[0].text.split(/(?<=[.?!])\s+/);
    const introText = firstPageSentences.slice(0, 2).join(' ');
    const executiveOverview = `Document contains ${pagesData.length} page(s) with approximately ${totalWords} words. Primary topics focus on ${sortedWords.slice(0, 3).join(', ')}. ${introText}`;

    return {
      executiveOverview: executiveOverview,
      keyTakeaways: keyTakeaways.slice(0, 5),
      topKeywords: sortedWords,
      totalWords: totalWords,
      totalPages: pagesData.length
    };
  }
}
