import { useState, useEffect } from "react";

export default function Post() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  const filteredData = data.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()) || item.id.toString().includes(search)
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <div className="w-full h-[50px] flex items-center flex-col p-4">
        <p className="font-bold text-xl text-black">Search Posts</p>
        <input
          className="text-black bg-white rounded-md border pl-1 py-1 w-full mt-2"
          type="search"
          placeholder="Type to search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="mt-8 flex flex-col gap-4 px-4">
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <div
              key={item.id}
              className="w-full h-[120px] rounded-lg border border-white mt-4 shadow-md hover:scale-105 hover:shadow-lg hover:shadow-purple-100 duration-300 flex items-center justify-center flex-col bg-gray-800"
            >
              <p className="text-xl text-white font-bold text-opacity-80 pl-2">
                ID: {item.id}
              </p>
              <p className="text-white text-sm text-opacity-80 pl-2">
                {item.title}
              </p>
            </div>
          ))
        ) : (
          <div className="text-white text-lg px-4">No result for: "{search}"</div>
        )}
      </div>
    </div>
  );
}
