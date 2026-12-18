import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { membershipContent } from "@/lib/cms/membership-content";

export default function MembershipPage() {
  return (
    <div className="lg:[zoom:0.95]">
      <div className="relative h-64 w-full overflow-hidden sm:h-[22rem] lg:h-[30rem]">
        <Image
          src={membershipContent.banner}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center 5%" }}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-4 left-8 sm:bottom-6 sm:left-10 lg:bottom-8 lg:left-12">
          <h1 className="text-4xl font-bold tracking-tight text-white drop-shadow sm:text-5xl lg:text-6xl">
            Members Only
          </h1>
        </div>
      </div>

      <section className="w-full border-y border-slate-300 bg-white px-8 py-8 sm:px-10 sm:py-10 lg:px-12">
        <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))] lg:gap-y-0">
          <div className="min-w-0 lg:pr-8">
            <h2 className="text-3xl font-bold tracking-tight text-orange-500 xl:text-4xl">
              Membership Access
            </h2>
            <ul className="mt-5 space-y-3 leading-6 text-slate-700 xl:text-lg">
              {membershipContent.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <FiCheck aria-hidden="true" className="mt-1 size-5 shrink-0 text-orange-500" />
                  {benefit}
                </li>
              ))}
            </ul>
            <Link
              href="/signup"
              className="mt-6 inline-flex min-h-12 items-center justify-center gap-3 rounded-none border-2 border-orange-500 px-6 py-2 text-lg font-semibold text-orange-500 transition-colors hover:bg-orange-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
            >
              Become a Member <FiArrowRight aria-hidden="true" />
            </Link>
          </div>

          <article className="border-t border-slate-300 pt-6 lg:border-t-0 lg:pt-0">
            <h3 className="text-center text-2xl font-bold text-slate-900">Reports</h3>
            <div className="mt-3 space-y-3 text-lg leading-6 text-slate-700">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
                posuere erat a ante venenatis dapibus posuere velit aliquet.
                Maecenas faucibus mollis interdum.
              </p>
              <p>
                Aenean lacinia bibendum nulla sed consectetur. Cras mattis
                consectetur purus sit amet fermentum. Donec sed odio dui.
              </p>
            </div>
          </article>
          <article className="border-t border-slate-300 pt-6 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <h3 className="text-center text-2xl font-bold text-slate-900">Members Strong</h3>
            <div className="mt-3 space-y-3 text-lg leading-6 text-slate-700">
              <p>
                Curabitur blandit tempus porttitor. Donec ullamcorper nulla non
                metus auctor fringilla. Vestibulum id ligula porta felis
                euismod semper.
              </p>
              <p>
                Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor
                auctor. Sed posuere consectetur est at lobortis.
              </p>
            </div>
          </article>
          <article className="border-t border-slate-300 pt-6 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <h3 className="text-center text-2xl font-bold text-slate-900">Member Events</h3>
            <div className="mt-3 space-y-3 text-lg leading-6 text-slate-700">
              <p>
                Aenean eu leo quam. Pellentesque ornare sem lacinia quam
                venenatis vestibulum. Nullam quis risus eget urna mollis ornare
                vel eu leo.
              </p>
              <p>
                Etiam porta sem malesuada magna mollis euismod. Praesent
                commodo cursus magna, vel scelerisque nisl consectetur et.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="w-full bg-white px-8 py-8 sm:px-10 sm:py-10 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-3xl font-bold text-slate-900">
            Choose the Level that&apos;s Right for <span className="underline">You</span>
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {membershipContent.levels.map((level) => (
              <article
                key={level.name}
                className="h-full min-h-52 rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:scale-[1.03] hover:border-orange-300 hover:shadow-md"
              >
                <h3 className="text-center text-2xl font-bold text-slate-900">
                  {level.name}
                </h3>
                <p className="mt-3 text-center text-3xl font-bold text-orange-600">
                  {level.annualPrice}
                </p>
                <p className="mt-1 text-center text-sm font-semibold uppercase tracking-wider text-slate-600">
                  Per Year
                </p>
                <ul className="mt-6 space-y-2 text-left text-base leading-6 text-slate-700">
                  {membershipContent.benefits.map((benefit) => (
                    <li key={benefit} className="flex gap-2">
                      <span aria-hidden="true">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
