const releaseUrl =
  "https://github.com/soconnor0919/resume-cv/releases/download/latest/resume.pdf";

export async function GET() {
  try {
    const release = await fetch(releaseUrl, {
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!release.ok || !release.body) {
      return new Response("Résumé temporarily unavailable", { status: 502 });
    }

    return new Response(release.body, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'inline; filename="resume.pdf"',
        "Cache-Control": "public, max-age=0, s-maxage=300, must-revalidate",
      },
    });
  } catch {
    return new Response("Résumé temporarily unavailable", { status: 502 });
  }
}
