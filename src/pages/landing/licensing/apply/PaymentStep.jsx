import {
  CheckCircle2,
  Clock,
  Lock,
  RefreshCw,
  Shield,
  Wallet,
} from "lucide-react";
import CTA from "../../../../components/CTA";
import { InfoBanner, ReviewRow } from "./shared";

function PaymentStates({
  paymentState,
  paymentRef,
  paymentError,
  onCancel,
  onDone,
  onRetry,
  onReturn,
}) {
  return (
    <div className="max-w-md mx-auto bg-white border border-gray-200 rounded-2xl p-6">
      {paymentState === "processing" && (
        <>
          <div className="flex items-center gap-2 mb-3">
            <Clock size={20} className="text-[#C2410C]" />
            <p className="font-bold">Payment Processing</p>
          </div>
          <p className="text-sm text-gray-500 mb-4">Confirming payment with the provider...</p>
          <InfoBanner tone="orange">Please keep this page open.</InfoBanner>
          <div className="mt-4">
            <CTA name="Cancel" variant="outline" color="blue" onClick={onCancel} />
          </div>
        </>
      )}
      {paymentState === "success" && (
        <>
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 size={20} className="text-[#1FA750]" />
            <p className="font-bold">Payment Successful</p>
          </div>
          <p className="text-sm text-gray-500 mb-4">Your payment has been confirmed.</p>
          <InfoBanner tone="green">Reference: {paymentRef}</InfoBanner>
          <div className="mt-4">
            <CTA name="Done" color="blue" onClick={onDone} />
          </div>
        </>
      )}
      {paymentState === "failed" && (
        <>
          <div className="flex items-center gap-2 mb-3">
            <RefreshCw size={20} className="text-(--red)" />
            <p className="font-bold">Payment Failed</p>
          </div>
          <p className="text-sm text-gray-500 mb-4">We could not start or complete this payment.</p>
          <InfoBanner tone="red">
            {paymentError || "No amount was deducted. Please try again."}
          </InfoBanner>
          <div className="mt-4">
            <CTA name="Retry Payment" color="red" onClick={onRetry} />
          </div>
        </>
      )}
      {paymentState === "cancelled" && (
        <>
          <div className="flex items-center gap-2 mb-3">
            <Wallet size={20} className="text-gray-500" />
            <p className="font-bold">Payment Cancelled</p>
          </div>
          <p className="text-sm text-gray-500 mb-4">The payment section was cancelled.</p>
          <InfoBanner>You can restart payment anytime.</InfoBanner>
          <div className="mt-4">
            <CTA name="Return to Payment" variant="outline" color="blue" onClick={onReturn} />
          </div>
        </>
      )}
    </div>
  );
}

export default function PaymentStep({
  form,
  service,
  applicationId,
  paymentState,
  paymentRef,
  paymentError,
  isPaying,
  onBack,
  onStartPayment,
  onCancel,
  onDone,
  onRetry,
  onReturn,
}) {
  if (paymentState) {
    return (
      <PaymentStates
        paymentState={paymentState}
        paymentRef={paymentRef}
        paymentError={paymentError}
        onCancel={onCancel}
        onDone={onDone}
        onRetry={onRetry}
        onReturn={onReturn}
      />
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 bg-white border border-gray-200 rounded-2xl p-6">
          <p className="font-semibold text-gray-900 mb-4">Application Summary</p>
          <div className="space-y-3 mb-6">
            <ReviewRow label="Application ID" value={applicationId || "Assigned after payment"} />
            <ReviewRow label="Registration type" value={service.name} />
            <ReviewRow label="Vehicle" value={form.makeModel} />
            <ReviewRow label="Registration number" value={form.registrationNumber || "Pending"} />
          </div>
          <div className="border-t border-gray-100 pt-4 space-y-3">
            <p className="font-semibold text-gray-900 mb-2">Fee Breakdown</p>
            <ReviewRow label="Government Registration Fee" value={service.governmentFee} />
            <ReviewRow label="Platform Service Fee" value={service.platformFee} />
            <div className="flex justify-between items-center pt-3 border-t border-gray-100">
              <span className="font-semibold">Total Amount</span>
              <span className="text-xl font-bold text-(--blue)">{service.fee}</span>
            </div>
          </div>
          <div className="mt-5">
            <InfoBanner tone="green">
              <span className="flex items-center gap-2">
                <Shield size={16} />
                Secure third-party payment. Foltracks does not store your card details.
              </span>
            </InfoBanner>
          </div>
        </div>

        <div className="lg:col-span-2 bg-[#F8FAFC] border border-gray-200 rounded-2xl p-6 flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-(--blue) flex items-center justify-center mb-4">
            <Lock size={24} className="text-white" />
          </div>
          <p className="font-bold text-lg text-gray-900">Secure Checkout</p>
          <p className="text-sm text-gray-500 mt-2 mb-6">
            You will be redirected to our trusted payment provider.
          </p>
          <div className="w-full bg-white border border-gray-200 rounded-xl p-4 mb-3">
            <p className="text-xs text-gray-400">Amount to Pay</p>
            <p className="text-2xl font-bold text-(--blue) mt-1">{service.fee}</p>
          </div>
          <p className="text-xs text-[#1FA750] flex items-center gap-1 mb-6">
            <Lock size={12} /> Encrypted connection
          </p>
          <CTA
            name={isPaying ? "Redirecting..." : "Proceed to Secure Payment"}
            color="blue"
            className="w-full"
            onClick={onStartPayment}
            disabled={isPaying}
          />
        </div>
      </div>
      <div className="mt-6">
        <CTA name="Back" variant="outline" color="blue" onClick={onBack} />
      </div>
    </>
  );
}
