import React from "react";
import { useQuery } from "@tanstack/react-query";
import PokemonCard from "../components/PokemonCard";
import { fetchFirst10 } from "../api/pokeapi";

export default function Home() {
  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ["pokemons", "first10"],
    queryFn: fetchFirst10,
    staleTime: 60_000,
  });

  if (isLoading) return <div>Ładowanie listy…</div>;
  if (isError)
    return (
      <div>
        Błąd: {error.message}{" "}
        <button
          className="btn btn-ghost"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          Spróbuj ponownie
        </button>
      </div>
    );

  return (
    <div className="grid">
      {data.map((p) => (
        <PokemonCard key={p.id} pokemon={p} />
      ))}
    </div>
  );
}
