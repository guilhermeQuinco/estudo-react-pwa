import { Container } from "@mui/material";
import { ChevronLeft } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { createProduct } from "../service";

const CreateProduct = () => {
  const [productName, setProductName] = useState("");
  const [meter, setMeter] = useState<number>();

  const handleProduct = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      name: productName,
      meter: meter!,
    };

    try {
      await createProduct(data);
      setProductName("");
      setMeter(undefined);

      window.location.href = "/";
    } catch (error) {}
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
        onSubmit={handleProduct}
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
            htmlFor="body"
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
            value={productName}
            onChange={(e) => setProductName(e?.target.value)}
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
            htmlFor="priority"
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
            value={meter}
            onChange={(e) =>
              setMeter(
                e.target.value === "" ? undefined : Number(e.target.value)
              )
            }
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
              MozAppearance: "textfield",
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

export default CreateProduct;
