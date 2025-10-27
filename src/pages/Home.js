import React from "react";
import { useQuery } from "@tanstack/react-query";
import styled from "styled-components";
import PokemonCard from "../components/PokemonCard";
import { fetchFirst10 } from "../api/pokeapi";

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: ${(p) => p.theme?.gap || "16px"};
`;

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
        <button onClick={() => refetch()} disabled={isFetching}>
          Spróbuj ponownie
        </button>
      </div>
    );

  return (
    <Grid>
      {data.map((p) => (
        <PokemonCard key={p.id} pokemon={p} />
      ))}
    </Grid>
  );
}
