import { ArrowLeft } from "lucide-react";
import StatusBadge from "../../../../components/ui/StatusBadge";
import CTA from "../../../../components/CTA";
import { getBrandLogo } from "../../../../utils/vehicleUtils";

function Field({ label, value }) {
  return (
    <div>
      <p className="text-sm text-gray-400 mb-1">{label}</p>
      <p className="text-[15px] font-semibold text-gray-900">{value || "—"}</p>
    </div>
  );
}

export default function ApplicationDetails({ application, onClose, onStatusChange }) {
  const logo = getBrandLogo(application.vehicle?.split(" ")[0]);

  return (
    <div className="flex flex-col flex-1">
      <button
        type="button"
        onClick={onClose}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-4 cursor-pointer w-fit"
      >
        <ArrowLeft size={16} />
        Back to applications
      </button>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-black overflow-hidden flex items-center justify-center">
            <img src={logo} alt="" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="font-[title] text-[28px] font-bold">{application.id}</h1>
            <p className="text-[#48486B] text-sm">{application.service} • {application.vehicle}</p>
          </div>
        </div>
        <StatusBadge status={application.status} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-white border rounded-2xl p-5 xl:p-8 flex flex-col gap-8">
          <div>
            <p className="text-sm font-semibold text-gray-900 mb-4">Applicant</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Field label="Full name" value={application.applicant} />
              <Field label="Email" value={application.email} />
              <Field label="Phone" value={application.phone} />
              <Field label="Address" value={application.address} />
              <Field label="Submitted on" value={application.submittedOn} />
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-900 mb-4">Vehicle</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Field label="Vehicle" value={application.vehicle} />
              <Field label="Plate number" value={application.plateNumber} />
              <Field label="Category" value={application.category} />
              <Field label="Colour" value={application.colour} />
              <Field label="Chassis number" value={application.chassisNumber} />
              <Field label="Engine number" value={application.engineNumber} />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="bg-white border rounded-2xl p-5">
            <p className="text-sm font-semibold text-gray-900 mb-4">Payment</p>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-500">Fee</span>
              <span className="font-semibold">{application.fee}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Status</span>
              <StatusBadge status={application.payment} />
            </div>
          </div>

          <div className="bg-white border rounded-2xl p-5">
            <p className="text-sm font-semibold text-gray-900 mb-2">Documents</p>
            {(application.documents || []).length ? (
              <ul className="space-y-2">
                {application.documents.map((doc) => (
                  <li key={doc.id || doc.name} className="text-sm">
                    <a
                      href={doc.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-(--blue) underline"
                    >
                      {doc.name || "Document"}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-500">No documents attached.</p>
            )}
          </div>

          <div className="bg-white border rounded-2xl p-5">
            <p className="text-sm font-semibold text-gray-900 mb-2">Latest update</p>
            <p className="text-sm text-gray-500">{application.note || "—"}</p>
          </div>

          <div className="bg-white border rounded-2xl p-5 flex flex-col gap-3">
            <p className="text-sm font-semibold text-gray-900">Update status</p>
            <CTA
              name="Mark as Processing"
              color="blue"
              variant="outline"
              onClick={() => onStatusChange("Processing")}
            />
            <CTA
              name="Approve Application"
              color="blue"
              onClick={() => onStatusChange("Approved")}
            />
            <CTA
              name="Request Action"
              color="red"
              variant="outline"
              onClick={() => onStatusChange("Action Needed")}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
