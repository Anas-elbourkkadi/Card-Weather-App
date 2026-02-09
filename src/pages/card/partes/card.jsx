

import { useWeather } from "../../../constant/data";

const CardWeather = () => {
    const data = useWeather();
    if (!data) return <p>Loading...</p>;
    return (
        <div className="h-screen w-screen flex items-center justify-center capitalize">
            <div className="w-[30%]  bg-white rounded-lg shadow-2xl shadow-black">

                <div className="flex items-center py-3 ps-2 space-x-5 border-b-2 border-gray-500 mx-1">
                    <h1 className="text-5xl">{data.name}</h1>
                    <p className="pt-10 text-gray-500">may 28th 2023</p>
                </div>

                <div className="flex items-center gap-5">
                    <div className="ps-2 py-4 space-y-2 w-[50%]">
                        <h3 className="text-5xl">{data.main.temp}</h3>
                        <p>{data.weather[0].description}</p>
                        <div className="flex items-center space-x-5">
                            <p>min:{data.main.temp_max}</p>
                            <p>|</p>
                            <p>max:{data.main.temp_min}</p>
                        </div>

                    </div>

                    <div className="w-[40%]">
                        <img className="w-full" src={`https://openweathermap.org/img/wn/${data.weather[0].icon}.png`} alt="" />

                    </div>
                </div>



            </div>

        </div>
    )
}

export default CardWeather;