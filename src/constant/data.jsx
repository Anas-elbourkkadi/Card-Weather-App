import { useEffect, useState } from "react";
// import { ApiKey } from "./Apikey";



export const useWeather = () => {
    const [data, setData] = useState(null);
    const Apikey =import.meta.env.VITE_APP_API_KEY;

    useEffect(() => {
        const fetchData = async () => {
            const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=casablanca&appid=${Apikey}&units=metric`);
            setData(await res.json());
        };
        fetchData();
    }, []);
    console.log(data)
    return data;
};




