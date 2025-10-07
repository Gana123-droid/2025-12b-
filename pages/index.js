import {useState, useEffect} from "react";

export default function Home() {
  const [data, setData] = useState([]);
  useEffect(() => {
      const fetchdata = async () => {
        try{
          const response = await fetch("https://api.restful-api.dev/objects");
          const result = await response.json()
          setdata(result);
        } catch (error){
          console.log(error);
        }
      };
      fetchdata();
    }, [])
  return (
    <div>
      <h1>RESTFUL API</h1>
      <div>
        {data.map((item, index) => (
          <div
              key={item.name}
              className="w-full h-[120px] rounded-lg border border-white mt-4 shadow-md hover:scale-105 hover:shadow-lg hover:shadow-purple-100 duration-300 flex items-center justify-center flex-col bg-gray-800"
            >
              <p className="text-xl text-white font-bold text-opacity-80 pl-2">
                ID: {item.id}
              </p>
              <p className="text-white text-sm text-opacity-80 pl-2">
                {item.data}
              </p>
              <p className="text-white text-sm text-opacity-80 pl-2">
                {item.capacity}
              </p>
            </div>
        ))}
      </div>
    </div>
  );
}
