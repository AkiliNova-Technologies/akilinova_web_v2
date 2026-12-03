"use client";

import React, { useState, useMemo, useRef, useEffect, useCallback } from "react";
import DOMPurify from "dompurify";

interface EmailHtmlViewerProps {
  rawContent: string;
}

export const EmailHtmlViewer: React.FC<EmailHtmlViewerProps> = ({ rawContent }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [iframeHeight, setIframeHeight] = useState(300);

  const isHtml = /<[a-z][\s\S]*>/i.test(rawContent);

  const cleanHtml = useMemo(() => {
    if (!rawContent) return "";
    return DOMPurify.sanitize(rawContent, {
      ADD_TAGS: ["style", "meta", "link"],
      FORCE_BODY: true,
    });
  }, [rawContent]);

  const srcDocPayload = useMemo(() => {
    const baselineStyle = `
      <style>
        html {
          height: auto;
          overflow: hidden;
        }
        body {
          font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
          font-size: 14px;
          line-height: 1.6;
          color: #1f2937;
          margin: 0;
          padding: 4px;
          word-break: break-word;
          overflow-wrap: break-word;
          white-space: ${isHtml ? "normal" : "pre-wrap"};
          height: auto;
          overflow: hidden;
        }
        a {
          color: #2563eb;
          text-decoration: underline;
          word-break: break-all;
        }
        p { margin-top: 0; margin-bottom: 1em; }
        img { max-width: 100%; height: auto; display: block; }
      </style>
    `;

    const bodyContent = isHtml ? cleanHtml : rawContent.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    return `
      <!DOCTYPE html>
      <html>
        <head>${baselineStyle}</head>
        <body>
          <div id="inner-render-boundary" style={{ display: "flow-root" }}>
            ${bodyContent}
          </div>
        </body>
      </html>
    `;
  }, [cleanHtml, isHtml, rawContent]);

  // Handle dynamic height calculations
  const updateHeight = useCallback(() => {
    const iframe = iframeRef.current;
    if (iframe && iframe.contentDocument) {
      const docElement = iframe.contentDocument.documentElement;
      const bodyElement = iframe.contentDocument.body;
      const boundary = iframe.contentDocument.getElementById("inner-render-boundary");

      if (boundary) {
        // Measure the dedicated content wrapper boundary height
        const targetHeight = boundary.scrollHeight || boundary.offsetHeight;
        if (targetHeight > 0) {
          setIframeHeight(targetHeight + 24); // Account for minor document padding
          return;
        }
      }

      // Fallback height detection methods if boundary element tracking slips
      const fallbackHeight = Math.max(
        bodyElement?.scrollHeight || 0,
        bodyElement?.offsetHeight || 0,
        docElement?.clientHeight || 0,
        docElement?.scrollHeight || 0,
        docElement?.offsetHeight || 0
      );

      if (fallbackHeight > 0) {
        setIframeHeight(fallbackHeight + 16);
      }
    }
  }, []);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const initObserver = () => {
      updateHeight();

      try {
        const doc = iframe.contentDocument;
        if (!doc) return;

        // Monitor structural updates inside the frame
        if ("ResizeObserver" in window && doc.body) {
          const observer = new ResizeObserver(() => updateHeight());
          observer.observe(doc.body);
          return () => observer.disconnect();
        }
      } catch (e) {
        console.warn("Iframe local ResizeObserver registration deferred:", e);
      }
    };

    iframe.addEventListener("load", initObserver);
    
    // Immediate calculation pass in case the element has already mounted
    const timer = setTimeout(initObserver, 50);

    return () => {
      iframe.removeEventListener("load", initObserver);
      clearTimeout(timer);
    };
  }, [srcDocPayload, updateHeight]);

  return (
    <iframe
      ref={iframeRef}
      title="Email Message Sandbox View"
      srcDoc={srcDocPayload}
      sandbox="allow-same-origin"
      style={{
        width: "100%",
        height: `${iframeHeight}px`,
        border: "none",
        background: "transparent",
        overflow: "hidden",
        display: "block",
      }}
      className="w-full"
    />
  );
};