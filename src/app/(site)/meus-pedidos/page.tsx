import type { Metadata } from "next";
import { MyOrders } from "@/components/MyOrders";

export const metadata: Metadata = {
  title: "Meus pedidos — Fire Burger",
  description: "Acompanhe seus pedidos na Fire Burger e repita o seu favorito.",
};

export default function MeusPedidosPage() {
  return <MyOrders />;
}
