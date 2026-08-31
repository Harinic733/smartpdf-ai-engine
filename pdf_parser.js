/**
 * Client-Side PDF Text Extraction & Structural Parsing Engine
 * Domain: Document Intelligence & NLP
 */

class PDFParserEngine {
  constructor() {
    this.pagesData = [];
    this.fullText = "";
    this.pdfDoc = null;
  }

  async parsePDF(arrayBuffer) {
    this.pagesData = [];
    this.fullText = "";

    if (typeof pdfjsLib !== 'undefined') {
      pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js';
    }

    try {
      this.pdfDoc = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      const numPages = this.pdfDoc.numPages;

      for (let i = 1; i <= numPages; i++) {
        const page = await this.pdfDoc.getPage(i);
        const textContent = await page.getTextContent();
        
        let pageText = textContent.items.map(item => item.str).join(' ');
        pageText = pageText.replace(/\s+/g, ' ').trim();

        if (pageText.length > 0) {
          const tokens = pageText.toLowerCase().split(/\W+/).filter(t => t.length > 2);
          this.pagesData.push({
            pageNum: i,
            text: pageText,
            tokens: tokens,
            wordCount: pageText.split(' ').length
          });
          this.fullText += ` [Page ${i}] ` + pageText;
        }
      }

      return {
        numPages: numPages,
        totalPagesParsed: this.pagesData.length,
        totalWords: this.fullText.split(' ').length,
        pages: this.pagesData
      };
    } catch (err) {
      console.error("PDF Parsing Error:", err);
      throw err;
    }
  }

  getPages() {
    return this.pagesData;
  }
}
