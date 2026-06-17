import { createContext, useState } from "react";

export const CityContext = createContext(null);

export function CityProvider({ children }) {
  const [selectedCity, setSelectedCity] = useState(
    localStorage.getItem("city") || "Mumbai"
  );

  const changeCity = (city) => {
    localStorage.setItem("city", city);
    setSelectedCity(city);
  };

  return (
    <CityContext.Provider value={{ selectedCity, changeCity }}>
      {children}
    </CityContext.Provider>
  );
}
