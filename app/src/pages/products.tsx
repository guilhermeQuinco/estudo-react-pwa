import { Container } from "@mui/material";
import { Edit } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchProducts } from "../service";

interface Product {
  id: number;
  name: string;
  meter: number;
}

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetchProducts();
      setProducts(response);
    };
    fetchData();
  }, []);

  return (
    <Container>
      <div style={{ display: "flex", justifyContent: "end" }}>
        <Link to={"/create"}>
          <button
            style={{
              background: "rgba(255, 123, 15, 1)",
              border: "none",
              width: "40px",
              height: "40px",
              borderRadius: "50px",
              fontSize: "24px",
              color: "#fff",
            }}
          >
            +
          </button>
        </Link>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        {products.map((item, idx) => (
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              padding: "10px 0",
              borderBottom:
                idx === products.length - 1 ? "none" : "1px solid #000",
            }}
            key={item.id}
          >
            <h3>{item.name}</h3>

            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <span>{item.meter}M</span>

              <Link to={`/edit/${item.id}`} style={{ textDecoration: "none" }}>
                <button
                  style={{
                    border: "1px solid rgba(255, 123, 15, 1)",
                    background: "transparent",
                    color: "rgba(255, 123, 15, 1)",
                    borderRadius: "6px",
                    padding: "10px 32px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    textTransform: "uppercase",
                    fontWeight: "bold",
                  }}
                >
                  Editar <Edit size={15} />
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
};

export default Products;
