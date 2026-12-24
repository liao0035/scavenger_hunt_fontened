import dayjs from "dayjs";

/** Helpers that turn a listing + the current viewer into UI text and roles */

// Heading used by the "mine" page for every group of listings
const GROUP_LABELS = {
  AVAILABLE: "Available",
  INTERESTED: "Interested",
  SCHEDULED: "Scheduled",
  RESCHEDULED: "Rescheduled",
  AGREED: "Scheduled Accept",
  FLUSHED: "Pickup Completed",
  DECLINED: "Decline",
};

// Order of the groups on the "mine" page: the pickup deals first, finished ones last
const GROUP_ORDER = [
  "SCHEDULED",
  "RESCHEDULED",
  "AGREED",
  "INTERESTED",
  "AVAILABLE",
  "DECLINED",
  "FLUSHED",
];

/** Sorts [groupKey, listings] pairs by GROUP_ORDER; an unknown key goes before the last group */
function sortGroups(entries) {
  const rank = (key) => {
    const index = GROUP_ORDER.indexOf(key);
    return index === -1 ? GROUP_ORDER.length - 1.5 : index;
  };
  return [...entries].sort(([a], [b]) => rank(a) - rank(b));
}

/** Group key of a listing on the "mine" page: a declined listing gets its own group */
function getGroupKey(listing) {
  return listing.declined ? "DECLINED" : listing.status;
}

function getGroupLabel(groupKey) {
  return GROUP_LABELS[groupKey] ?? groupKey;
}

/** Works for a populated buyer ({ _id }) and a plain id */
function getBuyerId(listing) {
  return listing.buyer?._id ?? listing.buyer ?? null;
}

/** Role of the viewer: "owner", "buyer" or "visitor" (guest, other user, declined user) */
function getRole(listing, userId) {
  if (!userId) return "visitor";
  if (listing.owner?._id === userId) return "owner";
  if (!listing.declined && getBuyerId(listing) === userId) return "buyer";
  return "visitor";
}

/** Status text shown on a card, from the point of view of the viewer */
function getStatusLabel(listing, userId) {
  const role = getRole(listing, userId);

  if (listing.declined) return "Decline";
  // someone else's deal in progress: only tell them it is gone for now
  if (role === "visitor" && listing.status !== "AVAILABLE") {
    return "Not Available";
  }
  if (listing.status === "RESCHEDULED" && role === "buyer") {
    return "Reschedule Request Sent";
  }
  return getGroupLabel(listing.status);
}

/** "2026-12-30" style date for the pickup schedule */
function formatPickupDate(date) {
  return dayjs(date).format("YYYY-MM-DD");
}

export {
  formatPickupDate,
  getBuyerId,
  getGroupKey,
  getGroupLabel,
  getRole,
  getStatusLabel,
  sortGroups,
};
