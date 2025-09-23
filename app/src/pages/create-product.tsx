import { Container } from "@mui/material";
import { ChevronLeft } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { createProduct } from "../service";
import Webcam from "react-webcam";

const CreateProduct = () => {
  const [productName, setProductName] = useState("");
  const [meter, setMeter] = useState<number>();
  const webcamRef = useRef<Webcam>(null);
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState(false);

  const videoConstraints = {
    width: 720,
    height: 1280,
    facingMode: "environment", // Use "user" for the front camera
  };

  const capture = useCallback(() => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      setImgSrc(imageSrc);
    }
  }, [webcamRef, setImgSrc]);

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

        {!imgSrc && (
          <>
            {!webcamRef.current && (
              <button
                type="button"
                onClick={() => setShowCamera(true)}
                style={{
                  background: "#ff7b0f",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  padding: "12px 24px",
                  fontWeight: 600,
                  fontSize: "16px",
                  cursor: "pointer",
                  marginBottom: "16px",
                }}
              >
                Ativar câmera
              </button>
            )}
            {showCamera && (
              <div
                style={{
                  position: "fixed",
                  top: 0,
                  left: 0,
                  width: "100vw",
                  height: "100vh",
                  background: "rgba(0,0,0,0.95)",
                  zIndex: 9999,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                }}
              >
                <Webcam
                  audio={false}
                  ref={webcamRef}
                  screenshotFormat="image/jpeg"
                  videoConstraints={videoConstraints}
                  style={{
                    width: "100vw",
                    height: "100vh",
                    objectFit: "cover",
                  }}
                />
                <button
                  onClick={capture}
                  type="button"
                  style={{
                    position: "absolute",
                    bottom: "32px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "#ff7b0f",
                    color: "#fff",
                    border: "none",
                    borderRadius: "999px",
                    padding: "16px 32px",
                    fontWeight: 600,
                    fontSize: "18px",
                    cursor: "pointer",
                  }}
                >
                  Capturar foto
                </button>
                <button
                  onClick={() => setShowCamera(false)}
                  type="button"
                  style={{
                    position: "absolute",
                    top: "32px",
                    right: "32px",
                    background: "#fff",
                    color: "#ff7b0f",
                    border: "none",
                    borderRadius: "999px",
                    padding: "8px 16px",
                    fontWeight: 600,
                    fontSize: "16px",
                    cursor: "pointer",
                  }}
                >
                  Fechar
                </button>
              </div>
            )}
          </>
        )}
        <button onClick={capture} type="button">
          Capture photo
        </button>
        {imgSrc && (
          <div>
            <h2>Captured Image:</h2>
            <img src={imgSrc} alt="Captured" />
          </div>
        )}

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
