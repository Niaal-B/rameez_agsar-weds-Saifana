export type Stage = 'intro' | 'closed' | 'opening' | 'revealed';

export type WishItem = {
  name: string;
  message: string;
  timestamp?: string;
};