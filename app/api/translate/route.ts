import { cookies } from "next/headers";
import { sessionUser } from "../../sessions";
import { execFile } from "node:child_process";
import { join } from "node:path";
let active = false;
export async function POST(request: Request) {
  if (!sessionUser((await cookies()).get("rwSession")?.value))
    return new Response(null, { status: 401 });
  const python = process.env.RIGHTWISE_PYTHON;
  if (!python || !process.env.RIGHTWISE_MODEL || active)
    return new Response(null, { status: 503 });
  if (
    request.headers.get("content-type") !== "application/json" ||
    Number(request.headers.get("content-length")) > 30000
  )
    return new Response(null, { status: 400 });
  const body = await request.json().catch(() => null);
  if (
    !body ||
    typeof body.lang !== "string" ||
    !/^[a-z]{2,3}$/.test(body.lang) ||
    !Array.isArray(body.lines) ||
    !body.lines.length ||
    body.lines.length > 40 ||
    body.lines.some((x: unknown) => typeof x !== "string" || x.length > 320)
  )
    return new Response(null, { status: 400 });
  if (active) return new Response(null, { status: 503 });
  active = true;
  try {
    const result = await new Promise<string>((resolve, reject) => {
      const child = execFile(
        python,
        [join(process.cwd(), "scripts", "translate.py")],
        {
          windowsHide: true,
          timeout: 45000,
          env: {
            ...process.env,
            PYTHONUTF8: "1",
            PYTHONPATH: process.env.RIGHTWISE_LIBS,
          },
        },
        (err, data) => (err ? reject(err) : resolve(data)),
      );
      child.stdin?.on("error", reject);
      child.stdin?.end(JSON.stringify({ lines: body.lines, lang: body.lang }));
    });
    return Response.json(JSON.parse(result), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return new Response(null, { status: 503 });
  } finally {
    active = false;
  }
}
