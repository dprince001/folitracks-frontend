export const LICENSE_SERVICES = [
  {
    id: "new-registration",
    name: "New Registration",
    apiType: "New Registration",
    applyName: "New Registration",
    applyTitle: "New Vehicle Registration",
    short: "First-time registration",
    applyShort: "Register a vehicle for the first time and get plates issued.",
    description:
      "Register a vehicle for the first time. Submit your vehicle details, owner information, and required documents to get your plates and papers.",
    cta: "Get Started",
    fee: "₦35,750",
    governmentFee: "₦30,000",
    platformFee: "₦5,750",
    documents: ["Proof of Ownership", "Custom Duty Receipt", "Valid Identification"],
    iconBg: "#EEE9FF",
    iconColor: "#5B4BCC",
  },
  {
    id: "renewal",
    name: "Renewal",
    apiType: "Renewal",
    applyName: "Renewal",
    applyTitle: "Renew Vehicle License",
    short: "Renew expired documents",
    applyShort: "Renew expired or soon-to-expire vehicle documents.",
    description:
      "Renew expired or expiring vehicle documents. Stay compliant on the road with a fast and easy renewal process handled online.",
    cta: "Renew Now",
    fee: "₦18,500",
    governmentFee: "₦15,000",
    platformFee: "₦3,500",
    documents: ["Expired Vehicle License", "Valid Identification", "Proof of Insurance"],
    iconBg: "#FFF8E8",
    iconColor: "#E6B800",
  },
  {
    id: "replacement",
    name: "Replacement",
    apiType: "Replacement",
    applyName: "Replacement",
    applyTitle: "Replace Vehicle Documents",
    short: "Replace documents",
    applyShort: "Replace lost, damaged, or stolen vehicle papers.",
    description:
      "Apply for replacement documents when your vehicle papers are lost, damaged, or stolen. Get certified duplicates quickly and securely.",
    cta: "Apply Now",
    fee: "₦22,000",
    governmentFee: "₦18,000",
    platformFee: "₦4,000",
    documents: ["Police Report", "Valid Identification", "Affidavit"],
    iconBg: "#E8F8EF",
    iconColor: "#1FA750",
  },
  {
    id: "ownership-change",
    name: "Change of Ownership",
    apiType: "Ownership Change",
    applyName: "Ownership Change",
    applyTitle: "Change of Ownership / Pre-registration",
    short: "Transfer ownership",
    applyShort: "Transfer a registered vehicle to a new owner.",
    description:
      "Submit information and documents for ownership transfer. We handle the pre-registration steps for a seamless change of title.",
    cta: "Transfer Now",
    fee: "₦25,000",
    governmentFee: "₦20,000",
    platformFee: "₦5,000",
    documents: ["Signed Purchase Agreement", "Previous Proof of Ownership", "Valid Identification"],
    iconBg: "#FDEEEF",
    iconColor: "#DC3545",
  },
  {
    id: "custom-plate",
    name: "Customized Number Plate",
    apiType: "Custom Plate",
    applyName: "Custom Plate",
    applyTitle: "Customized Vehicle Number Plate",
    short: "Preferred plate name",
    applyShort: "Provide registration details and your preferred plate name.",
    description:
      "Register and provide a preferred number plate name. Make your vehicle stand out with a personalized plate that reflects your identity.",
    cta: "Customize Plate",
    fee: "₦85,000",
    governmentFee: "₦75,000",
    platformFee: "₦10,000",
    documents: ["Preferred Plate Request", "Valid Identification", "Proof of Ownership"],
    iconBg: "#F3E8FF",
    iconColor: "#8B5CF6",
  },
];

export const VEHICLE_CATEGORIES = [
  {
    id: "private",
    name: "Private Vehicle",
    apiValue: "Private",
    description: "Personal or family use.",
  },
  {
    id: "commercial",
    name: "Commercial Vehicle",
    apiValue: "Commercial",
    description: "Business or public transport.",
  },
];

export const APPLY_STEPS = [
  { id: 1, key: "service", label: "Service" },
  { id: 2, key: "information", label: "Information" },
  { id: 3, key: "documents", label: "Documents" },
  { id: 4, key: "review", label: "Review" },
  { id: 5, key: "payment", label: "Payment" },
  { id: 6, key: "complete", label: "Complete" },
];

export const REPLACEMENT_REASONS = [
  "Lost vehicle license",
  "Damaged vehicle license",
  "Stolen vehicle license",
  "Other",
];

export const LICENSE_PAYMENT_STORAGE_KEY = "folitracksLicensePayment";
export const LICENSE_DRAFT_STORAGE_KEY = "folitracksLicenseDraft";

export function readLicenseDraft() {
  try {
    return JSON.parse(sessionStorage.getItem(LICENSE_DRAFT_STORAGE_KEY) || "null");
  } catch {
    return null;
  }
}

export function saveLicenseDraft(draft) {
  sessionStorage.setItem(
    LICENSE_DRAFT_STORAGE_KEY,
    JSON.stringify({ ...draft, savedAt: Date.now() }),
  );
}

export function clearLicenseDraft() {
  sessionStorage.removeItem(LICENSE_DRAFT_STORAGE_KEY);
}

export const getLicenseService = (id) =>
  LICENSE_SERVICES.find((service) => service.id === id) || LICENSE_SERVICES[0];

const SKIP_DOC_KEYS = new Set(["scannedDocument", "uploadedDocument"]);

export function buildRegistrationDocuments(uploadedUrls = {}) {
  return Object.entries(uploadedUrls)
    .filter(([key, url]) => url && !SKIP_DOC_KEYS.has(key))
    .map(([name, url]) => ({
      id: crypto.randomUUID(),
      name,
      url,
    }));
}

export function buildCreateRegistrationPayload(form, uploadedUrls = {}) {
  const service = getLicenseService(form.serviceId);
  const category =
    form.vehicleCategory === "Commercial" || form.categoryId === "commercial"
      ? "Commercial"
      : "Private";

  const payload = {
    type: service.apiType,
    ownerName: form.ownerName || undefined,
    registrationNumber: form.registrationNumber || undefined,
    residentialAddress: form.address || undefined,
    vehicleMake: form.makeModel || undefined,
    vehicleColor: form.colour || undefined,
    chassisNumber: form.chassisNumber || undefined,
    engineNumber: form.engineNumber || undefined,
    customDuty: form.customDuty || undefined,
    vehicleCategory: category,
    reasonForReplacement: form.replacementReason || undefined,
    contactInformation: form.contactInfo || undefined,
    nameOfFormerOwner: form.formerOwner || undefined,
    nameOfNewOwner:
      form.serviceId === "ownership-change" ? form.ownerName || undefined : undefined,
    addressOfNewOwner:
      form.serviceId === "ownership-change" ? form.address || undefined : undefined,
    preferredPlateNumber: form.preferredPlate || undefined,
    documents: buildRegistrationDocuments(uploadedUrls),
  };

  return Object.fromEntries(
    Object.entries(payload).filter(([, value]) => {
      if (value === undefined || value === "") return false;
      if (Array.isArray(value) && value.length === 0) return false;
      return true;
    }),
  );
}

export function extractPaymentUrl(response) {
  const data = response?.data ?? response;
  return (
    data?.authorization_url ||
    data?.authorizationUrl ||
    data?.paymentUrl ||
    data?.payment_url ||
    data?.checkoutUrl ||
    data?.checkout_url ||
    data?.url ||
    data?.link ||
    null
  );
}

export function extractPaymentReference(response) {
  const data = response?.data ?? response;
  return data?.reference || data?.paymentReference || data?.payment_reference || "";
}

export function extractRegistrationId(response) {
  const data = response?.data ?? response;
  return data?._id || data?.id || data?.registrationId || "";
}

export function mapRegistrationToApplication(item = {}) {
  const paymentStatus = String(
    item.paymentStatus || item.payment?.status || item.payment || "",
  ).toLowerCase();
  const paid =
    paymentStatus.includes("success") ||
    paymentStatus.includes("paid") ||
    item.isPaid === true;

  return {
    id: item.applicationId || item._id || item.id || "—",
    applicant: item.applicant || item.ownerName || item.nameOfNewOwner || "—",
    email: "",
    phone: item.contactInformation || "",
    service: item.service || item.type || "—",
    vehicle: item.vehicleMake || "—",
    plateNumber: item.registrationNumber || item.preferredPlateNumber || "—",
    category: item.vehicleCategory || "—",
    colour: item.vehicleColor || "",
    chassisNumber: item.chassisNumber || "",
    engineNumber: item.engineNumber || "",
    address: item.residentialAddress || item.addressOfNewOwner || "",
    fee: item.amountPaid || item.fee || item.totalAmount || "",
    payment: paid ? "Paid" : item.paymentStatus || item.payment || "Pending",
    submittedOn: item.createdAt
      ? new Date(item.createdAt).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      : "",
    status: item.status || (paid ? "Under Review" : "Pending Payment"),
    note: item.note || item.remarks || "",
    documents: item.documents || [],
    raw: item,
  };
}
