import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const titles: Record<string, string> = {
  "/about": "About Us",
  "/programs": "Programmes",
  "/vision": "Vision and Mission",
  "/gallery": "Gallery",
  "/contact": "Contact Us",
};

const RouteEffects = () => {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    document.title = titles[pathname]
      ? `${titles[pathname]} | BeSTEM Innovation Hub`
      : "BeSTEM Innovation Hub - Igniting STEM Education in Ghana";
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    // ProgramDetails scrolls itself when ?program= is set
    else if (!search.includes("program=")) window.scrollTo(0, 0);
  }, [pathname, search, hash]);

  return null;
};

export default RouteEffects;
