import { useEffect } from 'react';

// Hook fallback logic for scroll revealing (if framer motion variants aren't used direct inside components)
export const useScrollReveal = () => {
    // Usually implemented actively inside sections via react-intersection-observer
    // Or added generic aos-like class injection here
    useEffect(() => {
        // generic scroll handling if needed
    }, []);
};
