import { useEffect, useState } from "react";

export function useCountries() {
  const [countries, setCountries] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(
    function () {
      const controller = new AbortController();

      async function fetchCountries() {
        try {
          setIsLoading(true);
          const res = await fetch("./data.json", {
            signal: controller.signal,
          });

          if (!res.ok)
            throw new Error("Something went wrong with fetching countries");

          const data = await res.json();

          if (data.Response === "False") throw new Error("Country not found");

          setCountries(data);
          setError("");
        } catch (err) {
          console.error(err.message);
          if (err.name !== "AbortError") {
            setError(err.message);
          }
        } finally {
          setIsLoading(false);
        }
      }
      fetchCountries();

      return function () {
        controller.abort();
      };
    },
    [setCountries]
  );

  return { countries, isLoading, error };
}
