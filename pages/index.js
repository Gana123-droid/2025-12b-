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
          <li key={index}>{JSON.stringify(item)}</li>
        ))}
      </div>
    </div>
  );
}
