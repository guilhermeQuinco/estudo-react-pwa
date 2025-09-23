import { Container } from "@mui/material";
import { ChevronLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { editProduct } from "../service";

const EditProduct = () => {
  const { id } = useParams();
  type Product = {
    id: number;
    name: string;
    meter: number;
  };

  const [product, setProduct] = useState<Product>({
    id: 0,
    name: "",
    meter: 0,
  });

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        // Replace with your actual API endpoint
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/product/${id}`
        );
        if (!response.ok) {
          throw new Error("Product not found or failed to fetch");
        }
        const data = await response.json();

        setProduct(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProductData();
  }, [id]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProduct((prevProduct) => ({
      ...prevProduct,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await editProduct(Number(id), product);
      window.location.href = "/";
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Container sx={{ padding: "10px" }}>
      <Link
        to="/"
        style={{
          textDecoration: "none",
          color: "rgba(255, 123, 15, 1)",
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}
      >
        <ChevronLeft />
        Voltar
      </Link>

      <form
        onSubmit={handleSubmit}
        style={{
          marginTop: "30px",
          marginLeft: "auto",
          marginRight: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          maxWidth: "400px",
          width: "100%",
        }}
      >
        <div>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: 500,
              color: "#ff7b0f",
            }}
          >
            Nome do produto
          </label>
          <input
            type="text"
            name="name"
            id="name"
            value={product.name}
            onChange={handleInputChange}
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ffd8b0",
              fontSize: "16px",
              outline: "none",
              background: "transparent",
              color: "#000",
            }}
          />
        </div>

        <div>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: 500,
              color: "#ff7b0f",
            }}
          >
            Metragem
          </label>
          <input
            type="number"
            name="meter"
            id="meter"
            value={product.meter}
            onChange={handleInputChange}
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "10px",
              borderRadius: "8px",
              background: "transparent",
              border: "1px solid #ffd8b0",
              fontSize: "16px",
              outline: "none",
              color: "#000",
            }}
          />
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <button
            type="submit"
            style={{
              background: "#ff7b0f",
              color: "#fff",
              border: "none",
              borderRadius: "999px",
              padding: "12px 32px",
              fontWeight: 600,
              fontSize: "16px",
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(255,123,15,0.08)",
              transition: "background 0.2s",
              width: "100%",
            }}
          >
            Submit
          </button>
        </div>
      </form>
    </Container>
  );
};

export default EditProduct;
