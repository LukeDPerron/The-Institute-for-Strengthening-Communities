export type CommunityEvent = {
  title: string;
  startsAt?: string;
  location?: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  registrationHref?: string;
};

const photos = "/images/Finalized_Landing_Photos";

export const eventsBanner = `${photos}/14.Landing.2026.ISC.jpg`;

// Draft events without a date follow scheduled events in the order listed.
// When confirmed, add startsAt with its time zone offset, location and registrationHref.
const events: CommunityEvent[] = [
  {
    title: "Elevating Student Voices",
    description:
      "DESCRIPTION HERE",
    imageSrc: `${photos}/20.learning2026.jpg`,
    imageAlt: "Students leading a group activity at Elevating Student Voices",
  },
  {
    title: "Community Listening Circle",
    description:
      "DESCRIPTION",
    imageSrc: `${photos}/9.Landing2024.LCbreakout.jpg`,
    imageAlt: "Students sitting together in a listening circle",
  },
  {
    title: "Movie and Dialogue",
    description:
      "DESCRIPTION",
    imageSrc: `${photos}/24.deliberation_4.jpg`,
    imageAlt: "Two participants listening during a group discussion",
  },

];

function startTime(event: CommunityEvent) {
  return event.startsAt ? Date.parse(event.startsAt) : Infinity;
}

export function getEventSchedule(items = events, now = Date.now()) {
  const ordered = [...items].sort((a, b) => startTime(a) - startTime(b));
  const [featured, ...upcoming] = ordered.filter((event) => startTime(event) >= now);
  const past = ordered.filter((event) => startTime(event) < now).reverse();

  return { featured, upcoming, past };
}
