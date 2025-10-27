import React from "react";
import styled from "styled-components";
import { useCart } from "../store/cart";
import Button from "../components/ui/Button";

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;

  h2 {
    margin: 0;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  background: #fff;
  border: 1px solid ${(p) => p.theme?.colors?.border || "#e5e7eb"};
  border-radius: ${(p) => p.theme?.radius || "12px"};
  overflow: hidden;
`;

const Th = styled.th`
  padding: 12px 14px;
  border-bottom: 1px solid ${(p) => p.theme?.colors?.border || "#e5e7eb"};
  text-align: left;
`;

const Td = styled.td`
  padding: 12px 14px;
  border-bottom: 1px solid ${(p) => p.theme?.colors?.border || "#e5e7eb"};
  vertical-align: middle;
`;

const RowControls = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const ProductCell = styled.td`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-bottom: 1px solid ${(p) => p.theme?.colors?.border || "#e5e7eb"};

  img {
    width: 48px;
    height: 48px;
  }

  span {
    text-transform: capitalize;
  }
`;

const TfootCell = styled.td`
  padding: 12px 14px;
  font-weight: 800;
`;

const Empty = styled.div`
  text-align: center;
  padding: 40px 0;
  color: #475569;
`;

export default function Cart() {
  const { items, inc, dec, remove, clear, total } = useCart((s) => ({
    items: s.items,
    inc: s.inc,
    dec: s.dec,
    remove: s.remove,
    clear: s.clear,
    total: s.total,
  }));
  const rows = Object.values(items);

  if (rows.length === 0) {
    return <Empty>Twój koszyk jest pusty. Wróć na stronę główną i dodaj Pokemony!</Empty>;
  }

  return (
    <div>
      <HeaderRow>
        <h2>Koszyk</h2>
        <Button $ghost onClick={clear}>Wyczyść koszyk</Button>
      </HeaderRow>

      <Table>
        <thead>
          <tr>
            <Th>Produkt</Th>
            <Th>Cena</Th>
            <Th>Ilość</Th>
            <Th>Suma</Th>
            <Th></Th>
          </tr>
        </thead>

        <tbody>
          {rows.map((it) => (
            <tr key={it.id}>
              <ProductCell>
                <img src={it.image} alt={it.name} />
                <span>{it.name}</span>
              </ProductCell>
              <Td>{it.price.toFixed(2)} zł</Td>
              <Td>
                <RowControls>
                  <Button $ghost $sm onClick={() => dec(it.id)}>-</Button>
                  <strong>{it.qty}</strong>
                  <Button $ghost $sm onClick={() => inc(it.id)}>+</Button>
                </RowControls>
              </Td>
              <Td>{(it.price * it.qty).toFixed(2)} zł</Td>
              <Td>
                <Button $ghost $danger onClick={() => remove(it.id)}>Usuń</Button>
              </Td>
            </tr>
          ))}
        </tbody>

        <tfoot>
          <tr>
            <TfootCell colSpan={3} style={{ textAlign: "right" }}>
              Razem:
            </TfootCell>
            <TfootCell colSpan={2}>{total().toFixed(2)} zł</TfootCell>
          </tr>
        </tfoot>
      </Table>
    </div>
  );
}
