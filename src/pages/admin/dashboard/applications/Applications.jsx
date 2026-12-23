import { useMemo, useState } from "react";
import DashHeader from "../components/DashHeader";
import Table from "../../../../components/ui/Table";
import StatusBadge from "../../../../components/ui/StatusBadge";
import SearchBar from "../components/SearchBar";
import FilterDropdown from "../../../../components/ui/FilterDropdown";
import TableActionMenu from "../../../../components/ui/TableActionMenu";
import EmptyState from "../../../../components/ui/EmptyState";
import {
  LICENSE_SERVICES,
  mapRegistrationToApplication,
} from "../../../../utils/licensing";
import { useAdminGetVehicleRegistrationsQuery } from "../../../../redux/api/vehicleRegistrationApiSlice";
import useGet from "../../../../hooks/useGet";
import countImg1 from "../../../../assets/dashboardImgs/dashHome/dashCount1.svg";
import countImg2 from "../../../../assets/dashboardImgs/dashHome/dashCount2.svg";
import countImg3 from "../../../../assets/dashboardImgs/dashHome/dashCount3.svg";
import countImg4 from "../../../../assets/dashboardImgs/dashHome/dashCount4.svg";
import ApplicationDetails from "./ApplicationDetails";

const FILTER_CATEGORIES = [
  {
    label: "Status",
    type: "list",
    options: ["Under Review", "Processing", "Approved", "Action Needed", "Pending Payment"],
  },
  {
    label: "Service",
    type: "list",
    options: LICENSE_SERVICES.map((service) => service.apiType),
  },
  {
    label: "Payment",
    type: "list",
    options: ["Paid", "Pending", "Failed"],
  },
];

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

export default function Applications() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterValues, setFilterValues] = useState({});
  const [selected, setSelected] = useState(null);
  const [localStatus, setLocalStatus] = useState({});
  const [page, setPage] = useState(1);

  const queryParams = useMemo(() => {
    const params = { limit: 10, page };
    if (filterValues.Service) params.type = filterValues.Service;
    if (searchTerm.trim()) params.search = searchTerm.trim();
    return params;
  }, [filterValues.Service, searchTerm, page]);

  const { data, loading } = useGet(useAdminGetVehicleRegistrationsQuery, queryParams);

  const applications = useMemo(() => {
    return normalizeList(data).map((item) => {
      const mapped = mapRegistrationToApplication(item);
      if (localStatus[mapped.id]) {
        return { ...mapped, status: localStatus[mapped.id] };
      }
      return mapped;
    });
  }, [data, localStatus]);

  const parsedTotalCount = Number(data?.totalCount);
  const totalCount = Number.isFinite(parsedTotalCount) && parsedTotalCount >= 0
    ? parsedTotalCount
    : applications.length;
  const parsedPage = Number(data?.page);
  const currentPage = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : page;

  const updateStatus = (id, status) => {
    // No status-update endpoint in API yet — keep local UI state only
    setLocalStatus((prev) => ({ ...prev, [id]: status }));
    setSelected((prev) => (prev && prev.id === id ? { ...prev, status } : prev));
  };

  const filtered = useMemo(() => {
    return applications.filter((row) => {
      const query = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !query ||
        [row.id, row.applicant, row.email, row.service, row.vehicle, row.status]
          .join(" ")
          .toLowerCase()
          .includes(query);

      const matchesStatus = !filterValues.Status || row.status === filterValues.Status;
      const matchesService = !filterValues.Service || row.service === filterValues.Service;
      const matchesPayment = !filterValues.Payment || row.payment === filterValues.Payment;

      return matchesSearch && matchesStatus && matchesService && matchesPayment;
    });
  }, [applications, searchTerm, filterValues]);

  const stats = [
    { id: 1, name: "All Applications", num: totalCount, img: countImg1 },
    {
      id: 2,
      name: "Under Review",
      num: applications.filter((item) => item.status === "Under Review").length,
      img: countImg2,
    },
    {
      id: 3,
      name: "Approved",
      num: applications.filter((item) => item.status === "Approved").length,
      img: countImg4,
    },
    {
      id: 4,
      name: "Payment Issues",
      num: applications.filter(
        (item) => item.payment === "Failed" || item.payment === "Pending",
      ).length,
      img: countImg3,
    },
  ];

  const columns = [
    {
      key: "application",
      label: "Application",
      render: (row) => (
        <div>
          <p className="text-xs xl:text-sm font-medium text-gray-800">{row.id}</p>
          <p className="text-xs text-gray-400">{row.vehicle}</p>
        </div>
      ),
    },
    {
      key: "applicant",
      label: "Applicant",
      render: (row) => (
        <div>
          <p className="text-xs xl:text-sm font-medium text-gray-800">{row.applicant}</p>
          <p className="text-xs text-gray-400">{row.phone || "—"}</p>
        </div>
      ),
    },
    { key: "service", label: "Service" },
    {
      key: "payment",
      label: "Payment",
      render: (row) => <StatusBadge status={row.payment} />,
    },
    {
      key: "status",
      label: "Status",
      render: (row) => <StatusBadge status={row.status} />,
    },
    // {
    //   key: "actions",
    //   label: "Action",
    //   className: "text-right",
    //   render: (row) => (
    //     <TableActionMenu
    //       row={row}
    //       actions={[
    //         { label: "View application", onClick: () => setSelected(row) },
    //         {
    //           label: "Mark as processing",
    //           onClick: () => updateStatus(row.id, "Processing"),
    //         },
    //         {
    //           label: "Approve",
    //           onClick: () => updateStatus(row.id, "Approved"),
    //         },
    //       ]}
    //     />
    //   ),
    // },
  ];

  if (selected) {
    return (
      <ApplicationDetails
        application={selected}
        onClose={() => setSelected(null)}
        onStatusChange={(status) => updateStatus(selected.id, status)}
      />
    );
  }

  return (
    <div>
      <DashHeader
        title="Applications"
        subtitle="Review and process vehicle licensing applications."
      />

      <div className="py-3 xl:py-6 rounded-2xl flex flex-col gap-3 xl:gap-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 xl:gap-6">
          {stats.map((item) => (
            <StatCard key={item.id} item={item} />
          ))}
        </div>

        <div className="bg-white p-3 lg:p-4 rounded-2xl flex flex-col gap-3 lg:gap-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <SearchBar
              placeholder="Search applications"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPage(1);
              }}
              className="w-full lg:w-75"
            />
            <FilterDropdown
              categories={FILTER_CATEGORIES}
              values={filterValues}
              onChange={(category, value) => {
                setFilterValues((prev) => ({ ...prev, [category]: value }));
                setPage(1);
              }}
            />
          </div>

          {loading ? (
            <div className="py-10 text-center text-gray-500">Loading applications...</div>
          ) : filtered.length > 0 ? (
            <Table
              columns={columns}
              data={filtered}
              rowsPerPage={10}
              showSearch={false}
              showPagination={totalCount > 10}
              totalCount={totalCount}
              currentPage={currentPage}
              onPageChange={setPage}
            />
          ) : (
            <EmptyState
              title="No Applications Found"
              description="Licensing applications will appear here once customers submit them."
            />
          )}
        </div>
      </div>
    </div>
  );
}
