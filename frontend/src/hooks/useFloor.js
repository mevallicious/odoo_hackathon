import { useContext } from 'react';
import { FloorContext } from '../state/FloorContext';
// Import your Level 1 API functions (assuming you made a floorService.js!)
import { getLayout as apiGetLayout } from '../api/floor.api';

export default function useFloor() {
    const context = useContext(FloorContext);

    // 1. Fetch the restaurant layout (all floors and tables)
    async function loadLayout() {
        const response = await apiGetLayout();
        
        // Save the array of floors/tables into the global state
        context.setFloors(response.data);
        return response.data;
    }

    // 2. Select a table when the Waiter taps on it
    function selectTable(table) {
        context.setSelectedTable(table);
    }

    // 3. Clear selection (e.g., when going back to the main map)
    function clearSelection() {
        context.setSelectedTable(null);
    }

    return {
        floors: context.floors,
        selectedTable: context.selectedTable,
        loadLayout,
        selectTable,
        clearSelection
    };
}