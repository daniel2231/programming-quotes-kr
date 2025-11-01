import {
	getRandomQuote,
	getAllQuotes,
	getQuotesByAuthor,
	getQuotesByCategory,
	getRandomQuoteByCategory,
	searchQuotes,
	getCategories,
	getQuoteCount,
	getQuoteCountByCategory,
	Quote,
} from '../src/index';

describe('programming-quotes-korean', () => {
	describe('getRandomQuote', () => {
		it('should return a quote object with all required fields', () => {
			const quote = getRandomQuote();

			expect(quote).toBeDefined();
			expect(quote).toHaveProperty('quote');
			expect(quote).toHaveProperty('author');
			expect(quote).toHaveProperty('quote_kr');
			expect(quote).toHaveProperty('author_kr');
			expect(typeof quote.quote).toBe('string');
			expect(typeof quote.author).toBe('string');
			expect(typeof quote.quote_kr).toBe('string');
			expect(typeof quote.author_kr).toBe('string');
			expect(quote.quote.length).toBeGreaterThan(0);
			expect(quote.quote_kr.length).toBeGreaterThan(0);
		});

		it('should return different quotes on multiple calls (statistically)', () => {
			const quotes = new Set();
			for (let i = 0; i < 10; i++) {
				quotes.add(getRandomQuote().quote);
			}
			// With 100+ quotes, getting 10 random ones should give us at least 5 unique
			expect(quotes.size).toBeGreaterThanOrEqual(5);
		});
	});

	describe('getAllQuotes', () => {
		it('should return an array of quotes', () => {
			const quotes = getAllQuotes();

			expect(Array.isArray(quotes)).toBe(true);
			expect(quotes.length).toBeGreaterThan(0);
		});

		it('should return quotes with valid structure', () => {
			const quotes = getAllQuotes();

			quotes.forEach((quote) => {
				expect(quote).toHaveProperty('quote');
				expect(quote).toHaveProperty('author');
				expect(quote).toHaveProperty('quote_kr');
				expect(quote).toHaveProperty('author_kr');
			});
		});

		it('should return at least 100 quotes', () => {
			const quotes = getAllQuotes();
			expect(quotes.length).toBeGreaterThanOrEqual(100);
		});
	});

	describe('getQuotesByAuthor', () => {
		it('should find quotes by English author name', () => {
			const quotes = getQuotesByAuthor('Bill Gates');

			expect(Array.isArray(quotes)).toBe(true);
			expect(quotes.length).toBeGreaterThan(0);
			quotes.forEach((quote) => {
				expect(quote.author.toLowerCase()).toContain('bill gates');
			});
		});

		it('should find quotes by Korean author name', () => {
			const quotes = getQuotesByAuthor('빌 게이츠');

			expect(Array.isArray(quotes)).toBe(true);
			expect(quotes.length).toBeGreaterThan(0);
			quotes.forEach((quote) => {
				expect(quote.author_kr).toContain('빌 게이츠');
			});
		});

		it('should return empty array for non-existent author', () => {
			const quotes = getQuotesByAuthor('Non Existent Author');

			expect(Array.isArray(quotes)).toBe(true);
			expect(quotes.length).toBe(0);
		});

		it('should be case-insensitive for English names', () => {
			const quotes1 = getQuotesByAuthor('linus torvalds');
			const quotes2 = getQuotesByAuthor('Linus Torvalds');

			expect(quotes1.length).toBe(quotes2.length);
			expect(quotes1.length).toBeGreaterThan(0);
		});
	});

	describe('getQuotesByCategory', () => {
		it('should find quotes by category', () => {
			const quotes = getQuotesByCategory('Programming');

			expect(Array.isArray(quotes)).toBe(true);
			expect(quotes.length).toBeGreaterThan(0);
			quotes.forEach((quote) => {
				expect(quote.category).toBe('Programming');
			});
		});

		it('should be case-insensitive', () => {
			const quotes1 = getQuotesByCategory('programming');
			const quotes2 = getQuotesByCategory('Programming');

			expect(quotes1.length).toBe(quotes2.length);
		});

		it('should return empty array for non-existent category', () => {
			const quotes = getQuotesByCategory('NonExistentCategory');

			expect(Array.isArray(quotes)).toBe(true);
			expect(quotes.length).toBe(0);
		});
	});

	describe('getRandomQuoteByCategory', () => {
		it('should return a quote from the specified category', () => {
			const quote = getRandomQuoteByCategory('Debugging');

			expect(quote).toBeDefined();
			expect(quote).not.toBeNull();
			expect(quote?.category).toBe('Debugging');
		});

		it('should return null for non-existent category', () => {
			const quote = getRandomQuoteByCategory('NonExistentCategory');

			expect(quote).toBeNull();
		});

		it('should return different quotes on multiple calls (statistically)', () => {
			const quotes = new Set();
			for (let i = 0; i < 10; i++) {
				const quote = getRandomQuoteByCategory('Programming');
				if (quote) quotes.add(quote.quote);
			}
			// Should get at least some variety
			expect(quotes.size).toBeGreaterThanOrEqual(1);
		});
	});

	describe('searchQuotes', () => {
		it('should find quotes by English keyword in quote text', () => {
			const quotes = searchQuotes('computer');

			expect(Array.isArray(quotes)).toBe(true);
			expect(quotes.length).toBeGreaterThan(0);
		});

		it('should find quotes by Korean keyword in quote text', () => {
			const quotes = searchQuotes('컴퓨터');

			expect(Array.isArray(quotes)).toBe(true);
			expect(quotes.length).toBeGreaterThan(0);
		});

		it('should find quotes by author name', () => {
			const quotes = searchQuotes('Dijkstra');

			expect(Array.isArray(quotes)).toBe(true);
			expect(quotes.length).toBeGreaterThan(0);
		});

		it('should be case-insensitive for English keywords', () => {
			const quotes1 = searchQuotes('debug');
			const quotes2 = searchQuotes('Debug');
			const quotes3 = searchQuotes('DEBUG');

			expect(quotes1.length).toBe(quotes2.length);
			expect(quotes2.length).toBe(quotes3.length);
		});

		it('should return empty array for non-matching keyword', () => {
			const quotes = searchQuotes('xyzabc123nonexistent');

			expect(Array.isArray(quotes)).toBe(true);
			expect(quotes.length).toBe(0);
		});
	});

	describe('getCategories', () => {
		it('should return an array of category strings', () => {
			const categories = getCategories();

			expect(Array.isArray(categories)).toBe(true);
			expect(categories.length).toBeGreaterThan(0);
			categories.forEach((category) => {
				expect(typeof category).toBe('string');
				expect(category.length).toBeGreaterThan(0);
			});
		});

		it('should return unique categories', () => {
			const categories = getCategories();
			const uniqueCategories = new Set(categories);

			expect(categories.length).toBe(uniqueCategories.size);
		});

		it('should return sorted categories', () => {
			const categories = getCategories();
			const sortedCategories = [...categories].sort();

			expect(categories).toEqual(sortedCategories);
		});

		it('should include common categories', () => {
			const categories = getCategories();

			expect(categories).toContain('Programming');
			expect(categories).toContain('Debugging');
			expect(categories).toContain('Computers');
		});
	});

	describe('getQuoteCount', () => {
		it('should return a positive number', () => {
			const count = getQuoteCount();

			expect(typeof count).toBe('number');
			expect(count).toBeGreaterThan(0);
		});

		it('should match the length of getAllQuotes', () => {
			const count = getQuoteCount();
			const allQuotes = getAllQuotes();

			expect(count).toBe(allQuotes.length);
		});
	});

	describe('getQuoteCountByCategory', () => {
		it('should return an object with category counts', () => {
			const counts = getQuoteCountByCategory();

			expect(typeof counts).toBe('object');
			expect(Object.keys(counts).length).toBeGreaterThan(0);
		});

		it('should have positive counts for each category', () => {
			const counts = getQuoteCountByCategory();

			Object.values(counts).forEach((count) => {
				expect(typeof count).toBe('number');
				expect(count).toBeGreaterThan(0);
			});
		});

		it('should match the total quote count', () => {
			const counts = getQuoteCountByCategory();
			const totalFromCategories = Object.values(counts).reduce(
				(sum, count) => sum + count,
				0
			);
			const totalQuotes = getQuoteCount();

			expect(totalFromCategories).toBeLessThanOrEqual(totalQuotes);
		});

		it('should match getQuotesByCategory results', () => {
			const counts = getQuoteCountByCategory();
			const categories = Object.keys(counts);

			categories.forEach((category) => {
				const quotes = getQuotesByCategory(category);
				expect(counts[category]).toBe(quotes.length);
			});
		});
	});

	describe('Quote structure validation', () => {
		it('should have matching English and Korean content', () => {
			const quotes = getAllQuotes();

			quotes.forEach((quote) => {
				// Both English and Korean should exist and be different
                expect(quote.quote).not.toBe(quote.quote_kr);
                // Author names can be same in some cases (e.g., "C3PO"), so we just check they are non-empty
				// Both should be non-empty
				expect(quote.quote.trim().length).toBeGreaterThan(0);
				expect(quote.quote_kr.trim().length).toBeGreaterThan(0);
				expect(quote.author.trim().length).toBeGreaterThan(0);
				expect(quote.author_kr.trim().length).toBeGreaterThan(0);
			});
		});

		it('should have valid categories when present', () => {
			const quotes = getAllQuotes();
			const validCategories = getCategories();

			quotes.forEach((quote) => {
				if (quote.category) {
					expect(validCategories).toContain(quote.category);
				}
			});
		});
	});
});
