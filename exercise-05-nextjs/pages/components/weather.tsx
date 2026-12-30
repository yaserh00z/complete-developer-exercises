import type { NextPage } from "next";
import { useEffect, useState } from "react";

const WeatherComponent = (props: WeatherProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(1);
  }, []);

  const isEven = count % 2 === 0;

  return (
    <main>
      <h1 onClick={() => setCount(count + 1)}>
        The weather is {props.weather}, and the counter shows {count}
      </h1>
      <button
        type="button"
        onClick={() => setCount(count + 1)}
        style={{
          marginTop: "12px",
          padding: "8px 12px",
          border: "1px solid #999",
          borderRadius: "6px",
          cursor: "pointer",
          backgroundColor: isEven ? "#d1fae5" : "#fee2e2",
        }}
      >
        Custom button: {count} is {isEven ? "even" : "odd"}
      </button>
    </main>
  );
};

const PageComponentWeather: NextPage = () => {
  return <WeatherComponent weather="sunny" />;
};

export default PageComponentWeather;
