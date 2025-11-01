import quotesData from '../quotes.json';

export interface Quote {
  quote: string;
  author: string;
  quote_kr: string;
  author_kr: string;
  category?: string;
}

const quotes: Quote[] = quotesData as Quote[];

/**
 * Get a random quote
 */
export function getRandomQuote(): Quote {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

/**
 * Get all quotes
 */
export function getAllQuotes(): Quote[] {
  return quotes;
}

/**
 * Get quotes by author (searches both English and Korean names)
 */
export function getQuotesByAuthor(author: string): Quote[] {
  const searchTerm = author.toLowerCase();
  return quotes.filter(q => 
    q.author.toLowerCase().includes(searchTerm) || 
    q.author_kr.includes(author)
  );
}

/**
 * Get quotes by category
 */
export function getQuotesByCategory(category: string): Quote[] {
  return quotes.filter(q => 
    q.category?.toLowerCase() === category.toLowerCase()
  );
}

/**
 * Get a random quote from a specific category
 */
export function getRandomQuoteByCategory(category: string): Quote | null {
  const categoryQuotes = getQuotesByCategory(category);
  if (categoryQuotes.length === 0) return null;
  
  const randomIndex = Math.floor(Math.random() * categoryQuotes.length);
  return categoryQuotes[randomIndex];
}

/**
 * Search quotes by keyword (searches in both English and Korean text)
 */
export function searchQuotes(keyword: string): Quote[] {
  const searchTerm = keyword.toLowerCase();
  return quotes.filter(q =>
    q.quote.toLowerCase().includes(searchTerm) ||
    q.quote_kr.includes(keyword) ||
    q.author.toLowerCase().includes(searchTerm) ||
    q.author_kr.includes(keyword)
  );
}

/**
 * Get all unique categories
 */
export function getCategories(): string[] {
  const categories = new Set<string>();
  quotes.forEach(q => {
    if (q.category) categories.add(q.category);
  });
  return Array.from(categories).sort();
}

/**
 * Get total number of quotes
 */
export function getQuoteCount(): number {
  return quotes.length;
}

/**
 * Get quote count by category
 */
export function getQuoteCountByCategory(): Record<string, number> {
  const counts: Record<string, number> = {};
  quotes.forEach(q => {
    if (q.category) {
      counts[q.category] = (counts[q.category] || 0) + 1;
    }
  });
  return counts;
}

export default {
  getRandomQuote,
  getAllQuotes,
  getQuotesByAuthor,
  getQuotesByCategory,
  getRandomQuoteByCategory,
  searchQuotes,
  getCategories,
  getQuoteCount,
  getQuoteCountByCategory,
  quotes
};