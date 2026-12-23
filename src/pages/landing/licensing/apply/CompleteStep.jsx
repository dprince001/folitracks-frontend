import { useNavigate } from "react-router-dom";
import CTA from "../../../../components/CTA";
import StatusBadge from "../../../../components/ui/StatusBadge";
import SuccessCheck from "../../../../assets/svgs/SuccessCheck";
import { InfoBanner } from "./shared";

export default function CompleteStep({
  form,
  service,
  applicationId,
  paymentRef,
  submittedOn,
}) {
  const navigate = useNavigate();

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex flex-col items-center text-center mb-8">
        <SuccessCheck />
        <h2 className="text-2xl font-bold mt-6 mb-2">Application Submitted Successfully</h2>
        <p className="text-gray-500">We have received your vehicle licensing application.</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <div className="flex justify-end mb-4">
          <StatusBadge status="Application Submitted" />
        </div>
        <div className="space-y-4">
          {[
            ["Application ID", applicationId],
            ["Payment Reference", paymentRef],
            ["Registration Type", service.name],
            ["Vehicle", form.makeModel],
            ["Amount Paid", service.fee],
            ["Date Submitted", submittedOn],
          ].map(([label, value]) => (
            <div
              key={label}
              className="flex justify-between gap-4 border-b border-gray-100 pb-3 last:border-0"
            >
              <span className="text-sm text-gray-400">{label}</span>
              <span className="text-sm font-semibold text-gray-900">{value}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <CTA
            name="View Application"
            color="blue"
            onClick={() => navigate("/dashboard/licensing")}
          />
          <CTA
            name="Download Receipt"
            variant="outline"
            color="blue"
            onClick={() => window.print()}
          />
          <CTA
            name="Track Application"
            variant="outline"
            color="blue"
            onClick={() => navigate("/dashboard/licensing")}
          />
        </div>
      </div>

      <div className="mt-4">
        <InfoBanner tone="green">
          Your Folitracks account is ready. Your vehicle will appear under My Vehicles. Continue to
          activate your password and notifications.
        </InfoBanner>
      </div>

      <div className="flex justify-center mt-6">
        <CTA
          name="Back to Licensing"
          variant="outline"
          color="blue"
          onClick={() => navigate("/licensing")}
        />
      </div>
    </div>
  );
}
