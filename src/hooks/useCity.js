import { useContext } from "react";
import { CityContext } from "../context/CityContext";

export function useCity() {
  return useContext(CityContext);
}
