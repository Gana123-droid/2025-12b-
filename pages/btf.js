import { useState, useEffect } from "react";
import jsonData from "../pages/bft.json";

export default function Bft() {
    const [data, setData] = useState([]);
    const [grid, setGrid] = useState(true);
    useEffect(() => {
        setData(jsonData);
    }, []);

    return (
        <div className="bg-white w-full min-h-screen p-4">
            <button className="border border-black w-[50px] h-[50px] h-[20px] text-black rounded-md mb-2" onClick={()=> setGrid(!grid)}>Grid</button>
            <div className={grid ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" : "flex flex-col gap-4"}>
                {data.map((item) => (
                    <div key={item.id} className="border rounded-lg p-4 shadow-sm hover:shadow-md transition">
                        <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                        <p className="text-black font-bold">{item.price}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
