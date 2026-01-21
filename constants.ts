
import { Stock, NewsArticle } from './types';

export const INITIAL_STOCKS: Stock[] = [
  { symbol: 'AAPL', price: 189.43, change: 1.25, changePercent: 0.67 },
  { symbol: 'TSLA', price: 175.22, change: -4.30, changePercent: -2.39 },
  { symbol: 'BTC', price: 67432.10, change: 1205.40, changePercent: 1.82 },
  { symbol: 'NVDA', price: 875.28, change: 12.45, changePercent: 1.44 },
  { symbol: 'GOOGL', price: 154.20, change: 0.15, changePercent: 0.10 },
  { symbol: 'MSFT', price: 415.32, change: -2.10, changePercent: -0.50 },
  { symbol: 'ETH', price: 3450.15, change: 85.20, changePercent: 2.53 },
  { symbol: 'AMZN', price: 178.10, change: 1.12, changePercent: 0.63 },
  { symbol: 'META', price: 498.30, change: -5.40, changePercent: -1.07 },
  { symbol: 'AMD', price: 162.40, change: 3.20, changePercent: 2.01 },
];

export const MOCK_NEWS: NewsArticle[] = [
  {
    id: '1',
    title: 'The Menace Strategy: Why High Volatility is Your Best Friend',
    summary: 'Investors are fearing the VIX, but savvy traders are using the swings to capture massive alpha in the tech sector.',
    author: 'Savvy M.',
    date: '2 hours ago',
    category: 'Market',
    imageUrl: 'https://picsum.photos/seed/finance1/800/450'
  },
  {
    id: '2',
    title: 'Bitcoin Nears All-Time Highs as ETF Inflows Surge',
    summary: 'Institutional demand for digital gold shows no signs of slowing down despite hawkish Fed comments.',
    author: 'Crypto Rick',
    date: '4 hours ago',
    category: 'Crypto',
    imageUrl: 'https://picsum.photos/seed/crypto2/800/450'
  },
  {
    id: '3',
    title: 'AI Revolution: Winners and Losers in the Q3 Earnings Race',
    summary: 'Not every AI play is a winner. We breakdown the fundamental shifts in semiconductor demand.',
    author: 'Tech Insight',
    date: '6 hours ago',
    category: 'Tech',
    imageUrl: 'https://picsum.photos/seed/tech3/800/450'
  }
];
