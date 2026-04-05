import React, { createContext, useState, useMemo } from 'react';

export const FloorContext = createContext();

export function FloorProvider({children}) {
    const [floors, setFloors] = useState([]); // This holds the [ {name: 'Rooftop', tables: [...] } ]
    const [selectedTable, setSelectedTable] = useState(null);

    const value = useMemo(function() {
        return {
            floors: floors,
            setFloors: setFloors,
            selectedTable: selectedTable,
            setSelectedTable: setSelectedTable
        };
    }, [floors, selectedTable]);

    return (
        <FloorContext.Provider value={value}>
            {children}
        </FloorContext.Provider>
    );
}