import Image from "next/image";
import { donateContent } from "@/lib/cms/donate-content";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: `Donate | ${siteConfig.name}`,
};

export default function DonatePage() {
  return (
    <div className="lg:[zoom:0.95]">
      <div className="relative h-64 w-full overflow-hidden sm:h-[22rem] lg:h-[30rem]">
        <Image
          src={donateContent.banner}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_82%]"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-4 left-8 right-8 sm:bottom-6 sm:left-10 lg:bottom-8 lg:left-12">
          <h1 className="text-4xl font-bold tracking-tight text-white drop-shadow sm:text-5xl lg:text-6xl">
            Invest in <br />
            Stronger Communities
          </h1>
        </div>
      </div>

      <section className="border-y border-slate-300 bg-white">
        <div className="mx-auto grid max-w-[110rem] items-center gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1.75fr_4fr] lg:px-8 2xl:px-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-orange-500 xl:text-4xl">
              Why Your Donation Matters
            </h2>
            <p className="mt-4 text-lg text-slate-700">{donateContent.impactDescription}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:gap-6">
            {donateContent.impactPhotos.map((photo) => (
              <div key={photo.src} className="relative aspect-square w-full bg-slate-100">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1672px) 255px, (min-width: 1024px) 17vw, (min-width: 768px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[110rem] gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1.1fr_4fr] lg:px-8 2xl:px-12">
        <div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-orange-500 xl:text-4xl">
            Choose Your Donation Option
          </h2>
          <p className="mt-4 text-lg text-slate-700">{donateContent.optionsDescription}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">
          {donateContent.options.map((option) => (
            <article key={option.title}>
              <div className="overflow-hidden border border-slate-200 bg-white shadow-sm">
                <div className="relative aspect-[7/5] bg-slate-100">
                  <Image
                    src={option.imageSrc}
                    alt={option.imageAlt}
                    fill
                    sizes="(min-width: 1672px) 290px, (min-width: 1024px) 19vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-[center_25%]"
                  />
                </div>
                <h3 className="py-3 text-center text-xl font-bold text-orange-500">{option.title}</h3>
              </div>
              <button
                type="button"
                disabled
                className="mt-3 flex min-h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-none border-2 border-orange-500 bg-transparent px-2 py-2 font-semibold text-orange-500 transition-colors hover:bg-orange-500 hover:text-white xl:text-lg"
              >
                <option.Icon aria-hidden="true" className="size-5 shrink-0" />
                {option.buttonLabel}
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
