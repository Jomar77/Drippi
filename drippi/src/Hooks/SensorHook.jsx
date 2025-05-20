import { useEffect, useState } from "react";
import { getAllSoilData } from "../Services/SoilDataServices";

export default function useLiveSoilData() {
  const [data, setData] = useState([]);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        const result = await getAllSoilData();
        if (isMounted) setData(result);
      } catch (err) {
        // Optionally handle error
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 3000); // 3 seconds
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return data;
}