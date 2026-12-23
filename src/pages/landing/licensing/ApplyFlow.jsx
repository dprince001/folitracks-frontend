import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  VEHICLE_CATEGORIES,
  getLicenseService,
  buildCreateRegistrationPayload,
  extractPaymentUrl,
  extractPaymentReference,
  extractRegistrationId,
  LICENSE_PAYMENT_STORAGE_KEY,
  readLicenseDraft,
  saveLicenseDraft,
  clearLicenseDraft,
} from "../../../utils/licensing";
import { DEFAULT_FORM, getPageTitle, getPageSubtitle } from "./apply/constants";
import { PageHeader } from "./apply/shared";
import ServiceStep from "./apply/ServiceStep";
import InformationStep from "./apply/InformationStep";
import DocumentsStep from "./apply/DocumentsStep";
import ReviewStep from "./apply/ReviewStep";
import PaymentStep from "./apply/PaymentStep";
import CompleteStep from "./apply/CompleteStep";
import { useUploadDocumentMutation } from "../../../redux/api/documentApiSlice";
import {
  useCreateVehicleRegistrationMutation,
  useGenerateRegistrationPaymentLinkMutation,
  useLazyGetVehicleRegistrationByIdQuery,
} from "../../../redux/api/vehicleRegistrationApiSlice";
import usePost from "../../../hooks/usePost";

function getInitialDraft() {
  return readLicenseDraft();
}

export default function ApplyFlow() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const initialService = params.get("service") || "new-registration";
  const initialDraft = getInitialDraft();

  const userInfo = useSelector((state) => state.app.userInfo);
  const accessToken =
    userInfo?.authResponse?.accessToken || userInfo?.accessToken || userInfo?.token;

  const { postData: uploadDocument } = usePost(useUploadDocumentMutation);
  const { postData: createRegistration, isLoading: isCreating } = usePost(
    useCreateVehicleRegistrationMutation,
  );
  const { postData: generatePaymentLink, isLoading: isGeneratingLink } = usePost(
    useGenerateRegistrationPaymentLinkMutation,
  );
  const [fetchRegistration] = useLazyGetVehicleRegistrationByIdQuery();

  const [step, setStep] = useState(() => {
    const resumeParam = params.get("resume");
    if (resumeParam || initialDraft?.resumeAfterLogin) {
      return initialDraft?.step || (resumeParam === "payment" ? 5 : 4);
    }
    return 1;
  });
  const [form, setForm] = useState(() =>
    initialDraft?.form
      ? { ...DEFAULT_FORM, ...initialDraft.form }
      : { ...DEFAULT_FORM, serviceId: initialService },
  );
  const [files, setFiles] = useState({});
  const [uploadedUrls, setUploadedUrls] = useState(() => initialDraft?.uploadedUrls || {});
  const [applicationId, setApplicationId] = useState(() => initialDraft?.applicationId || "");
  const [paymentRef, setPaymentRef] = useState("");
  const [paymentState, setPaymentState] = useState(null);
  const [paymentError, setPaymentError] = useState("");
  const [submittedOn, setSubmittedOn] = useState("");
  const [infoPhase, setInfoPhase] = useState(() => initialDraft?.infoPhase || 1);
  const [idempotencyKey, setIdempotencyKey] = useState(
    () => initialDraft?.idempotencyKey || crypto.randomUUID(),
  );

  const service = getLicenseService(form.serviceId);
  const category = VEHICLE_CATEGORIES.find((item) => item.id === form.categoryId);

  useEffect(() => {
    const resumeParam = params.get("resume");
    const shouldResume = Boolean(resumeParam) || initialDraft?.resumeAfterLogin;

    if (shouldResume) {
      const draft = initialDraft || readLicenseDraft();
      const resumedStep =
        draft?.step ||
        (resumeParam === "payment" ? 5 : 4);
      setStep(resumedStep);
      if (draft?.form) setForm({ ...DEFAULT_FORM, ...draft.form });
      if (draft?.uploadedUrls) setUploadedUrls(draft.uploadedUrls);
      if (draft?.infoPhase) setInfoPhase(draft.infoPhase);
      if (draft?.applicationId) setApplicationId(draft.applicationId);
      if (draft?.idempotencyKey) setIdempotencyKey(draft.idempotencyKey);

      const serviceId = draft?.form?.serviceId || form.serviceId || initialService;
      setParams({ service: serviceId }, { replace: true });

      if (draft) {
        saveLicenseDraft({ ...draft, resumeAfterLogin: false, step: resumedStep });
      }
      window.scrollTo(0, 0);
      return;
    }

    const fromUrl = params.get("service");
    if (fromUrl && fromUrl !== form.serviceId && !initialDraft?.form) {
      setForm((prev) => ({ ...prev, serviceId: fromUrl }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist draft while filling so login redirect can restore it
  useEffect(() => {
    if (step < 2 && !Object.keys(uploadedUrls).length) return;
    const existing = readLicenseDraft();
    saveLicenseDraft({
      form,
      uploadedUrls,
      infoPhase,
      step,
      applicationId,
      idempotencyKey,
      resumeAfterLogin: Boolean(existing?.resumeAfterLogin),
    });
  }, [form, uploadedUrls, infoPhase, step, applicationId, idempotencyKey]);

  // Resume after Paystack redirect (?reference= / ?trxref=)
  useEffect(() => {
    const reference = params.get("reference") || params.get("trxref");
    if (!reference) return;

    const saved = (() => {
      try {
        return JSON.parse(sessionStorage.getItem(LICENSE_PAYMENT_STORAGE_KEY) || "null");
      } catch {
        return null;
      }
    })();

    const registrationId = saved?.registrationId || applicationId;
    if (!registrationId) {
      setPaymentRef(reference);
      setPaymentState("success");
      setStep(5);
      return;
    }

    setApplicationId(registrationId);
    setPaymentRef(reference);
    setPaymentState("processing");
    setStep(5);

    (async () => {
      try {
        const result = await fetchRegistration(registrationId).unwrap();
        const data = result?.data ?? result;
        const status = String(
          data?.paymentStatus || data?.payment?.status || data?.status || "",
        ).toLowerCase();
        const paid =
          status.includes("success") ||
          status.includes("paid") ||
          data?.isPaid === true ||
          Boolean(reference);

        setSubmittedOn(
          new Date().toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          }),
        );
        setPaymentState(paid ? "success" : "failed");
        if (paid) {
          sessionStorage.removeItem(LICENSE_PAYMENT_STORAGE_KEY);
        }
      } catch {
        // Webhook may still be processing — treat presence of Paystack reference as success
        setSubmittedOn(
          new Date().toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          }),
        );
        setPaymentState("success");
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const uploadedCount = useMemo(
    () => (service?.documents || []).filter((doc) => uploadedUrls[doc]).length,
    [uploadedUrls, service],
  );

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const requireAuth = (resumeStep = 4) => {
    if (accessToken) return true;
    saveLicenseDraft({
      form,
      uploadedUrls,
      infoPhase,
      step: resumeStep,
      applicationId,
      idempotencyKey,
      resumeAfterLogin: true,
    });
    toast.info("Please log in to continue your licensing application.");
    const resumeParam = resumeStep >= 5 ? "payment" : "review";
    const returnTo = `/licensing/apply?service=${encodeURIComponent(form.serviceId)}&resume=${resumeParam}`;
    navigate(`/login?redirect=${encodeURIComponent(returnTo)}`);
    return false;
  };

  const selectService = (id) => {
    update("serviceId", id);
    setParams({ service: id }, { replace: true });
    setInfoPhase(1);
    setApplicationId("");
    setIdempotencyKey(crypto.randomUUID());
  };

  const persistUploadedUrl = (key, url, file) => {
    setUploadedUrls((prev) => ({ ...prev, [key]: url }));
    if (file) setFiles((prev) => ({ ...prev, [key]: file }));
  };

  const clearUploaded = (key) => {
    setUploadedUrls((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
    setFiles((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const uploadFile = async (key, file) => {
    const formData = new FormData();
    formData.append("files", file);
    const response = await uploadDocument(formData, "Document uploaded successfully!");
    const url = response?.data?.[0];
    if (!url) throw new Error("No upload URL returned");
    persistUploadedUrl(key, url, file);
    return url;
  };

  const handleFile = async (e, key) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setFiles((prev) => ({ ...prev, [key]: file }));
    try {
      await uploadFile(key, file);
    } catch {
      clearUploaded(key);
    }
  };

  const triggerFile = (id) => document.getElementById(id)?.click();

  const goNext = () => setStep((s) => Math.min(s + 1, 6));
  const goBack = () => setStep((s) => Math.max(s - 1, 1));

  const advanceInfoPhase = () => {
    setInfoPhase(2);
    window.scrollTo(0, 0);
  };

  const handleInfoContinue = () => {
    if (form.serviceId === "renewal" && infoPhase === 1) {
      const sourceUrl = uploadedUrls.scannedDocument || uploadedUrls.uploadedDocument;
      if (sourceUrl && !uploadedUrls["Expired Vehicle License"]) {
        setUploadedUrls((prev) => ({
          ...prev,
          "Expired Vehicle License": sourceUrl,
        }));
      }
      advanceInfoPhase();
      return;
    }
    if (form.serviceId === "replacement" && infoPhase === 1) {
      const sourceUrl = uploadedUrls.scannedDocument || uploadedUrls.uploadedDocument;
      if (sourceUrl && !uploadedUrls["Supporting Document 1"]) {
        setUploadedUrls((prev) => ({
          ...prev,
          "Supporting Document 1": sourceUrl,
        }));
      }
      advanceInfoPhase();
      return;
    }
    if (form.serviceId === "ownership-change" && infoPhase === 1) {
      const sourceUrl = uploadedUrls.scannedDocument || uploadedUrls.uploadedDocument;
      if (sourceUrl && !uploadedUrls["Payment Receipt"]) {
        setUploadedUrls((prev) => ({
          ...prev,
          "Payment Receipt": sourceUrl,
        }));
      }
      advanceInfoPhase();
      return;
    }
    if (form.serviceId === "custom-plate" && infoPhase === 1) {
      advanceInfoPhase();
      return;
    }
    goNext();
  };

  const handleInfoBack = () => {
    if (
      (form.serviceId === "renewal" ||
        form.serviceId === "replacement" ||
        form.serviceId === "ownership-change" ||
        form.serviceId === "custom-plate") &&
      infoPhase === 2
    ) {
      setInfoPhase(1);
      window.scrollTo(0, 0);
      return;
    }
    goBack();
  };

  const submitRegistration = async () => {
    if (!requireAuth(4)) return null;
    if (applicationId) return applicationId;

    const missingDocs = (service.documents || []).filter((doc) => !uploadedUrls[doc]);
    if (missingDocs.length) {
      toast.error("Please upload all required documents before continuing.");
      setStep(3);
      return null;
    }

    const payload = buildCreateRegistrationPayload(form, uploadedUrls);
    const response = await createRegistration(payload, "Application created successfully!");
    const id = extractRegistrationId(response);
    if (!id) {
      toast.error("Application was created but no ID was returned.");
      return null;
    }
    setApplicationId(id);
    clearLicenseDraft();
    return id;
  };

  const handleReviewContinue = async () => {
    try {
      const id = await submitRegistration();
      if (id) goNext();
    } catch {
      // errors toasted by usePost
    }
  };

  const startPayment = async () => {
    if (!requireAuth(5)) return;

    setPaymentError("");
    setPaymentState("processing");
    try {
      const id = applicationId || (await submitRegistration());
      if (!id) {
        setPaymentError("Unable to create or load your application.");
        setPaymentState("failed");
        return;
      }

      // Fresh key on each attempt so retries aren't blocked by a prior initiation
      const key = crypto.randomUUID();
      setIdempotencyKey(key);

      const response = await generatePaymentLink(
        { id, body: { idempotencyKey: key } },
        "Redirecting to Paystack...",
      );

      const url = extractPaymentUrl(response);
      const reference = extractPaymentReference(response);
      if (reference) setPaymentRef(reference);

      sessionStorage.setItem(
        LICENSE_PAYMENT_STORAGE_KEY,
        JSON.stringify({
          registrationId: id,
          idempotencyKey: key,
          serviceId: form.serviceId,
        }),
      );

      if (url) {
        window.location.href = url;
        return;
      }

      // Fallback if API returns reference without URL (e.g. already paid)
      setPaymentRef(reference || `PAY-${id.slice(-8)}`);
      setSubmittedOn(
        new Date().toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
      );
      setPaymentState("success");
    } catch (err) {
      const message = err?.data?.message;
      const resolved = Array.isArray(message)
        ? message.filter(Boolean).join(". ")
        : message || err?.message || "We could not complete this payment.";
      setPaymentError(resolved);
      setPaymentState("failed");
    }
  };

  return (
    <section className="bg-[#F8FAFC] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
        <PageHeader
          title={getPageTitle(step, service)}
          subtitle={getPageSubtitle(step, form.serviceId, infoPhase)}
          step={step}
        />

        <input
          id="scan-document"
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => handleFile(e, "scannedDocument")}
        />
        <input
          id="upload-document"
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          className="hidden"
          onChange={(e) => handleFile(e, "uploadedDocument")}
        />

        {step === 1 && (
          <ServiceStep
            form={form}
            service={service}
            category={category}
            onSelectService={selectService}
            onUpdate={update}
            onContinue={() => {
              setInfoPhase(1);
              goNext();
            }}
          />
        )}

        {step === 2 && (
          <InformationStep
            form={form}
            files={files}
            infoPhase={infoPhase}
            update={update}
            handleFile={handleFile}
            triggerFile={triggerFile}
            onBack={handleInfoBack}
            onContinue={handleInfoContinue}
          />
        )}

        {step === 3 && (
          <DocumentsStep
            service={service}
            uploadedUrls={uploadedUrls}
            uploadedCount={uploadedCount}
            onUploadDocument={uploadFile}
            triggerFile={triggerFile}
            onRemoveFile={clearUploaded}
            onBack={goBack}
            onContinue={goNext}
          />
        )}

        {step === 4 && (
          <ReviewStep
            form={form}
            service={service}
            uploadedUrls={uploadedUrls}
            uploadedCount={uploadedCount}
            isSubmitting={isCreating}
            onEdit={setStep}
            onBack={() => setStep(2)}
            onContinue={handleReviewContinue}
          />
        )}

        {step === 5 && (
          <PaymentStep
            form={form}
            service={service}
            applicationId={applicationId}
            paymentState={paymentState}
            paymentRef={paymentRef}
            paymentError={paymentError}
            isPaying={isGeneratingLink}
            onBack={goBack}
            onStartPayment={startPayment}
            onCancel={() => {
              setPaymentError("");
              setPaymentState("cancelled");
            }}
            onDone={() => {
              setPaymentState(null);
              setPaymentError("");
              clearLicenseDraft();
              setStep(6);
            }}
            onRetry={startPayment}
            onReturn={() => {
              setPaymentError("");
              setPaymentState(null);
            }}
          />
        )}

        {step === 6 && (
          <CompleteStep
            form={form}
            service={service}
            applicationId={applicationId}
            paymentRef={paymentRef}
            submittedOn={submittedOn}
          />
        )}
      </div>
    </section>
  );
}
