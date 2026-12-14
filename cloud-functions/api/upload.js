
import { getStore } from "@edgeone/pages-blob";
import { randomUUID } from "node:crypto";

const PIN = "Tiago2015";

export async function onRequestPost({ request }) {
  try {
    const data = await request.json();

    if (data.pin !== PIN) {
      return Response.json(
        { error: "PIN incorreto." },
        { status: 401 }
      );
    }

    if (!data.name || typeof data.name !== "string") {
      return Response.json(
        { error: "Nome do ficheiro inválido." },
        { status: 400 }
      );
    }

    const name = data.name
      .split(/[\\/]/)
      .pop()
      .replace(/[^a-zA-Z0-9._ -]/g, "_")
      .slice(0, 150);

    if (!name || name === "." || name === "..") {
      return Response.json(
        { error: "Nome do ficheiro inválido." },
        { status: 400 }
      );
    }

    const contentType =
      typeof data.contentType === "string"
        ? data.contentType.slice(0, 100)
        : "application/octet-stream";

    const key = `files/${randomUUID()}-${name}`;
    const store = getStore("history-3d-files");

    const result = await store.createUploadUrl(key, {
      expireSeconds: 900,
      contentType
    });

    return Response.json({
      url: result.url,
      key: result.key
    });

  } catch (error) {
    return Response.json(
      { error: "Não foi possível preparar o upload." },
      { status: 500 }
    );
  }
}
