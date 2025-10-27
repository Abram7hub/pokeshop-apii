import React from "react";
import { useCart } from "../store/cart";
import styled, { css } from "styled-components";

const Card = styled.div`
  background: ${(props) => props.theme?.colors?.bgCard || "#fff"};
  border: 1px solid ${(props) => props.theme?.colors?.border || "#e5e7eb"};
  border-radius: ${(props) => props.theme?.radius || "12px"};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

const Thumb = styled.img`
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: contain;
  background: ${(props) => props.theme?.colors?.bgThumb || "#f8fafc"};
`;

const CardBody = styled.div`
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: ${(props) => props.theme?.gap || "10px"};
`;

const Title = styled.div`
  font-weight: 700;
  font-size: 18px;
  text-transform: capitalize;
  color: ${(props) => props.theme?.colors?.text || "#111"};
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Price = styled.span`
  font-weight: 700;
  color: ${(props) => props.theme?.colors?.text || "#111"};
`;

const Button = styled.button`
  cursor: pointer;
  border: 1px solid ${(props) => props.theme?.colors?.primary || "#111"};
  background: ${(props) => props.theme?.colors?.primary || "#111"};
  color: ${(props) => props.theme?.colors?.primaryText || "#fff"};
  padding: 10px 12px;
  border-radius: 10px;
  font-weight: 600;

  &:hover {
    opacity: 0.9;
  }

`;

export default function PokemonCard({ pokemon }) {
  const add = useCart((s) => s.add);

  return (
    <Card>
      <Thumb src={pokemon.image} alt={pokemon.name} loading="lazy" />
      <CardBody>
        <Title>{pokemon.name}</Title>
        <Row>
          <Price>{pokemon.price.toFixed(2)} zł</Price>
          <Button onClick={() => add(pokemon)}>Dodaj</Button>
        </Row>
      </CardBody>
    </Card>
  );
}
