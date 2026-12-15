import { expect, test } from "@playwright/test";

test("shows 'Sin señal' landing state with html[lang='es'], 'Elegir ROM', disabled panel buttons, and zero Google Fonts requests", async ({
  page,
}) => {
  const externalFontRequests: string[] = [];
  page.on("request", (request) => {
    const url = request.url();
    if (
      url.includes("fonts.googleapis.com") ||
      url.includes("fonts.gstatic.com")
    ) {
      externalFontRequests.push(url);
    }
  });

  await page.goto("/");

  await expect(page.locator('html[lang="es"]')).toHaveCount(1);
  await expect(page).toHaveTitle("Sin señal · snes-web");
  await expect(page.getByText("Sin señal")).toBeVisible();
  await expect(page.getByRole("button", { name: "Elegir ROM" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Pausa" })).toBeDisabled();
  await expect(page.getByRole("button", { name: "Reiniciar" })).toBeDisabled();
  await expect(
    page.getByRole("button", { name: "Pantalla completa" }),
  ).toBeDisabled();
  await expect(page.getByRole("button", { name: "Sonido" })).toBeDisabled();
  expect(externalFontRequests).toEqual([]);
});

test("uploading a non-ROM .txt buffer shows 'Archivo no válido' and 'Elegir otro ROM' returns to 'Sin señal'", async ({
  page,
}) => {
  await page.goto("/");

  const fileInput = page.locator('input[type="file"]');
  await fileInput.setInputFiles({
    name: "notes.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("not a snes rom"),
  });

  await expect(
    page.getByTestId("crt-screen").getByRole("alert"),
  ).toContainText("Archivo no válido");
  await expect(page).toHaveTitle("Archivo no válido · snes-web");

  await page.getByRole("button", { name: "Elegir otro ROM" }).click();

  await expect(page.getByText("Sin señal")).toBeVisible();
  await expect(page.getByRole("button", { name: "Elegir ROM" })).toBeVisible();
  await expect(page).toHaveTitle("Sin señal · snes-web");
});

test("selecting a synthetic 256 KiB .sfc buffer never transmits file contents over the network and only requests jsDelivr core assets", async ({
  page,
}) => {
  const sentinel = "SYNTHETIC_BUFFER_SENTINEL_NEVER_UPLOADED";
  const observedRequests: Array<{
    method: string;
    url: string;
    hasBody: boolean;
    containsSentinel: boolean;
  }> = [];

  await page.route("https://**/*", async (route) => {
    await route.abort();
  });

  page.on("request", (request) => {
    const body = request.postDataBuffer();
    const url = request.url();
    observedRequests.push({
      method: request.method(),
      url,
      hasBody: Boolean(body && body.byteLength > 0),
      containsSentinel:
        url.includes(sentinel) ||
        Boolean(body && body.toString("utf8").includes(sentinel)),
    });
  });

  await page.goto("/");

  const markerBytes = Buffer.from(sentinel, "utf8");
  const syntheticBuffer = Buffer.concat([
    markerBytes,
    Buffer.alloc(256 * 1024 - markerBytes.byteLength),
  ]);

  await page.locator('input[type="file"]').setInputFiles({
    name: "synthetic-check.sfc",
    mimeType: "application/octet-stream",
    buffer: syntheticBuffer,
  });

  await expect(
    page.getByTestId("crt-screen").getByRole("alert"),
  ).toContainText("Archivo no válido");

  const externalRequests = observedRequests.filter(
    (req) => !req.url.startsWith("http://127.0.0.1:"),
  );

  expect(externalRequests.length).toBeGreaterThan(0);
  for (const req of externalRequests) {
    expect(req.url.startsWith("https://cdn.jsdelivr.net/")).toBe(true);
    expect(req.method).toBe("GET");
    expect(req.hasBody).toBe(false);
  }

  for (const req of observedRequests) {
    expect(req.containsSentinel).toBe(false);
    expect(req.hasBody).toBe(false);
  }
});
