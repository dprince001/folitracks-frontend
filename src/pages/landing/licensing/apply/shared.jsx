import { Check, Camera, Upload } from "lucide-react";
import CTA from "../../../../components/CTA";
import { APPLY_STEPS } from "../../../../utils/licensing";

export function Stepper({ current }) {
  return (
    <div className="flex items-center gap-1 overflow-x-auto pb-1">
      {APPLY_STEPS.map((step, index) => {
        const done = current > step.id;
        const active = current === step.id;
        return (
          <div key={step.id} className="flex items-center gap-1">
            <div className="flex flex-col items-center min-w-12">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold border-2 ${
                  done
                    ? "bg-[#1FA750] border-[#1FA750] text-white"
                    : active
                      ? "bg-(--blue) border-(--blue) text-white"
                      : "bg-white border-gray-300 text-gray-400"
                }`}
              >
                {done ? <Check size={14} strokeWidth={3} /> : step.id}
              </div>
              <p
                className={`text-[11px] mt-1.5 whitespace-nowrap ${
                  active
                    ? "text-(--blue) font-semibold"
                    : done
                      ? "text-[#1FA750]"
                      : "text-gray-400"
                }`}
              >
                {step.label}
              </p>
            </div>
            {index < APPLY_STEPS.length - 1 && (
              <div
                className={`w-6 xl:w-10 h-0.5 mb-5 ${
                  current > step.id ? "bg-[#1FA750]" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export function PageHeader({ title, subtitle, step }) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-8 pb-6 border-b border-gray-200">
      <div>
        <h1 className="font-[title] text-[28px] font-bold text-gray-900">{title}</h1>
        <p className="text-[#48486B] text-sm mt-1">{subtitle}</p>
      </div>
      <Stepper current={step} />
    </div>
  );
}

export function FooterActions({
  onBack,
  onContinue,
  continueLabel = "Continue",
  backLabel = "Back",
  showBack = true,
  selectedSummary,
}) {
  return (
    <div
      className={`mt-6 rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-4 ${
        selectedSummary ? "bg-[#E8F1FF] justify-between" : "justify-between"
      }`}
    >
      {selectedSummary ? (
        <div>
          <p className="text-sm font-semibold text-(--blue)">
            Selected: {selectedSummary}
          </p>
          <p className="text-xs text-gray-500 mt-0.5">
            You can change this selection before payment.
          </p>
        </div>
      ) : showBack ? (
        <CTA name={backLabel} variant="outline" color="blue" onClick={onBack} />
      ) : (
        <span />
      )}
      <div className="flex gap-3 sm:ml-auto">
        {selectedSummary && showBack && (
          <CTA name={backLabel} variant="outline" color="blue" onClick={onBack} />
        )}
        <CTA name={continueLabel} color="blue" onClick={onContinue} />
      </div>
    </div>
  );
}

export function StepNav({
  onBack,
  onContinue,
  continueLabel = "Continue",
  continueDisabled = false,
}) {
  return (
    <div className="flex justify-between mt-6">
      <CTA name="Back" variant="outline" color="blue" onClick={onBack} />
      <CTA
        name={continueLabel}
        color="blue"
        onClick={onContinue}
        disabled={continueDisabled}
      />
    </div>
  );
}

export function ScanUploadRow({ onScan, onUpload, scanned, uploaded }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
      <div className="rounded-2xl border border-(--blue)/30 bg-[#EEF2FF] p-5">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0">
            <Camera size={18} className="text-(--blue)" />
          </div>
          <div>
            <p className="font-bold text-gray-900">Scan supporting document</p>
            <p className="text-sm text-gray-600 mt-1">
              Use your camera for a licence, proof of ownership or customs document
            </p>
          </div>
        </div>
        <CTA name={scanned ? "Document scanned" : "Open Camera"} color="blue" onClick={onScan} />
      </div>
      <div className="rounded-2xl border border-gray-200 bg-white p-5">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-[#F1F5FB] flex items-center justify-center shrink-0">
            <Upload size={18} className="text-(--blue)" />
          </div>
          <div>
            <p className="font-bold text-gray-900">Upload supporting document</p>
            <p className="text-sm text-gray-600 mt-1">
              Choose a clear PDF, JPG or PNG already saved on your device
            </p>
          </div>
        </div>
        <CTA
          name={uploaded ? "File selected" : "Choose File"}
          color="blue"
          variant="outline"
          onClick={onUpload}
        />
      </div>
    </div>
  );
}

export function InfoBanner({ children, tone = "blue" }) {
  const tones = {
    blue: "bg-[#E8F1FF] text-(--blue)",
    green: "bg-[#E6F7F7] text-[#1FA750]",
    orange: "bg-[#FFF8E8] text-[#C2410C]",
    red: "bg-[#FDEEEF] text-[#DC3545]",
  };
  return <div className={`rounded-xl px-4 py-3 text-sm ${tones[tone]}`}>{children}</div>;
}

export function SupportingDocCard({
  inputId,
  hasFile,
  title,
  subtitle = "PDF, JPG or PNG - Max 1 MB",
  actionLabel,
  onPick,
  onChange,
  uploaded = false,
}) {
  const isUploaded = uploaded || hasFile;

  return (
    <div
      className={`rounded-2xl min-h-[200px] flex flex-col items-center justify-center text-center p-6 ${
        isUploaded
          ? "border-2 border-[#1FA750] bg-[#E6F7F7]"
          : "border-2 border-dashed border-gray-300 bg-white"
      }`}
    >
      <input
        id={inputId}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        className="hidden"
        onChange={onChange}
      />
      {isUploaded ? (
        <>
          <div className="w-12 h-12 rounded-full bg-[#1FA750] flex items-center justify-center mb-3">
            <Check size={22} className="text-white" strokeWidth={3} />
          </div>
          <p className="font-semibold text-gray-900">{title}</p>
          <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
          <button
            type="button"
            className="text-sm text-(--blue) underline mt-3 cursor-pointer"
            onClick={onPick}
          >
            {actionLabel}
          </button>
        </>
      ) : (
        <button
          type="button"
          className="flex flex-col items-center gap-2 cursor-pointer"
          onClick={onPick}
        >
          <div className="w-12 h-12 rounded-full bg-[#EEF2FF] flex items-center justify-center mb-1">
            <Upload size={22} className="text-(--blue)" />
          </div>
          <p className="font-semibold text-gray-900">{title}</p>
          <p className="text-sm text-gray-500">{subtitle}</p>
          <span className="text-sm text-(--blue) underline mt-1">{actionLabel}</span>
        </button>
      )}
    </div>
  );
}

export function ReviewCard({ title, onEdit, badge, children }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-1">
        <p className="font-semibold text-gray-900">{title}</p>
        {badge ||
          (onEdit ? (
            <button
              type="button"
              onClick={onEdit}
              className="text-sm text-(--blue) font-medium cursor-pointer underline"
            >
              Edit
            </button>
          ) : null)}
      </div>
      <div className="divide-y divide-gray-100">{children}</div>
    </div>
  );
}

export function ReviewRow({ label, value }) {
  return (
    <div className="flex justify-between gap-4 text-sm py-3">
      <span className="text-gray-400">{label}</span>
      <span className="font-medium text-gray-900 text-right">{value || "—"}</span>
    </div>
  );
}
