import {useState, useEffect} from "react";
export default function Api(){
    const [data, setData] = useState([]);
    useEffect(() => {
        const fetchdata = async () =>{
            try{
                const response = await fetch(process.env.BACKEND_URL + "/12b/info");
                 const result = await response.json();
        setData(result);
            } catch (error){
                console.error(error);
            }
        };
        fetchdata();
    }, []);
return(
    <div className="w-full h-screen">
        {data.map((item) => (
         <div
              key={item.name}
              className="w-full h-[120px] rounded-lg border border-white mt-4 shadow-md hover:scale-105 hover:shadow-lg hover:shadow-purple-100 duration-300 flex items-center justify-center flex-col bg-gray-800"
            >
              <p className="text-xl text-white font-bold text-opacity-80 pl-2">
                ID: {item.teacher}
              </p>
              <p className="text-white text-sm text-opacity-80 pl-2">
                {item.students}
              </p>
            </div>
        ))}</div>
);
}