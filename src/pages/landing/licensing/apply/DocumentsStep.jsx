import { useEffect, useRef, useState } from "react";
import { Check, Upload, FileText } from "lucide-react";
import { StepNav } from "./shared";

const MAX_BYTES = 10 * 1024 * 1024;

function formatSize(bytes) {
  if (!bytes && bytes !== 0) return "";
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function fieldIdFor(doc) {
  return `doc-${doc.toLowerCase().replace(/\s+/g, "-")}`;
}

function DocumentUploadCard({
  title,
  status = "idle",
  progress = 0,
  sizeLabel = "",
  error = "",
  inputId,
  onPick,
  onChange,
}) {
  const isCompleted = status === "completed";
  const isUploading = status === "uploading";
  const isFailed = status === "failed";

  let borderClass = "border-2 border-dashed border-gray-300 bg-white";
  if (isCompleted) borderClass = "border-2 border-[#1FA750] bg-[#E6F7F7]";
  if (isFailed) borderClass = "border-2 border-dashed border-[#DC3545] bg-[#FDEEEF]";

  let subtitle = "PDF, JPG or PNG - Max 1 MB";
  let subtitleClass = "text-sm text-gray-500 mt-1";
  if (isCompleted) subtitle = `Upload completed · ${sizeLabel}`;
  if (isUploading) subtitle = `Uploading ${progress}% · ${sizeLabel}`;
  if (isFailed) {
    subtitle = `Upload failed · ${error || "Something went wrong"}`;
    subtitleClass = "text-sm text-[#DC3545] mt-1";
  }

  const actionLabel = isCompleted ? "Replace file" : "Browse files";
  const actionClass = isFailed
    ? "text-sm text-[#DC3545] underline mt-3 cursor-pointer"
    : "text-sm text-(--blue) underline mt-3 cursor-pointer";

  return (
    <div
      className={`rounded-2xl min-h-[200px] flex flex-col items-center justify-center text-center p-6 ${borderClass}`}
    >
      <input
        id={inputId}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        className="hidden"
        onChange={onChange}
      />

      {isCompleted ? (
        <div className="w-12 h-12 rounded-full bg-[#1FA750] flex items-center justify-center mb-3">
          <Check size={22} className="text-white" strokeWidth={3} />
        </div>
      ) : (
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${
            isFailed ? "bg-[#FDEEEF]" : "bg-[#EEF2FF]"
          }`}
        >
          <Upload size={22} className={isFailed ? "text-[#DC3545]" : "text-(--blue)"} />
        </div>
      )}

      <p className="font-semibold text-gray-900">{title}</p>
      <p className={subtitleClass}>{subtitle}</p>
      <button type="button" className={actionClass} onClick={onPick}>
        {actionLabel}
      </button>
    </div>
  );
}

function UploadedFilesList({ entries, onReplace, onRemove }) {
  const rows = Object.entries(entries).filter(
    ([, entry]) => entry && (entry.status === "completed" || entry.status === "uploading"),
  );

  if (!rows.length) return null;

  return (
    <div className="border border-gray-200 rounded-2xl p-4 mt-6">
      <p className="font-semibold text-gray-900 mb-3">Uploaded Files</p>
      <div className="divide-y divide-gray-100">
        {rows.map(([doc, entry]) => {
          const isUploading = entry.status === "uploading";
          return (
            <div
              key={doc}
              className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                    isUploading ? "bg-[#FFF4E5]" : "bg-[#EEF2FF]"
                  }`}
                >
                  <FileText
                    size={18}
                    className={isUploading ? "text-[#E67E22]" : "text-(--blue)"}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">{entry.fileName}</p>
                  <p
                    className={`text-xs mt-0.5 ${
                      isUploading ? "text-[#E67E22]" : "text-[#1FA750]"
                    }`}
                  >
                    {isUploading
                      ? `Uploading... ${entry.progress}%`
                      : `${entry.sizeLabel} · Uploaded`}
                  </p>
                </div>
              </div>

              {isUploading ? (
                <div className="w-28 h-2 bg-gray-100 rounded-full overflow-hidden shrink-0">
                  <div
                    className="h-full bg-[#E67E22] rounded-full transition-all"
                    style={{ width: `${entry.progress}%` }}
                  />
                </div>
              ) : (
                <div className="flex gap-4 shrink-0">
                  <button
                    type="button"
                    className="text-sm text-(--blue) cursor-pointer"
                    onClick={() => onReplace(doc)}
                  >
                    Replace
                  </button>
                  <button
                    type="button"
                    className="text-sm text-(--red) cursor-pointer"
                    onClick={() => onRemove(doc)}
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function DocumentsStep({
  service,
  uploadedUrls,
  uploadedCount,
  onUploadDocument,
  onRemoveFile,
  triggerFile,
  onBack,
  onContinue,
}) {
  const [entries, setEntries] = useState({});
  const timersRef = useRef({});

  useEffect(() => {
    setEntries((prev) => {
      const next = { ...prev };
      service.documents.forEach((doc) => {
        if (uploadedUrls[doc] && next[doc]?.status !== "uploading") {
          next[doc] = {
            ...(next[doc] || {}),
            fileName: next[doc]?.fileName || `${doc.replace(/\s+/g, "-").toLowerCase()}.pdf`,
            sizeLabel: next[doc]?.sizeLabel || "Uploaded",
            status: "completed",
            progress: 100,
            error: "",
            url: uploadedUrls[doc],
          };
        }
        if (!uploadedUrls[doc] && next[doc]?.status === "completed") {
          delete next[doc];
        }
      });
      return next;
    });
  }, [uploadedUrls, service.documents]);

  useEffect(() => {
    return () => {
      Object.values(timersRef.current).forEach(clearInterval);
    };
  }, []);

  const clearTimer = (doc) => {
    if (timersRef.current[doc]) {
      clearInterval(timersRef.current[doc]);
      delete timersRef.current[doc];
    }
  };

  const startUpload = async (doc, file) => {
    clearTimer(doc);

    if (file.size > MAX_BYTES) {
      setEntries((prev) => ({
        ...prev,
        [doc]: {
          file,
          fileName: file.name,
          sizeLabel: formatSize(file.size),
          status: "failed",
          progress: 0,
          error: "File too large",
        },
      }));
      return;
    }

    setEntries((prev) => ({
      ...prev,
      [doc]: {
        file,
        fileName: file.name,
        sizeLabel: formatSize(file.size),
        status: "uploading",
        progress: 8,
        error: "",
      },
    }));

    let progress = 8;
    timersRef.current[doc] = setInterval(() => {
      progress = Math.min(progress + Math.floor(6 + Math.random() * 10), 92);
      setEntries((prev) => ({
        ...prev,
        [doc]: {
          ...prev[doc],
          progress,
        },
      }));
    }, 200);

    try {
      const url = await onUploadDocument(doc, file);
      clearTimer(doc);
      if (!url) throw new Error("Upload failed");
      setEntries((prev) => ({
        ...prev,
        [doc]: {
          ...prev[doc],
          status: "completed",
          progress: 100,
          url,
        },
      }));
    } catch (err) {
      clearTimer(doc);
      setEntries((prev) => ({
        ...prev,
        [doc]: {
          ...prev[doc],
          status: "failed",
          progress: 0,
          error: err?.data?.message || err?.message || "Upload failed",
        },
      }));
    }
  };

  const onSelect = (doc, e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (uploadedUrls[doc]) onRemoveFile?.(doc);
    startUpload(doc, file);
  };

  const removeEntry = (doc) => {
    clearTimer(doc);
    setEntries((prev) => {
      const next = { ...prev };
      delete next[doc];
      return next;
    });
    onRemoveFile?.(doc);
  };

  const allRequiredUploaded = service.documents.every((doc) => uploadedUrls[doc]);

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <div className="flex items-center justify-between mb-2">
          <p className="font-semibold text-gray-900">Required Documents</p>
          <p className="text-sm text-gray-500">
            {uploadedCount} of {service.documents.length} documents uploaded
          </p>
        </div>
        <div className="h-2 bg-gray-100 rounded-full mb-6 overflow-hidden">
          <div
            className="h-full bg-[#1FA750] rounded-full transition-all"
            style={{
              width: `${
                service.documents.length ? (uploadedCount / service.documents.length) * 100 : 0
              }%`,
            }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {service.documents.map((doc) => {
            const entry = entries[doc];
            const fieldId = fieldIdFor(doc);
            return (
              <DocumentUploadCard
                key={doc}
                title={doc}
                status={entry?.status || "idle"}
                progress={entry?.progress || 0}
                sizeLabel={entry?.sizeLabel || ""}
                error={entry?.error || ""}
                inputId={fieldId}
                onPick={() => triggerFile(fieldId)}
                onChange={(e) => onSelect(doc, e)}
              />
            );
          })}
        </div>

        <UploadedFilesList
          entries={entries}
          onReplace={(doc) => triggerFile(fieldIdFor(doc))}
          onRemove={removeEntry}
        />
      </div>
      <StepNav
        onBack={onBack}
        onContinue={onContinue}
        continueLabel="Continue to Review"
        continueDisabled={!allRequiredUploaded}
      />
    </>
  );
}
