import { useEffect, useState } from "react";
import axios from "axios";

const usePages = () => {
  const [pages, setPages] = useState(null);
  useEffect(() => {
    const token = sessionStorage.getItem("notion_token");
    const response = axios.post("http://localhost:8080/notion/pages", {
      token,
    });
    console.log(response);
  }, []);
  return pages;
};

export default usePages;
