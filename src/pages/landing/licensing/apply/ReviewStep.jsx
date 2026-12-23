import CTA from "../../../../components/CTA";
import { InfoBanner, ReviewCard, ReviewRow } from "./shared";

export default function ReviewStep({
  form,
  service,
  uploadedUrls,
  uploadedCount,
  isSubmitting,
  onEdit,
  onBack,
  onContinue,
}) {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ReviewCard title="Applicant Information" onEdit={() => onEdit(2)}>
          <ReviewRow label="Name" value={form.ownerName} />
          <ReviewRow label="Address" value={form.address} />
          <ReviewRow label="Phone" value={form.phone} />
          <ReviewRow label="Email" value={form.email} />
        </ReviewCard>
        <ReviewCard title="Vehicle Information" onEdit={() => onEdit(2)}>
          <ReviewRow label="Vehicle" value={form.makeModel} />
          <ReviewRow label="Category" value={form.vehicleCategory} />
          <ReviewRow label="Chassis" value={form.chassisNumber} />
          <ReviewRow label="Engine" value={form.engineNumber} />
        </ReviewCard>
        <ReviewCard title="Registration Service">
          <ReviewRow label="Type" value={service.name} />
          <ReviewRow
            label="Custom plate"
            value={form.serviceId === "custom-plate" ? form.preferredPlate : "Not requested"}
          />
          <ReviewRow label="Processing location" value="" />
        </ReviewCard>
        <ReviewCard
          title="Documents"
          badge={
            <span className="text-xs px-3 py-1 rounded-full bg-[#E6F7F7] text-[#1FA750] font-medium">
              {uploadedCount === service.documents.length
                ? "All uploaded"
                : `${uploadedCount}/${service.documents.length}`}
            </span>
          }
        >
          {service.documents.map((doc) => (
            <ReviewRow
              key={doc}
              label={doc}
              value={uploadedUrls[doc] ? "Uploaded" : "Pending"}
            />
          ))}
        </ReviewCard>
      </div>

      <div className="mt-4">
        <InfoBanner>
          <span>
            <strong>By continuing, you confirm that the supplied information is accurate.</strong>{" "}
            You can still edit any section before payment.
          </span>
        </InfoBanner>
      </div>

      <div className="flex justify-between mt-6">
        <CTA name="Edit Application" variant="outline" color="blue" onClick={onBack} />
        <CTA
          name={isSubmitting ? "Submitting..." : "Continue to Payment"}
          color="blue"
          onClick={onContinue}
          disabled={isSubmitting}
        />
      </div>
    </>
  );
}
