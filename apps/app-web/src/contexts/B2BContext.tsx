import { createContext, useContext, useState, ReactNode } from 'react';
import { Supplier, Quote, B2BConnection, B2BCategory, QuoteItem } from '../types/b2b';
import { MOCK_SUPPLIERS, MOCK_QUOTES, MOCK_CONNECTIONS, MOCK_B2B_CATEGORIES } from '../data/b2bMock';

interface B2BContextType {
    // Data
    suppliers: Supplier[];
    quotes: Quote[];
    connections: B2BConnection[];
    categories: B2BCategory[];

    // Quotes
    createQuote: (quote: Omit<Quote, 'id' | 'createdAt' | 'updatedAt'>) => void;
    updateQuoteStatus: (quoteId: string, status: Quote['status'], response?: string) => void;
    deleteQuote: (quoteId: string) => void;

    // Connections
    requestConnection: (supplierId: string, supplierName: string) => void;
    acceptConnection: (connectionId: string) => void;
    rejectConnection: (connectionId: string) => void;

    // Suppliers
    searchSuppliers: (query: string) => Supplier[];
    filterSuppliersByCategory: (category: string) => Supplier[];
}

const B2BContext = createContext<B2BContextType | undefined>(undefined);

export const B2BProvider = ({ children }: { children: ReactNode }) => {
    const [suppliers] = useState<Supplier[]>(MOCK_SUPPLIERS);
    const [quotes, setQuotes] = useState<Quote[]>(MOCK_QUOTES);
    const [connections, setConnections] = useState<B2BConnection[]>(MOCK_CONNECTIONS);
    const [categories] = useState<B2BCategory[]>(MOCK_B2B_CATEGORIES);

    const createQuote = (quoteData: Omit<Quote, 'id' | 'createdAt' | 'updatedAt'>) => {
        const newQuote: Quote = {
            ...quoteData,
            id: `quote-${Date.now()}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        setQuotes([newQuote, ...quotes]);
    };

    const updateQuoteStatus = (quoteId: string, status: Quote['status'], response?: string) => {
        setQuotes(quotes.map(q =>
            q.id === quoteId
                ? { ...q, status, response, updatedAt: new Date().toISOString() }
                : q
        ));
    };

    const deleteQuote = (quoteId: string) => {
        setQuotes(quotes.filter(q => q.id !== quoteId));
    };

    const requestConnection = (supplierId: string, supplierName: string) => {
        const newConnection: B2BConnection = {
            id: `conn-${Date.now()}`,
            business1Id: 'current-business',
            business1Name: 'Meu Restaurante',
            business2Id: supplierId,
            business2Name: supplierName,
            status: 'pending',
            createdAt: new Date().toISOString(),
        };
        setConnections([newConnection, ...connections]);
    };

    const acceptConnection = (connectionId: string) => {
        setConnections(connections.map(c =>
            c.id === connectionId
                ? { ...c, status: 'accepted', lastInteraction: new Date().toISOString() }
                : c
        ));
    };

    const rejectConnection = (connectionId: string) => {
        setConnections(connections.map(c =>
            c.id === connectionId ? { ...c, status: 'rejected' } : c
        ));
    };

    const searchSuppliers = (query: string): Supplier[] => {
        if (!query) return suppliers;
        const lowerQuery = query.toLowerCase();
        return suppliers.filter(s =>
            s.name.toLowerCase().includes(lowerQuery) ||
            s.description.toLowerCase().includes(lowerQuery) ||
            s.products.some(p => p.toLowerCase().includes(lowerQuery))
        );
    };

    const filterSuppliersByCategory = (category: string): Supplier[] => {
        if (!category || category === 'all') return suppliers;
        return suppliers.filter(s => s.category === category);
    };

    return (
        <B2BContext.Provider value={{
            suppliers,
            quotes,
            connections,
            categories,
            createQuote,
            updateQuoteStatus,
            deleteQuote,
            requestConnection,
            acceptConnection,
            rejectConnection,
            searchSuppliers,
            filterSuppliersByCategory,
        }}>
            {children}
        </B2BContext.Provider>
    );
};

export const useB2B = () => {
    const context = useContext(B2BContext);
    if (!context) {
        throw new Error('useB2B must be used within B2BProvider');
    }
    return context;
};
