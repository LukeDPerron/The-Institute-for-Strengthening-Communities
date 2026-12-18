import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import { programs, programsBanner } from "@/lib/cms/programs-content";

export default function ProgramsPage() {
  return (
    <>
      <div className="relative h-64 w-full overflow-hidden sm:h-[22rem] lg:h-[30rem] lg:[zoom:0.95]">
        <Image
          src={programsBanner}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_28%] lg:object-[center_32%]"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-4 left-8 sm:bottom-6 sm:left-10 lg:bottom-8 lg:left-12">
          <h1 className="text-4xl font-bold tracking-tight text-white drop-shadow sm:text-5xl lg:text-6xl">
            Programs
          </h1>
        </div>
      </div>

      <div className="mx-auto grid max-w-[120rem] gap-6 px-4 py-10 sm:px-6 sm:py-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-4 lg:px-8 lg:py-6 2xl:gap-x-8 2xl:gap-y-6 2xl:px-12">
        {programs.map((program) => (
          <article
            key={program.id}
            id={program.id}
            className="grid min-h-64 scroll-mt-6 grid-cols-[36%_1fr] overflow-hidden border border-slate-200 bg-white shadow-sm target:ring-2 target:ring-orange-500 lg:min-h-[clamp(11rem,25svh,15.5rem)]"
          >
            <div className="relative bg-slate-100">
              <Image
                src={program.imageSrc}
                alt={program.imageAlt}
                fill
                sizes="(min-width: 1920px) 212px, (min-width: 1024px) 12vw, (min-width: 768px) 18vw, 36vw"
                className="object-cover"
                style={{ objectPosition: program.imagePosition }}
              />
            </div>
            <div className="flex flex-col gap-3 p-4 sm:p-5 lg:gap-2 lg:p-4 lg:text-sm 2xl:gap-3 2xl:p-5 2xl:text-base">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 lg:text-lg lg:leading-tight 2xl:text-xl">
                {program.title}
              </h2>
              <p className="leading-6 text-slate-700 lg:leading-5 2xl:leading-6">{program.description}</p>
              <button
                type="button"
                disabled
                className="mt-auto inline-flex cursor-not-allowed items-center gap-2 self-start font-semibold text-orange-700"
              >
                Learn More <span className="sr-only">about {program.title}</span>
                <FiArrowRight aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
