import { createContext, useContext, useState, ReactNode } from 'react';
import { ItemReview, ReviewStats } from '../types';

interface ReviewsContextType {
    reviews: ItemReview[];
    addReview: (review: Omit<ItemReview, 'id' | 'timestamp' | 'helpful'>) => void;
    getReviewsByItem: (itemId: string, itemType: ItemReview['itemType']) => ItemReview[];
    getUserReviews: (userId: string) => ItemReview[];
    getReviewStats: (itemId: string, itemType: ItemReview['itemType']) => ReviewStats;
    updateReview: (reviewId: string, updates: Partial<ItemReview>) => void;
    deleteReview: (reviewId: string) => void;
    toggleHelpful: (reviewId: string) => void;
}

const ReviewsContext = createContext<ReviewsContextType | undefined>(undefined);

// Iniciando com reviews vazios - dados virão do banco de dados
const MOCK_REVIEWS: ItemReview[] = [];

export function ReviewsProvider({ children }: { children: ReactNode }) {
    const [reviews, setReviews] = useState<ItemReview[]>(MOCK_REVIEWS);

    const addReview = (review: Omit<ItemReview, 'id' | 'timestamp' | 'helpful'>) => {
        const newReview: ItemReview = {
            ...review,
            id: `rev-${Date.now()}`,
            timestamp: new Date().toISOString(),
            helpful: 0,
        };
        setReviews(prev => [newReview, ...prev]);
    };

    const getReviewsByItem = (itemId: string, itemType: ItemReview['itemType']) => {
        return reviews
            .filter(r => r.itemId === itemId && r.itemType === itemType)
            .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    };

    const getUserReviews = (userId: string) => {
        return reviews
            .filter(r => r.author.id === userId)
            .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    };

    const getReviewStats = (itemId: string, itemType: ItemReview['itemType']): ReviewStats => {
        const itemReviews = getReviewsByItem(itemId, itemType);

        if (itemReviews.length === 0) {
            return {
                average: 0,
                count: 0,
                distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
            };
        }

        const distribution: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        let sum = 0;

        itemReviews.forEach(review => {
            distribution[review.rating]++;
            sum += review.rating;
        });

        return {
            average: sum / itemReviews.length,
            count: itemReviews.length,
            distribution
        };
    };

    const updateReview = (reviewId: string, updates: Partial<ItemReview>) => {
        setReviews(prev => prev.map(r => r.id === reviewId ? { ...r, ...updates } : r));
    };

    const deleteReview = (reviewId: string) => {
        setReviews(prev => prev.filter(r => r.id !== reviewId));
    };

    const toggleHelpful = (reviewId: string) => {
        setReviews(prev => prev.map(r =>
            r.id === reviewId ? { ...r, helpful: r.helpful + 1 } : r
        ));
    };

    return (
        <ReviewsContext.Provider value={{
            reviews,
            addReview,
            getReviewsByItem,
            getUserReviews,
            getReviewStats,
            updateReview,
            deleteReview,
            toggleHelpful
        }}>
            {children}
        </ReviewsContext.Provider>
    );
}

export function useReviews() {
    const context = useContext(ReviewsContext);
    if (!context) {
        throw new Error('useReviews must be used within ReviewsProvider');
    }
    return context;
}
