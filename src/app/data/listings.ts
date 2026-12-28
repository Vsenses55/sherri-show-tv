export type ListingData = {
  id: string;
  location: string;
  station: string;
  time: string;
  state: string;
};

// Placeholder stations and times. Check every row before launch.

/** The shorter list in Local Listings on the homepage */
export const homepageListings: ListingData[] = [
  { id: "1", location: "Birmingham", station: "WVTM", time: "2pm, M-F", state: "ALABAMA" },
  { id: "2", location: "Mobile", station: "WKRG", time: "2pm, M-F", state: "ALABAMA" },
  { id: "3", location: "Montgomery", station: "WSFA", time: "2pm, M-F", state: "ALABAMA" },
  { id: "4", location: "Huntsville", station: "WAFF", time: "2pm, M-F", state: "ALABAMA" },
  { id: "5", location: "Phoenix", station: "KTVK", time: "3pm, M-F", state: "ARIZONA" },
  { id: "6", location: "Tucson", station: "KGUN", time: "3pm, M-F", state: "ARIZONA" },
  { id: "7", location: "Los Angeles", station: "KTLA", time: "1pm, M-F", state: "CALIFORNIA" },
  { id: "8", location: "San Diego", station: "KGTV", time: "1pm, M-F", state: "CALIFORNIA" },
  { id: "9", location: "San Francisco", station: "KGO", time: "1pm, M-F", state: "CALIFORNIA" },
  { id: "10", location: "Denver", station: "KMGH", time: "2pm, M-F", state: "COLORADO" },
  { id: "11", location: "Miami", station: "WPLG", time: "3pm, M-F", state: "FLORIDA" },
  { id: "12", location: "Tampa", station: "WFLA", time: "3pm, M-F", state: "FLORIDA" },
  { id: "13", location: "Atlanta", station: "WSB", time: "2pm, M-F", state: "GEORGIA" },
];

/** Everything on the Where to Watch page. States in the dropdown come from this list. */
export const allListings: ListingData[] = [
  ...homepageListings,
  { id: "14", location: "Chicago", station: "KTUU", time: "2pm, M-F", state: "ILLINOIS" },
  { id: "15", location: "Springfield", station: "KTUU", time: "2pm, M-F", state: "ILLINOIS" },
  { id: "16", location: "Buffalo", station: "KTUU", time: "3pm, M-F", state: "NEW YORK" },
  { id: "17", location: "New York City", station: "KTUU", time: "3pm, M-F", state: "NEW YORK" },
  { id: "18", location: "Philadelphia", station: "KTUU", time: "3pm, M-F", state: "PENNSYLVANIA" },
  { id: "19", location: "Pittsburgh", station: "KTUU", time: "3pm, M-F", state: "PENNSYLVANIA" },
  { id: "20", location: "Austin", station: "KTUU", time: "2pm, M-F", state: "TEXAS" },
  { id: "21", location: "Dallas", station: "KTUU", time: "2pm, M-F", state: "TEXAS" },
  { id: "22", location: "Houston", station: "KTUU", time: "2pm, M-F", state: "TEXAS" },
  { id: "23", location: "Seattle", station: "KTUU", time: "1pm, M-F", state: "WASHINGTON" },
  { id: "24", location: "Spokane", station: "KTUU", time: "1pm, M-F", state: "WASHINGTON" },
];
