import { Container } from "@mui/material";
import { ChevronLeft } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { createTask } from "../service";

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
      await createTask(data);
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
            name="body"
            id="body"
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

// const [file, setFile] = useState<File | undefined>(undefined);
// const [fileUrl, setFileUrl] = useState<string | undefined>(undefined);

// const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//   const file = e.target.files?.[0];
//   setFile(file);

//   if (fileUrl) {
//     URL.revokeObjectURL(fileUrl);
//   }

//   if (file) {
//     const url = URL.createObjectURL(file);
//     setFileUrl(url);
//   } else {
//     setFileUrl(undefined);
//   }
// };

{
  /* <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <label
            htmlFor="file-upload"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#fff3e6",
              border: "2px dashed #ff7b0f",
              borderRadius: "16px",
              padding: "24px",
              cursor: "pointer",
              transition: "background 0.2s",
              width: "100%",
              maxWidth: "220px",
              boxShadow: "0 2px 8px rgba(255,123,15,0.08)",
              gap: "12px",
            }}
          >
            <Paperclip size={32} color="#ff7b0f" />
            <span
              style={{ color: "#ff7b0f", fontWeight: 500, fontSize: "16px" }}
            >
              Adicionar foto
            </span>
          </label>
          <input
            id="file-upload"
            type="file"
            accept="image/*,video/*"
            style={{ display: "none" }}
            onChange={handleChange}
          />
        </div>

        {fileUrl && file && (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {file.type.startsWith("image") ? (
              <div
                style={{
                  borderRadius: "16px",
                  width: "256px",
                  height: "256px",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <img
                  src={fileUrl}
                  alt={file.name}
                  style={{ objectFit: "cover", width: "100%", height: "100%" }}
                />
              </div>
            ) : file.type.startsWith("video") ? (
              <div
                style={{
                  borderRadius: "16px",
                  width: "256px",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <video
                  src={fileUrl}
                  controls
                  autoPlay
                  muted
                  style={{ width: "100%" }}
                />
              </div>
            ) : null}
          </div>
        )} */
}

export default CreateProduct;
