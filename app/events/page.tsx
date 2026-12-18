import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCalendar, FiClock, FiMapPin } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { eventsBanner, getEventSchedule, type CommunityEvent } from "@/lib/cms/events-content";

const timeZone = "America/Detroit";
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone });
const timeFormat = new Intl.DateTimeFormat("en-US", { timeStyle: "short", timeZone });

function EventDetails({ event, featured = false }: { event: CommunityEvent; featured?: boolean }) {
  const start = event.startsAt ? new Date(event.startsAt) : null;
  const details = [
    { Icon: FiCalendar, value: start ? dateFormat.format(start) : "Date TBD" },
    { Icon: FiClock, value: start ? timeFormat.format(start) + " ET" : "Time TBD" },
    { Icon: FiMapPin, value: event.location ?? "Location TBD" },
  ];

  return (
    <ul className={`flex text-slate-700 ${featured
      ? "flex-wrap gap-y-2 font-medium sm:divide-x sm:divide-slate-300"
      : "flex-col gap-1.5 text-sm"}`}>
      {details.map(({ Icon, value }) => (
        <li
          key={value}
          className={`flex items-center gap-2 ${featured ? "pr-4 sm:pl-4 sm:first:pl-0" : ""}`}
        >
          <Icon aria-hidden="true" className="shrink-0 text-orange-700" />
          {value}
        </li>
      ))}
    </ul>
  );
}

function Registration({ event }: { event: CommunityEvent }) {
  return event.registrationHref ? (
    <Button href={event.registrationHref} className="w-full gap-3">
      Register Now <span className="sr-only">for {event.title}</span>
      <FiArrowRight aria-hidden="true" />
    </Button>
  ) : (
    <p className="rounded-md border border-orange-200 bg-orange-50 px-3 py-2 text-center text-sm font-semibold text-orange-800">
      Registration Coming Soon
    </p>
  );
}

function FeaturedEvent({ event }: { event: CommunityEvent }) {
  return (
    <section className="grid items-center gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
      <div>
        <h2 className="text-lg font-semibold text-orange-700">Featured Event</h2>
        <h3 className="mb-5 mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          {event.title}
        </h3>
        <EventDetails event={event} featured />
        <p className="mt-5 text-lg leading-7 text-slate-700">{event.description}</p>
        <div className="mt-6 sm:w-fit sm:min-w-64">
          <Registration event={event} />
        </div>
      </div>
      <div className="relative aspect-[2/1] overflow-hidden bg-slate-100 shadow-sm">
        <Image
          src={event.imageSrc}
          alt={event.imageAlt}
          fill
          sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw"
          className="object-cover object-[center_35%]"
        />
      </div>
    </section>
  );
}

function EventGrid({ items, past = false }: { items: CommunityEvent[]; past?: boolean }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((event) => (
        <article
          key={`${event.title}-${event.startsAt}`}
          className="flex flex-col overflow-hidden border border-slate-200 bg-white shadow-sm"
        >
          <div className="relative aspect-video bg-slate-100">
            <Image
              src={event.imageSrc}
              alt={event.imageAlt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col gap-4 p-5">
            <h3 className="text-xl font-bold sm:min-h-[2lh]">{event.title}</h3>
            <EventDetails event={event} />
            <p className="flex-1 text-slate-700">{event.description}</p>
            {!past && <Registration event={event} />}
          </div>
        </article>
      ))}
    </div>
  );
}

export default async function EventsPage({ searchParams }: PageProps<"/events">) {
  const showAll = (await searchParams).view === "all";
  const { featured, upcoming, past } = getEventSchedule();

  return (
    <>
      <div className="relative h-64 w-full overflow-hidden sm:h-[22rem] lg:h-[30rem] lg:[zoom:0.95]">
        <Image
          src={eventsBanner}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center 40%" }}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-4 left-8 sm:bottom-6 sm:left-10 lg:bottom-8 lg:left-12">
          <h1 className="text-4xl font-bold tracking-tight text-white drop-shadow sm:text-5xl lg:text-6xl">
            Events
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        {featured && <FeaturedEvent event={featured} />}

        <section id="upcoming-events" className="mt-12 scroll-mt-6">
          <div className="mb-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
            <h2 className="flex items-center gap-3 text-2xl font-bold tracking-tight sm:text-3xl">
              <FiCalendar aria-hidden="true" className="text-orange-700" />
              Upcoming Events
            </h2>
            <div className="hidden h-px grow bg-slate-300 sm:block" />
            <Link
              href={showAll ? "/events#upcoming-events" : "/events?view=all#upcoming-events"}
              className="inline-flex items-center gap-2 font-semibold text-orange-700 hover:underline"
            >
              {showAll ? "Show fewer events" : "View all events"}
              <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
          {upcoming.length ? (
            <EventGrid items={showAll ? upcoming : upcoming.slice(0, 4)} />
          ) : (
            <p>Check back for more upcoming events.</p>
          )}
        </section>

        {showAll && (
          <section id="past-events" className="mt-12 scroll-mt-6">
            <h2 className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl">Past Events</h2>
            {past.length ? <EventGrid items={past} past /> : <p>No past events to display.</p>}
          </section>
        )}
      </div>
    </>
  );
}
