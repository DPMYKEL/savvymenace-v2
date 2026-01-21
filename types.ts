
export interface Stock {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  author: string;
  date: string;
  category: 'Market' | 'Crypto' | 'Tech' | 'Economy';
  imageUrl: string;
}

export interface MarketOutlook {
  sentiment: 'Bullish' | 'Bearish' | 'Neutral';
  commentary: string;
  keyTakeaways: string[];
}
