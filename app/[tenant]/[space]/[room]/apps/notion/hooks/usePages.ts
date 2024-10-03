import { useEffect, useState } from "react";
import axios from "axios";
import { PAGE_DATA } from "data/page";

const usePages = () => {
  const [pages, setPages] = useState(null);
  useEffect(() => {
    const token = sessionStorage.getItem("notion_token");
    const response = axios.post("http://localhost:8080/notion/pages", {
      token,
    });
    console.log(response);
  }, []);
  return PAGE_DATA;
};

export default usePages;
