import { useApp } from "../context/AppContext.jsx";
import { content } from "../data/content.js";
export function useContent() {
  const { language } = useApp();
  return content[language];
}
