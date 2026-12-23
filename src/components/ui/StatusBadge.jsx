const STATUS_STYLES = {
  "In Progress": "bg-[#E6E6F7] text-[#7C3AED]",
  "Due Today": "bg-[#FFF2E8] text-[#F9A825]",
  "Due Soon": "bg-[#FFF2E8] text-[#8A6906]",
  Scheduled: "bg-[#E6F7F7] text-[#007BFF]",
  Overdue: "bg-[#FDEEEF] text-[#DC3545]",
  Completed: "bg-[#E6F7F7] text-[#28A745]",
  "Under Review": "bg-[#FFF2E8] text-[#C2410C]",
  Processing: "bg-[#FFF2E8] text-[#C2410C]",
  Approved: "bg-[#E6F7F7] text-[#28A745]",
  "Action Needed": "bg-[#FDEEEF] text-[#DC3545]",
  Paid: "bg-[#E6F7F7] text-[#28A745]",
  Failed: "bg-[#FDEEEF] text-[#DC3545]",
  Active: "bg-[#E6F7F7] text-[#28A745]",
  "Application Submitted": "bg-[#E8F1FF] text-(--blue)",
  Submitted: "bg-[#E8F1FF] text-(--blue)",
};

export default function StatusBadge({ status, className = "px-4 py-1.5 text-xs xl:text-sm font-medium" }) {
  return (
    <span
      className={`rounded-full whitespace-nowrap ${STATUS_STYLES[status] || "bg-gray-100 text-gray-600"} ${className}`}
    >
      {status}
    </span>
  );
}
