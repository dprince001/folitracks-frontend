import { useNavigate } from "react-router-dom";
import { FileText } from "lucide-react";
import DashHeader from "../components/DashHeader";
import CTA from "../../../../components/CTA";
import StatusBadge from "../../../../components/ui/StatusBadge";
import EmptyState from "../../../../components/ui/EmptyState";
import { getBrandLogo } from "../../../../utils/vehicleUtils";
import { mapRegistrationToApplication } from "../../../../utils/licensing";
import { useGetVehicleRegistrationsQuery } from "../../../../redux/api/vehicleRegistrationApiSlice";
import useGet from "../../../../hooks/useGet";
import countImg1 from "../../../../assets/dashboardImgs/dashHome/dashCount1.svg";
import countImg2 from "../../../../assets/dashboardImgs/dashHome/dashCount2.svg";
import countImg5 from "../../../../assets/dashboardImgs/dashHome/dashCount5.svg";

const TRACK_STEPS = ["Submitted", "Under Review", "Processing", "Approved", "Completed"];

function StatCard({ item }) {
  return (
    <div className="flex items-center gap-2 xl:gap-4 border py-2 px-3 xl:py-4 xl:px-8 rounded-2xl bg-white">
      <img src={item.img} alt="" className="w-7 h-7 xl:w-auto xl:h-auto" />
      <div className="flex flex-col">
        <p className="text-xs xl:text-sm text-gray-600">{item.name}</p>
        <p className="text-xl xl:text-3xl font-bold text-gray-900">{item.num}</p>
      </div>
    </div>
  );
}

function normalizeList(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.docs)) return data.docs;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.registrations)) return data.registrations;
  return [];
}

export default function Licensing() {
  const navigate = useNavigate();
  const { data, loading } = useGet(useGetVehicleRegistrationsQuery, {
    limit: 20,
    page: 1,
  });

  const applications = normalizeList(data).map(mapRegistrationToApplication);
  const latest = applications[0];
  const logo = getBrandLogo((latest?.vehicle || "Toyota").split(" ")[0]);
  const currentIndex = Math.max(
    0,
    TRACK_STEPS.findIndex(
      (step) => step.toLowerCase() === String(latest?.status || "").toLowerCase(),
    ),
  );

  const underReview = applications.filter((item) =>
    String(item.status).toLowerCase().includes("review"),
  ).length;

  const stats = [
    { id: 1, name: "Applications", num: applications.length, img: countImg1 },
    { id: 2, name: "Under Review", num: underReview, img: countImg2 },
    {
      id: 3,
      name: "Latest Vehicle",
      num: latest?.vehicle ? latest.vehicle.split(" ")[0] : "—",
      img: countImg5,
    },
    {
      id: 4,
      name: "Paid",
      num: applications.filter((item) => item.payment === "Paid").length,
      img: countImg5,
    },
  ];

  return (
    <div>
      <DashHeader
        title="Vehicle Licensing"
        subtitle="Manage your vehicle documents, track applications, and renew before they expire."
      />

      <div className="py-3 xl:py-6 rounded-2xl flex flex-col gap-3 xl:gap-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 xl:gap-6">
          {stats.map((item) => (
            <StatCard key={item.id} item={item} />
          ))}
        </div>

        {loading ? (
          <div className="bg-white border rounded-2xl p-8 text-center text-gray-500">
            Loading applications...
          </div>
        ) : !latest ? (
          <EmptyState
            title="No licensing applications yet"
            description="Start a vehicle licensing application to track progress here."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 xl:gap-8 items-stretch">
            <div className="flex flex-col">
              <h2 className="text-sm xl:text-lg font-bold text-gray-900 mb-2 xl:mb-4">My Vehicle</h2>
              <div className="bg-white border rounded-2xl p-4 xl:p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 xl:w-12 xl:h-12 rounded-full bg-black overflow-hidden flex items-center justify-center shrink-0">
                      <img src={logo} alt="" className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <p className="text-sm xl:text-base font-semibold text-gray-900">
                        {latest.vehicle}
                      </p>
                      <p className="text-xs text-gray-400">{latest.plateNumber}</p>
                    </div>
                  </div>
                  <StatusBadge status={latest.payment} />
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-400 mb-1">Category</p>
                    <p className="font-semibold text-gray-900">{latest.category || "—"}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 mb-1">Service</p>
                    <p className="font-semibold text-gray-900">{latest.service}</p>
                  </div>
                </div>

                <div className="mt-auto pt-6">
                  <CTA
                    name="Renew License"
                    color="blue"
                    onClick={() => navigate("/licensing/apply?service=renewal")}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col">
              <h2 className="text-sm xl:text-lg font-bold text-gray-900 mb-2 xl:mb-4">
                Application Status
              </h2>
              <div className="bg-white border rounded-2xl p-4 xl:p-6 flex-1 flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm xl:text-base font-semibold text-gray-900">{latest.id}</p>
                    <p className="text-xs text-gray-400 mt-1">{latest.service}</p>
                  </div>
                  <StatusBadge status={latest.status} />
                </div>

                <p className="text-sm text-gray-500 mb-6">
                  {latest.note || "Your application has been received."}
                </p>

                <div className="flex items-center justify-between gap-2 overflow-x-auto mb-6">
                  {TRACK_STEPS.map((step, index) => (
                    <div key={step} className="flex flex-col items-center min-w-14">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center ${
                          index < currentIndex
                            ? "bg-[#1FA750]"
                            : index === currentIndex
                              ? "bg-(--blue)"
                              : "bg-gray-200"
                        }`}
                      >
                        {index <= currentIndex && (
                          <span className="w-2 h-2 rounded-full bg-white" />
                        )}
                      </div>
                      <p className="text-[10px] text-gray-500 mt-2 text-center">{step}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-auto">
                  <CTA
                    name="Start New Application"
                    color="blue"
                    variant="outline"
                    onClick={() => navigate("/licensing/apply")}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white border rounded-2xl p-4 xl:p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-[#EEF2FF] flex items-center justify-center shrink-0">
                <FileText size={18} className="text-(--blue)" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Need a different licensing service?</p>
                <p className="text-sm text-gray-500 mt-1">
                  Register a new vehicle, replace documents, transfer ownership, or request a custom
                  plate.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <CTA
                name="Start Application"
                color="blue"
                onClick={() => navigate("/licensing/apply")}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
