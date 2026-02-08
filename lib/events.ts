export type EventItem = {
  title: string;
  image: string;
  location: string;
  date: string;
  time: string;
};

export const events: EventItem[] = [
  {
    title: "Northbound Product Summit",
    image: "https://picsum.photos/seed/northbound-2026/600/400",
    location: "Pier 36, New York",
    date: "2026-03-14",
    time: "09:00 AM",
  },
  {
    title: "Signal & Noise Live",
    image: "https://picsum.photos/seed/signal-noise/600/400",
    location: "Roundhouse, London",
    date: "2026-04-02",
    time: "07:30 PM",
  },
  {
    title: "Civic Design Workshop",
    image: "https://picsum.photos/seed/civic-design/600/400",
    location: "Fort Mason, San Francisco",
    date: "2026-03-28",
    time: "10:00 AM",
  },
  {
    title: "Edge Computing Forum",
    image: "https://picsum.photos/seed/edge-forum/600/400",
    location: "Shibuya Stream Hall, Tokyo",
    date: "2026-05-12",
    time: "01:00 PM",
  },
  {
    title: "Future Freight Expo",
    image: "https://picsum.photos/seed/freight-expo/600/400",
    location: "Messe Berlin, Berlin",
    date: "2026-06-06",
    time: "09:30 AM",
  },
  {
    title: "Harbor Film Nights",
    image: "https://picsum.photos/seed/harbor-film/600/400",
    location: "Barangaroo Reserve, Sydney",
    date: "2026-02-22",
    time: "06:45 PM",
  },
];
