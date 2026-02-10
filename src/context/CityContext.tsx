import React, { createContext, useContext, useState, ReactNode } from 'react';
import { City } from '../types';

interface CityContextType {
    selectedCity: City | null;
    selectCity: (city: City) => void;
}

const CityContext = createContext<CityContextType | undefined>(undefined);

export const CityProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [selectedCity, setSelectedCity] = useState<City | null>(null);

    const selectCity = (city: City) => {
        setSelectedCity(city);
    };

    return (
        <CityContext.Provider value={{ selectedCity, selectCity }}>
            {children}
        </CityContext.Provider>
    );
};

export const useCity = () => {
    const context = useContext(CityContext);
    if (!context) {
        throw new Error('useCity must be used within a CityProvider');
    }
    return context;
};
