import { Check } from "lucide-react";
import { LICENSE_SERVICES, VEHICLE_CATEGORIES } from "../../../../utils/licensing";
import { FooterActions } from "./shared";
import { SERVICE_ICONS } from "./constants";

export default function ServiceStep({
  form,
  service,
  category,
  onSelectService,
  onUpdate,
  onContinue,
}) {
  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <p className="font-semibold text-gray-900 mb-4">1. Select service</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 mb-8">
          {LICENSE_SERVICES.map((item) => {
            const selected = form.serviceId === item.id;
            const Icon = SERVICE_ICONS[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectService(item.id)}
                className={`text-left rounded-2xl border-2 p-4 cursor-pointer transition flex flex-col gap-3 ${
                  selected
                    ? "border-(--blue) bg-[#F8F8FF]"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                    selected ? "bg-(--blue)" : "bg-gray-100"
                  }`}
                >
                  <Icon size={20} className={selected ? "text-white" : "text-gray-500"} />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-sm text-gray-900">{item.applyName}</p>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">{item.applyShort}</p>
                </div>
                <span
                  className={`block text-center text-xs py-2.5 rounded-md font-medium ${
                    selected
                      ? "bg-(--blue) text-white"
                      : "border border-(--blue) text-(--blue)"
                  }`}
                >
                  {selected ? "Selected" : "Choose service"}
                </span>
              </button>
            );
          })}
        </div>

        <p className="font-semibold text-gray-900 mb-4">2. Vehicle category</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {VEHICLE_CATEGORIES.map((item) => {
            const selected = form.categoryId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onUpdate("categoryId", item.id);
                  onUpdate("vehicleCategory", item.apiValue);
                }}
                className={`text-left rounded-2xl border-2 p-5 cursor-pointer relative ${
                  selected ? "border-(--blue) bg-[#F8F8FF]" : "border-gray-200 bg-white"
                }`}
              >
                {selected && (
                  <span className="absolute top-4 right-4 w-6 h-6 rounded-full bg-(--blue) flex items-center justify-center">
                    <Check size={14} className="text-white" strokeWidth={3} />
                  </span>
                )}
                <p className="font-bold text-gray-900">{item.name}</p>
                <p className="text-sm text-gray-500 mt-1">{item.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      <FooterActions
        showBack={false}
        selectedSummary={`${service.applyName} - ${category.name}`}
        onContinue={onContinue}
      />
    </>
  );
}
