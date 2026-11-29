import { useEffect } from "react";

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = `Portfolio | ${title}`;
  }, [title]);
}
