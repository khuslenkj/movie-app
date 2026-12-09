import { createContext } from "react";
import { ticketInfo } from "./MoviesCheckout";

export const ticketContext = createContext<ticketInfo[]>([])
