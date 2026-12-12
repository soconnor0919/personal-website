"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type {
  PDFDocumentProxy,
  PDFDocumentLoadingTask,
  RenderTask,
} from "pdfjs-dist";

const documents = [
  {
    id: "resume",
    title: "Résumé",
    url: "/publications/resume.pdf",
    preview: "/documents/resume-preview.webp",
  },
  {
    id: "cv",
    title: "Academic CV",
    url: "/publications/cv.pdf",
    preview: "/documents/cv-preview.webp",
  },
];

function DocumentPage({
  pdf,
  page,
  width,
  zoom,
  title,
}: {
  pdf: PDFDocumentProxy;
  page: number;
  width: number;
  zoom: number;
  title: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    if (!width) return;
    let disposed = false;
    let render: RenderTask | undefined;
    void pdf
      .getPage(page)
      .then(async (sheet) => {
        if (disposed || !canvas.current) return;
        const target = canvas.current;
        const context = target.getContext("2d");
        if (!context) return;
        const base = sheet.getViewport({ scale: 1 });
        const viewport = sheet.getViewport({
          scale: (Math.min(width, 900) / base.width) * zoom,
        });
        const ratio = window.devicePixelRatio || 1;
        target.width = Math.floor(viewport.width * ratio);
        target.height = Math.floor(viewport.height * ratio);
        target.style.width = viewport.width + "px";
        target.style.height = viewport.height + "px";
        render = sheet.render({
          canvasContext: context,
          viewport,
          transform: [ratio, 0, 0, ratio, 0, 0],
        });
        await render.promise;
      })
      .catch((reason: unknown) => {
        if (
          !disposed &&
          !(
            reason instanceof Error &&
            reason.name === "RenderingCancelledException"
          )
        )
          setError(true);
      });
    return () => {
      disposed = true;
      render?.cancel();
    };
  }, [pdf, page, zoom, width]);

  return (
    <div className="document-sheet" data-page={page}>
      {error ? (
        <p role="status">
          Page {page} couldn’t render. Use Open PDF above to read it.
        </p>
      ) : (
        <canvas
          ref={canvas}
          role="img"
          aria-label={`${title}, page ${page}. Open the PDF for selectable text and screen-reader access.`}
        />
      )}
    </div>
  );
}

function Preview({
  url,
  title,
  preview,
}: {
  url: string;
  title: string;
  preview: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    let disposed = false;
    let task: PDFDocumentLoadingTask | undefined;
    const timeout = window.setTimeout(() => {
      disposed = true;
      setError(true);
      void task?.destroy().catch(() => undefined);
      task = undefined;
    }, 8000);
    void import("pdfjs-dist")
      .then(async (lib) => {
        if (disposed) return;
        lib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.js";
        task = lib.getDocument({ url, disableRange: true });
        const document = await task.promise;
        if (!disposed) setPdf(document);
      })
      .catch(() => {
        if (!disposed) setError(true);
      })
      .finally(() => window.clearTimeout(timeout));
    return () => {
      disposed = true;
      window.clearTimeout(timeout);
      void task?.destroy().catch(() => undefined);
    };
  }, [url]);

  useEffect(() => {
    if (!frame.current) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(Math.max(1, entry.contentRect.width));
    });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  const updateCurrentPage = () => {
    const container = frame.current;
    if (!container) return;
    const readingLine =
      container.getBoundingClientRect().top +
      Math.min(120, container.clientHeight / 4);
    const sheets = Array.from(
      container.querySelectorAll<HTMLElement>("[data-page]"),
    );
    const current = sheets.find(
      (sheet) => sheet.getBoundingClientRect().bottom > readingLine,
    );
    if (current) setPage(Number(current.dataset.page));
  };

  const goToPage = (next: number) => {
    const container = frame.current;
    const sheet = container?.querySelector<HTMLElement>(
      `[data-page="${next}"]`,
    );
    if (!container || !sheet) return;
    container.scrollTo({
      top:
        container.scrollTop +
        sheet.getBoundingClientRect().top -
        container.getBoundingClientRect().top -
        16,
      behavior: "auto",
    });
    setPage(next);
  };

  return (
    <>
      {pdf ? (
        <div className="document-controls">
          <div className="control-group">
            <button
              aria-label="Previous page"
              disabled={page <= 1}
              onClick={() => goToPage(page - 1)}
            >
              ←
            </button>
            <span aria-live="polite">{`Page ${page} of ${pdf.numPages}`}</span>
            <button
              aria-label="Next page"
              disabled={page >= pdf.numPages}
              onClick={() => goToPage(page + 1)}
            >
              →
            </button>
          </div>
          <div className="control-group">
            <button
              aria-label="Zoom out"
              disabled={zoom <= 0.75}
              onClick={() => setZoom((n) => Math.max(0.75, n - 0.25))}
            >
              −
            </button>
            <button onClick={() => setZoom(1)} aria-label="Fit PDF to width">
              {zoom === 1 ? "Fit width" : Math.round(zoom * 100) + "%"}
            </button>
            <button
              aria-label="Zoom in"
              disabled={zoom >= 2}
              onClick={() => setZoom((n) => Math.min(2, n + 0.25))}
            >
              +
            </button>
          </div>
        </div>
      ) : (
        <div
          className="document-controls document-controls-status"
          role="status"
        >
          {error
            ? "Showing the first page. Open the PDF to read the full document."
            : "Loading the full PDF…"}
        </div>
      )}
      <div
        className="document-paper"
        ref={frame}
        onScroll={updateCurrentPage}
        tabIndex={0}
        role="region"
        aria-label={title + " PDF preview"}
      >
        {pdf ? (
          Array.from({ length: pdf.numPages }, (_, index) => (
            <DocumentPage
              key={index + 1}
              pdf={pdf}
              page={index + 1}
              width={width}
              zoom={zoom}
              title={title}
            />
          ))
        ) : (
          <Image
            className="document-first-page"
            src={preview}
            alt={`${title}, first page. Open the PDF for selectable text.`}
            width={1237}
            height={1600}
            sizes="(max-width: 960px) calc(100vw - 4rem), 900px"
            unoptimized
          />
        )}
      </div>
    </>
  );
}

export function DocumentReader() {
  const [active, setActive] = useState("resume");
  const document = documents.find((item) => item.id === active)!;
  return (
    <section className="document-reader" aria-label="Résumé and CV documents">
      <div className="document-topbar">
        <div
          className="document-switch"
          role="group"
          aria-label="Choose a document"
        >
          {documents.map((item) => (
            <button
              key={item.id}
              aria-pressed={active === item.id}
              onClick={() => setActive(item.id)}
            >
              {item.title}
            </button>
          ))}
        </div>
        <div className="record-links">
          <a href={document.url} download={`Sean-OConnor-${document.id}.pdf`}>
            Download PDF ↓
          </a>
          <a href={document.url} target="_blank" rel="noreferrer">
            Open PDF ↗
          </a>
        </div>
      </div>
      <Preview
        key={document.id}
        url={document.url}
        title={document.title}
        preview={document.preview}
      />
      <p className="reader-note">
        Open the PDF for text selection, search, and printing.
      </p>
    </section>
  );
}
