import { Check, CheckCircle2, Clock, Upload, Shield, Star } from "lucide-react";
import CTA from "../../../../components/CTA";
import FormInputField from "../../../../components/FormInputField";
import SearchableSelect from "../../../../components/SearchableSelect";
import StatusBadge from "../../../../components/ui/StatusBadge";
import { REPLACEMENT_REASONS } from "../../../../utils/licensing";
import { CATEGORY_OPTIONS } from "./constants";
import { ScanUploadRow, InfoBanner, StepNav, SupportingDocCard } from "./shared";

function RenewalPhaseOne({
  form,
  files,
  update,
  triggerFile,
  handleFile,
  onBack,
  onContinue,
}) {
  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <ScanUploadRow
          scanned={files.scannedDocument}
          uploaded={files.uploadedDocument}
          onScan={() => triggerFile("scan-document")}
          onUpload={() => triggerFile("upload-document")}
        />
        <InfoBanner>
          <span>
            <strong>
              The system reads the document and suggests matching details.
            </strong>{" "}
            You can edit every value and manually add anything that was not
            found.
          </span>
        </InfoBanner>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4 mt-6">
          <SearchableSelect
            label="Vehicle Category"
            required
            options={CATEGORY_OPTIONS}
            value={form.vehicleCategory}
            onChange={(v) => update("vehicleCategory", v)}
            placeholder="Select category"
          />
          <FormInputField
            label="Make / Model"
            required
            value={form.makeModel}
            onChange={(e) => update("makeModel", e.target.value)}
          />
          <FormInputField
            label="Colour of Vehicle"
            required
            value={form.colour}
            onChange={(e) => update("colour", e.target.value)}
          />
        </div>

        <div className="mt-2">
          <input
            id="expired-license-upload"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            className="hidden"
            onChange={(e) => handleFile(e, "Expired Vehicle License")}
          />
          <button
            type="button"
            onClick={() => triggerFile("expired-license-upload")}
            className={`w-full min-h-[160px] border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-3 cursor-pointer transition-colors ${
              files["Expired Vehicle License"]
                ? "border-[#1FA750] bg-[#E6F7F7]"
                : "border-gray-300 bg-white hover:bg-gray-50"
            }`}
          >
            {files["Expired Vehicle License"] ? (
              <>
                <CheckCircle2 size={28} className="text-[#1FA750]" />
                <p className="font-semibold text-gray-900">
                  Expired Vehicle License
                </p>
                <p className="text-sm text-(--blue)">Replace file</p>
              </>
            ) : (
              <>
                <Upload size={28} className="text-gray-400" />
                <p className="text-sm font-medium text-gray-600">
                  Upload Expired Vehicle License
                </p>
              </>
            )}
          </button>
        </div>
      </div>
      <StepNav onBack={onBack} onContinue={onContinue} />
    </>
  );
}

function RenewalPhaseTwo({
  form,
  files,
  update,
  triggerFile,
  handleFile,
  onBack,
  onContinue,
}) {
  return (
    <>
      <div className="mb-6 rounded-xl border border-[#F5D0A9] bg-[#FFF8E8] px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <Clock size={18} className="text-[#C2410C] mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-[#C2410C]">
              License expires in 30 days.
            </p>
            <p className="text-sm text-[#C2410C]/90">
              Renew early to avoid interruption or penalties.
            </p>
          </div>
        </div>
        <StatusBadge status="Due Soon" />
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <p className="font-semibold text-gray-900 mb-4">
          Vehicle Identification
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4">
          <FormInputField
            label="Registration Number"
            required
            value={form.registrationNumber}
            onChange={(e) => update("registrationNumber", e.target.value)}
          />
          <FormInputField
            label="Owner Name"
            required
            value={form.ownerName}
            onChange={(e) => update("ownerName", e.target.value)}
          />
          <FormInputField
            label="Make / Model"
            required
            value={form.makeModel}
            onChange={(e) => update("makeModel", e.target.value)}
          />
        </div>

        <p className="font-semibold text-gray-900 mb-3 mt-2">
          Required Document
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
          <div className="lg:col-span-2">
            <input
              id="expired-license-replace"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              className="hidden"
              onChange={(e) => handleFile(e, "Expired Vehicle License")}
            />
            <div
              className={`rounded-2xl border-2 min-h-[200px] flex flex-col items-center justify-center text-center p-6 ${
                files["Expired Vehicle License"]
                  ? "border-[#1FA750] bg-[#E6F7F7]"
                  : "border-dashed border-gray-300 bg-white"
              }`}
            >
              {files["Expired Vehicle License"] ? (
                <>
                  <div className="w-12 h-12 rounded-full bg-[#1FA750] flex items-center justify-center mb-3">
                    <Check size={22} className="text-white" strokeWidth={3} />
                  </div>
                  <p className="font-semibold text-gray-900">
                    Expired Vehicle License
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Drag and drop or browse · PDF, JPG, PNG · Max 1 MB
                  </p>
                  <button
                    type="button"
                    className="text-sm text-(--blue) underline mt-3 cursor-pointer"
                    onClick={() => triggerFile("expired-license-replace")}
                  >
                    Replace file
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className="flex flex-col items-center gap-2 cursor-pointer"
                  onClick={() => triggerFile("expired-license-replace")}
                >
                  <Upload size={28} className="text-gray-400" />
                  <p className="text-sm font-medium text-gray-600">
                    Upload Expired Vehicle License
                  </p>
                </button>
              )}
            </div>
          </div>

          <div className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-5 h-fit">
            <p className="font-semibold text-gray-900 mb-4">Renewal Summary</p>
            <div className="space-y-3">
              <div className="flex justify-between gap-3 text-sm border-b border-gray-200 pb-3">
                <span className="text-gray-400">Vehicle</span>
                <span className="font-medium text-gray-900 text-right">
                  {form.makeModel || "—"}
                </span>
              </div>
              <div className="flex justify-between gap-3 text-sm border-b border-gray-200 pb-3">
                <span className="text-gray-400">Current expiry</span>
                <span className="font-medium text-gray-900">14 Sep 2026</span>
              </div>
              <div className="flex justify-between gap-3 text-sm">
                <span className="text-gray-400">Service</span>
                <span className="font-medium text-gray-900">
                  License Renewal
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <StepNav onBack={onBack} onContinue={onContinue} />
    </>
  );
}

function ReplacementFields({ form, update }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4">
      <FormInputField
        label="Owner Name"
        required
        value={form.ownerName}
        onChange={(e) => update("ownerName", e.target.value)}
      />
      <FormInputField
        label="Registration Number"
        required
        value={form.registrationNumber}
        onChange={(e) => update("registrationNumber", e.target.value)}
      />
      <FormInputField
        label="Make / Model"
        required
        value={form.makeModel}
        onChange={(e) => update("makeModel", e.target.value)}
      />
      <SearchableSelect
        label="Reason for Replacement"
        required
        options={REPLACEMENT_REASONS}
        value={form.replacementReason}
        onChange={(v) => update("replacementReason", v)}
      />
      <FormInputField
        label="Contact Information"
        required
        value={form.contactInfo}
        onChange={(e) => update("contactInfo", e.target.value)}
      />
    </div>
  );
}

function ReplacementPhaseOne({
  form,
  files,
  update,
  triggerFile,
  onBack,
  onContinue,
}) {
  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <ScanUploadRow
          scanned={files.scannedDocument}
          uploaded={files.uploadedDocument}
          onScan={() => triggerFile("scan-document")}
          onUpload={() => triggerFile("upload-document")}
        />
        <InfoBanner>
          The system reads the document and suggests matching details. You can
          edit every value and manually add anything that was not found.
        </InfoBanner>
        <div className="mt-6">
          <ReplacementFields form={form} update={update} />
        </div>
      </div>
      <StepNav onBack={onBack} onContinue={onContinue} />
    </>
  );
}

function ReplacementPhaseTwo({
  form,
  files,
  update,
  triggerFile,
  handleFile,
  onBack,
  onContinue,
}) {
  const hasPrimary =
    !!files["Supporting Document 1"] ||
    !!files.scannedDocument ||
    !!files.uploadedDocument;

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <p className="font-semibold text-gray-900 mb-4">
          Vehicle & Owner Information
        </p>
        <ReplacementFields form={form} update={update} />

        <div className="mt-6">
          <p className="font-semibold text-gray-900">Supporting Document(s)</p>
          <p className="text-sm text-gray-500 mt-1 mb-4">
            Upload any relevant documentation that supports your replacement
            request.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SupportingDocCard
              inputId="supporting-doc-1"
              uploaded={hasPrimary}
              hasFile={hasPrimary}
              title="Supporting Document 1"
              subtitle="PDF, JPG or PNG - Max 1 MB"
              actionLabel={hasPrimary ? "Replace file" : "Browse files"}
              onPick={() => triggerFile("supporting-doc-1")}
              onChange={(e) => handleFile(e, "Supporting Document 1")}
            />
            <SupportingDocCard
              inputId="supporting-doc-2"
              uploaded={!!files["Supporting Document 2"]}
              hasFile={!!files["Supporting Document 2"]}
              title={
                files["Supporting Document 2"]
                  ? "Supporting Document 2"
                  : "Add another document"
              }
              subtitle={
                files["Supporting Document 2"]
                  ? "PDF, JPG or PNG - Max 1 MB"
                  : "Optional supporting file"
              }
              actionLabel={
                files["Supporting Document 2"] ? "Replace file" : "Browse files"
              }
              onPick={() => triggerFile("supporting-doc-2")}
              onChange={(e) => handleFile(e, "Supporting Document 2")}
            />
          </div>
        </div>

        <div className="mt-4">
          <InfoBanner>
            No additional regulatory document is assumed. The processing team
            may request clarification if required.
          </InfoBanner>
        </div>
      </div>
      <StepNav onBack={onBack} onContinue={onContinue} />
    </>
  );
}

function OwnershipVehicleFields({ form, update }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4">
      <SearchableSelect
        label="Type of Vehicle"
        required
        options={CATEGORY_OPTIONS}
        value={form.vehicleCategory}
        onChange={(v) => update("vehicleCategory", v)}
        placeholder="Select type"
      />
      <FormInputField
        label="Make / Model"
        required
        value={form.makeModel}
        onChange={(e) => update("makeModel", e.target.value)}
      />
      <FormInputField
        label="Colour of Vehicle"
        required
        value={form.colour}
        onChange={(e) => update("colour", e.target.value)}
      />
      <FormInputField
        label="Chassis Number"
        required
        value={form.chassisNumber}
        onChange={(e) => update("chassisNumber", e.target.value)}
      />
      <FormInputField
        label="Engine Number"
        required
        value={form.engineNumber}
        onChange={(e) => update("engineNumber", e.target.value)}
      />
    </div>
  );
}

function OwnershipPhaseOne({
  form,
  files,
  update,
  triggerFile,
  onBack,
  onContinue,
}) {
  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <ScanUploadRow
          scanned={files.scannedDocument}
          uploaded={files.uploadedDocument}
          onScan={() => triggerFile("scan-document")}
          onUpload={() => triggerFile("upload-document")}
        />
        <InfoBanner>
          The system reads the document and suggests matching details. You can
          edit every value and manually add anything that was not found.
        </InfoBanner>
        <div className="mt-6">
          <OwnershipVehicleFields form={form} update={update} />
        </div>
      </div>
      <StepNav onBack={onBack} onContinue={onContinue} />
    </>
  );
}

function OwnershipPhaseTwo({
  form,
  files,
  update,
  triggerFile,
  handleFile,
  onBack,
  onContinue,
}) {
  const hasReceipt =
    !!files["Payment Receipt"] ||
    !!files.scannedDocument ||
    !!files.uploadedDocument;

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 items-end">
          <div>
            <p className="font-semibold text-gray-900 mb-3">Former Owner</p>
            <FormInputField
              label="Name of Former Owner"
              required
              value={form.formerOwner}
              onChange={(e) => update("formerOwner", e.target.value)}
            />
          </div>

          <div>
            <p className="font-semibold text-gray-900 mb-3">New Owner</p>
            <FormInputField
              label="Name of New Owner"
              required
              value={form.ownerName}
              onChange={(e) => update("ownerName", e.target.value)}
            />
          </div>

          <div>
            <FormInputField
              label="Address of New Owner"
              required
              value={form.address}
              onChange={(e) => update("address", e.target.value)}
            />
          </div>
        </div>

        <p className="font-semibold text-gray-900 mb-3">Vehicle Information</p>
        <OwnershipVehicleFields form={form} update={update} />

        <div className="mt-6">
          <p className="font-semibold text-gray-900 mb-4">
            Supporting Documents
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SupportingDocCard
              inputId="payment-receipt"
              uploaded={hasReceipt}
              hasFile={hasReceipt}
              title="Payment Receipt"
              subtitle="PDF, JPG or PNG - Max 1 MB"
              actionLabel={hasReceipt ? "Replace file" : "Browse files"}
              onPick={() => triggerFile("payment-receipt")}
              onChange={(e) => handleFile(e, "Payment Receipt")}
            />
            <SupportingDocCard
              inputId="affidavit"
              uploaded={!!files.Affidavit}
              hasFile={!!files.Affidavit}
              title="Affidavit"
              subtitle="PDF, JPG or PNG - Max 1 MB"
              actionLabel={files.Affidavit ? "Replace file" : "Browse files"}
              onPick={() => triggerFile("affidavit")}
              onChange={(e) => handleFile(e, "Affidavit")}
            />
          </div>
        </div>
      </div>
      <StepNav onBack={onBack} onContinue={onContinue} />
    </>
  );
}

function CustomPlatePhaseOne({
  form,
  files,
  update,
  triggerFile,
  onBack,
  onContinue,
}) {
  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <ScanUploadRow
          scanned={files.scannedDocument}
          uploaded={files.uploadedDocument}
          onScan={() => triggerFile("scan-document")}
          onUpload={() => triggerFile("upload-document")}
        />
        <InfoBanner>
          The system reads the document and suggests matching details. You can
          edit every value and manually add anything that was not found.
        </InfoBanner>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4 mt-6">
          <FormInputField
            label="Full Names of Owner"
            required
            value={form.ownerName}
            onChange={(e) => update("ownerName", e.target.value)}
          />
          <SearchableSelect
            label="Vehicle Category"
            required
            options={CATEGORY_OPTIONS}
            value={form.vehicleCategory}
            onChange={(v) => update("vehicleCategory", v)}
            placeholder="Select category"
          />
          <FormInputField
            label="Make / Model"
            required
            value={form.makeModel}
            onChange={(e) => update("makeModel", e.target.value)}
          />
          <FormInputField
            label="Colour of Vehicle"
            required
            value={form.colour}
            onChange={(e) => update("colour", e.target.value)}
          />
          <FormInputField
            label="Chassis Number"
            required
            value={form.chassisNumber}
            onChange={(e) => update("chassisNumber", e.target.value)}
          />
          <FormInputField
            label="Engine Number"
            required
            value={form.engineNumber}
            onChange={(e) => update("engineNumber", e.target.value)}
          />
        </div>
      </div>
      <StepNav onBack={onBack} onContinue={onContinue} />
    </>
  );
}

function CustomPlatePhaseTwo({ form, update, onBack, onContinue }) {
  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <div className="rounded-2xl border border-[#C4B5FD] bg-[#F5F3FF] p-5 flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-12 h-12 rounded-full bg-(--blue) text-white flex items-center justify-center shrink-0">
              <Star size={20} fill="currentColor" />
            </div>
            <div className="min-w-0">
              <p className="text-sm text-gray-600">
                Preferred Number Plate Name
              </p>
              <p className="text-2xl font-bold text-(--blue) tracking-wide truncate">
                {form.preferredPlate || "—"}
              </p>
            </div>
          </div>
          <p className="text-sm text-gray-600 sm:ml-auto sm:max-w-xs sm:text-right">
            Your preferred name will be reviewed for availability and
            compliance.
          </p>
        </div>

        <p className="font-semibold text-gray-900 mb-4">
          Applicant & Vehicle Details
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4">
          <FormInputField
            label="Full Names of Owner"
            required
            value={form.ownerName}
            onChange={(e) => update("ownerName", e.target.value)}
          />
          <SearchableSelect
            label="Vehicle Category"
            required
            options={CATEGORY_OPTIONS}
            value={form.vehicleCategory}
            onChange={(v) => update("vehicleCategory", v)}
            placeholder="Select category"
          />
          <FormInputField
            label="Make / Model"
            required
            value={form.makeModel}
            onChange={(e) => update("makeModel", e.target.value)}
          />
          <FormInputField
            label="Colour of Vehicle"
            required
            value={form.colour}
            onChange={(e) => update("colour", e.target.value)}
          />
          <FormInputField
            label="Chassis Number"
            required
            value={form.chassisNumber}
            onChange={(e) => update("chassisNumber", e.target.value)}
          />
          <FormInputField
            label="Engine Number"
            required
            value={form.engineNumber}
            onChange={(e) => update("engineNumber", e.target.value)}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
          <FormInputField
            label="Residential Address"
            required
            value={form.address}
            onChange={(e) => update("address", e.target.value)}
          />
          <div>
            <FormInputField
              label="Preferred Number Plate Name"
              required
              value={form.preferredPlate}
              onChange={(e) =>
                update("preferredPlate", e.target.value.toUpperCase())
              }
            />
            <p className="-mt-2 mb-4 text-xs text-gray-500">
              Enter the name you wish to display on the vehicle number plate.
            </p>
          </div>
        </div>

        <InfoBanner tone="orange">
          Availability is confirmed during processing. Alternative suggestions
          may be requested.
        </InfoBanner>
      </div>
      <StepNav onBack={onBack} onContinue={onContinue} />
    </>
  );
}

function GeneralInformationForm({
  form,
  files,
  update,
  triggerFile,
  onBack,
  onContinue,
}) {
  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <ScanUploadRow
          scanned={files.scannedDocument}
          uploaded={files.uploadedDocument}
          onScan={() => triggerFile("scan-document")}
          onUpload={() => triggerFile("upload-document")}
        />
        <InfoBanner>
          The system reads the document and suggests matching details. You can
          edit every value and manually add anything that was not found.
        </InfoBanner>

        <div className="mt-6 space-y-1">
          <p className="font-semibold text-gray-900 mb-3">Owner Information</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
            <FormInputField
              label="Full Name of Owner"
              required
              value={form.ownerName}
              onChange={(e) => update("ownerName", e.target.value)}
            />
            <FormInputField
              label="Residential Address"
              required
              value={form.address}
              onChange={(e) => update("address", e.target.value)}
            />
          </div>
          <p className="font-semibold text-gray-900 mb-3 mt-2">
            Vehicle Information
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4">
            <SearchableSelect
              label="Vehicle Category"
              required
              options={CATEGORY_OPTIONS}
              value={form.vehicleCategory}
              onChange={(v) => update("vehicleCategory", v)}
              placeholder="Select category"
            />
            <FormInputField
              label="Make / Model"
              required
              value={form.makeModel}
              onChange={(e) => update("makeModel", e.target.value)}
            />
            <FormInputField
              label="Colour of Vehicle"
              required
              value={form.colour}
              onChange={(e) => update("colour", e.target.value)}
            />
            <FormInputField
              label="Chassis Number"
              required
              value={form.chassisNumber}
              onChange={(e) => update("chassisNumber", e.target.value)}
            />
            <FormInputField
              label="Engine Number"
              required
              value={form.engineNumber}
              onChange={(e) => update("engineNumber", e.target.value)}
            />
            <FormInputField
              label="Custom Duty"
              value={form.customDuty}
              onChange={(e) => update("customDuty", e.target.value)}
            />
          </div>
        </div>

        <div className="mt-4">
          <InfoBanner>
            <span className="flex items-start gap-2">
              <Shield size={16} className="mt-0.5 shrink-0" />
              Your information is encrypted and used only to process this
              application. Required fields are marked with an asterisk.
            </span>
          </InfoBanner>
        </div>
      </div>
      <StepNav
        onBack={onBack}
        onContinue={onContinue}
        continueLabel="Continue to Documents"
      />
    </>
  );
}

export default function InformationStep({
  form,
  files,
  infoPhase,
  update,
  handleFile,
  triggerFile,
  onBack,
  onContinue,
}) {
  if (form.serviceId === "renewal" && infoPhase === 1) {
    return (
      <RenewalPhaseOne
        form={form}
        files={files}
        update={update}
        triggerFile={triggerFile}
        handleFile={handleFile}
        onBack={onBack}
        onContinue={onContinue}
      />
    );
  }

  if (form.serviceId === "renewal" && infoPhase === 2) {
    return (
      <RenewalPhaseTwo
        form={form}
        files={files}
        update={update}
        triggerFile={triggerFile}
        handleFile={handleFile}
        onBack={onBack}
        onContinue={onContinue}
      />
    );
  }

  if (form.serviceId === "replacement" && infoPhase === 1) {
    return (
      <ReplacementPhaseOne
        form={form}
        files={files}
        update={update}
        triggerFile={triggerFile}
        onBack={onBack}
        onContinue={onContinue}
      />
    );
  }

  if (form.serviceId === "replacement" && infoPhase === 2) {
    return (
      <ReplacementPhaseTwo
        form={form}
        files={files}
        update={update}
        triggerFile={triggerFile}
        handleFile={handleFile}
        onBack={onBack}
        onContinue={onContinue}
      />
    );
  }

  if (form.serviceId === "ownership-change" && infoPhase === 1) {
    return (
      <OwnershipPhaseOne
        form={form}
        files={files}
        update={update}
        triggerFile={triggerFile}
        onBack={onBack}
        onContinue={onContinue}
      />
    );
  }

  if (form.serviceId === "ownership-change" && infoPhase === 2) {
    return (
      <OwnershipPhaseTwo
        form={form}
        files={files}
        update={update}
        triggerFile={triggerFile}
        handleFile={handleFile}
        onBack={onBack}
        onContinue={onContinue}
      />
    );
  }

  if (form.serviceId === "custom-plate" && infoPhase === 1) {
    return (
      <CustomPlatePhaseOne
        form={form}
        files={files}
        update={update}
        triggerFile={triggerFile}
        onBack={onBack}
        onContinue={onContinue}
      />
    );
  }

  if (form.serviceId === "custom-plate" && infoPhase === 2) {
    return (
      <CustomPlatePhaseTwo
        form={form}
        update={update}
        onBack={onBack}
        onContinue={onContinue}
      />
    );
  }

  return (
    <GeneralInformationForm
      form={form}
      files={files}
      update={update}
      triggerFile={triggerFile}
      onBack={onBack}
      onContinue={onContinue}
    />
  );
}
