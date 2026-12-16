import React, { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import profilePdf from "../../assets/image/sfp.pdf";
import "./CompanyProfilePdf.scss";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

const CompanyProfilePdf = () => {
  const wrapperRef = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.floor(entry.contentRect.width));
    });
    observer.observe(wrapperRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="sfp-pdf">
      <div className="sfp-pdf__wrapper" ref={wrapperRef}>
        {width > 0 && (
          <Document file={profilePdf} loading="Loading..." error="Unable to load profile.">
            <Page
              pageNumber={1}
              width={width}
              devicePixelRatio={Math.min(window.devicePixelRatio * 1.5, 3)}
              renderTextLayer={false}
              renderAnnotationLayer={false}
            />
          </Document>
        )}
      </div>
    </main>
  );
};

export default CompanyProfilePdf;