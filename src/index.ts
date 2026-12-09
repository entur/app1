import { createServer } from "node:http";
import { Storage } from "@google-cloud/storage";

const bucket = new Storage().bucket(process.env.BUCKET_NAME!);
const port = Number(process.env.PORT ?? 8080);

createServer(async (req, res) => {
  const name = decodeURIComponent(req.url!.slice(1));
  const json = (status: number, body: unknown) =>
    res.writeHead(status, { "Content-Type": "application/json" }).end(JSON.stringify(body));
  try {
    if (name === "health") return json(200, { status: "UP" });
    if (!name) return json(200, (await bucket.getFiles())[0].map((f) => f.name));
    const file = bucket.file(name);
    if (req.method === "PUT") return req.pipe(file.createWriteStream()).on("finish", () => json(201, { name }));
    const [data] = await file.download();
    res.writeHead(200).end(data);
  } catch (e: any) {
    json(typeof e.code === "number" ? e.code : 500, { error: e.message });
  }
}).listen(port, () => console.log(JSON.stringify({ severity: "INFO", message: `listening on ${port}` })));
