import { useState } from "react";

export default function Data() {

  const [data, setData ] = useState([]);
  const [sum, setSum] = useState(0);
  const [max, setMax] = useState(0);
  const [avg, setAvg] = useState(0);

  const niilber = (a, b) => a + b;
  const ih = (a, b, c) => {
    if (a > b && a > c) return a;
    if (b > a && b > c) return b;
    return c;
  };
  const dundaj = (a, b, c) => (a + b + c) / 3;
    setSum(niilber(a, b));
    setMax(ih(a, b, c));
    setAvg(dundaj(a, b, c));

    const count = data.push("name");
  return (
    <div>

    </div>
  );
}
