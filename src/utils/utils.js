export const capitalizeFirstLetter = (str) => {
    return str?.toLowerCase()?.split(" ")?.map(word => word.charAt(0).toUpperCase() + word.slice(1))?.join(" ");
}

export const getInitials = (name) => {
    if (!name || typeof name !== "string") return "U";
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return parts[0]?.[0]?.toUpperCase() || "U";
}



