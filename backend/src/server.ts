import { PrismaClient } from "@prisma/client";
import bodyParser from "body-parser";
import cors from "cors";
import express, { Request, Response } from "express";
import multer from "multer";
import path from "path";

const prisma = new PrismaClient();
const app = express();
const port = 8000;

app.use(cors());
app.use(bodyParser.json());
// app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "uploads/");
//   },
//   filename: function (req, file, cb) {
//     cb(null, Date.now() + path.extname(file.originalname));
//   },
// });

// const upload = multer({ storage: storage });

app.get("/product", async (req: Request, res: Response) => {
  const tasks = await prisma.product.findMany();
  res.json(tasks);
});

app.post(
  "/product/create",
  // upload.single("photo"),
  async (req: Request, res: Response) => {
    const body = req.body;

    if (!body) {
      return res.status(400).send({
        error: "Request payload is not valid. Body and priority are required.",
      });
    }
    const newProduct = await prisma.product.create({
      data: {
        name: body.name,
        meter: body.meter,
      },
    });

    return res.send(newProduct);
  }
);

app.get("/product/:id", async (req: Request, res: Response) => {
  const id = req.params.id;

  const tasks = await prisma.product.findUnique({
    where: {
      id: Number(id),
    },
  });
  res.json(tasks);
});

app.put("/product/edit/:id", async (req: Request, res: Response) => {
  const id = req.params.id;
  const data = req.body;

  console.log(data);

  if (data === undefined) {
    return res
      .status(400)
      .send({ error: "Request payload is not valid. Completed is required." });
  }

  const result = await prisma.product.update({
    where: {
      id: +id,
    },
    data: {
      meter: +data.meter,
      name: data.name,
    },
  });

  return res.send(result);
});

app.listen(port, "0.0.0.0", () => {
  console.log(`API Service is running on http://localhost:${port}`);
});
