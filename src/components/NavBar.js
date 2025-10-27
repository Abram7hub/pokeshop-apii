import React from "react";
import { Link, NavLink } from "react-router-dom";
import styled from "styled-components";
import { useCart } from "../store/cart";

const Bar = styled.nav`
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid ${(p) => p.theme?.colors?.border || "#e5e7eb"};
`;

const Inner = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 12px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Brand = styled(Link)`
  font-weight: 800;
  letter-spacing: 0.3px;
  text-decoration: none;
  color: ${(p) => p.theme?.colors?.text || "#111"};
`;

const Links = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

const A = styled(NavLink)`
  text-decoration: none;
  color: ${(p) => p.theme?.colors?.text || "#111"};
  padding: 6px 10px;
  border-radius: 8px;

  &:hover {
    background: #f1f5f9;
  }

  &.active {
    font-weight: 700;
  }
`;

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  margin-left: 6px;
  border-radius: 999px;
  background: ${(p) => p.theme?.colors?.primary || "#111"};
  color: ${(p) => p.theme?.colors?.primaryText || "#fff"};
  font-size: 12px;
`;

export default function NavBar() {
  const count = useCart((s) => s.count());
  return (
    <Bar>
      <Inner>
        <Brand to="/">PokeShop</Brand>
        <Links>
          <A to="/">Sklep</A>
          <A to="/cart">
            Koszyk <Badge>{count}</Badge>
          </A>
        </Links>
      </Inner>
    </Bar>
  );
}
