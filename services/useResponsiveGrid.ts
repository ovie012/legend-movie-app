import { useWindowDimensions } from "react-native";

// Content never gets wider than this, so large screens stay readable.
export const MAX_CONTENT_WIDTH = 1100;
export const SCREEN_PADDING = 20;
export const GRID_GAP = 16;

const columnsFor = (width: number) => {
    if (width < 600) return 3;
    if (width < 900) return 4;
    if (width < 1200) return 5;
    return 6;
};

// Works out how many poster columns fit and how wide each card should be.
const useResponsiveGrid = () => {
    const { width } = useWindowDimensions();

    const contentWidth = Math.min(width, MAX_CONTENT_WIDTH) - SCREEN_PADDING * 2;
    const columns = columnsFor(width);
    const cardWidth = Math.floor((contentWidth - GRID_GAP * (columns - 1)) / columns);

    return { width, contentWidth, columns, cardWidth, isWide: width >= 768 };
};

export default useResponsiveGrid;
