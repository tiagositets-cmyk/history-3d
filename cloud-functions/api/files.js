
import { getStore } from "@edgeone/pages-blob";

export async function onRequestGet() {
  try {
    const store = getStore("history-3d-files");
    const { blobs } = await store.list({
      prefix: "files/",
      consistency: "strong"
    });

    return Response.json({
      files: blobs.map(file => ({
        key: file.key,
        name: file.key.split("/").pop()
      }))
    });
  } catch (error) {
    return Response.json(
      { error: "Erro ao consultar os ficheiros." },
      { status: 500 }
    );
  }
}
