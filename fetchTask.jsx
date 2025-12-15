import { useState, useEffect } from "react";

function FetchQuotes() {
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/quotes")
      .then((res) => res.json())
      .then((data) => {
        setQuotes(data.quotes.slice(0, 10));
      })
      .catch((err) => {
        console.log("error detected", err);
      });
  }, []);

  return (
    <>
      {quotes.map((quote) => (
        <h1 key={quote.id}>{quote.quote}</h1>
      ))}
    </>
  );
}

export default FetchQuotes;
