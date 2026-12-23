import { FilePlus, RefreshCw, Copy, Users, Tag } from "lucide-react";

export const SERVICE_ICONS = {
  "new-registration": FilePlus,
  renewal: RefreshCw,
  replacement: Copy,
  "ownership-change": Users,
  "custom-plate": Tag,
};

export const CATEGORY_OPTIONS = ["Private", "Commercial"];

export const DEFAULT_FORM = {
  serviceId: "new-registration",
  categoryId: "private",
  ownerName: "",
  address: "",
  phone: "",
  email: "",
  vehicleCategory: "Private",
  makeModel: "",
  colour: "",
  chassisNumber: "",
  engineNumber: "",
  customDuty: "",
  registrationNumber: "",
  formerOwner: "",
  preferredPlate: "",
  replacementReason: "Lost vehicle license",
  contactInfo: "",
};

export function getPageTitle(step, service) {
  if (step === 1) return "Start Vehicle Licensing Application";
  if (step === 3) return "Upload Supporting Documents";
  if (step === 4) return "Review Application";
  if (step === 5) return "Secure Payment";
  if (step === 6) return "Application Confirmation";
  return service.applyTitle;
}

export function getPageSubtitle(step, serviceId, infoPhase) {
  if (step === 1) return "Choose a service and vehicle category to begin.";
  if (step === 2 && serviceId === "ownership-change") {
    return "Transfer a registered vehicle to a new owner.";
  }
  if (step === 2 && serviceId === "custom-plate" && infoPhase === 2) {
    return "Provide registration details and your preferred plate name.";
  }
  if (step === 2 && serviceId === "renewal" && infoPhase === 2) {
    return "Upload the expired license and confirm vehicle details.";
  }
  if (step === 2 && serviceId === "replacement" && infoPhase === 2) {
    return "Provide identifying information and relevant supporting documents.";
  }
  if (step === 3) return "Add the required files before reviewing your application.";
  if (step === 4) return "Confirm your information before proceeding to payment.";
  if (step === 5) return "Review the fee breakdown and continue to our payment partner.";
  if (step === 6) return "Payment completed and application submitted.";
  return "Owner and vehicle information";
}
