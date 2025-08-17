import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
export function generateSessionId() {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }
  
  export function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
  
  export function parseEmailList(emailString) {
    return emailString
      .split(/[,;\s]+/)
      .map(email => email.trim())
      .filter(email => email && validateEmail(email));
  }