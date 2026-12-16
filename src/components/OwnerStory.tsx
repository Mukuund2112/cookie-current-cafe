export function OwnerStory() {
  return (
    <section className="bg-sun">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
        <img
          src="/assets/owner.jpg"
          alt="Portrait of the cafe owner behind the counter"
          loading="lazy"
          width={900}
          height={1100}
          className="aspect-[4/5] w-full rounded-[18px] object-cover shadow-[10px_10px_0_var(--color-magenta)]"
        />
        <div>
          <h2 className="font-display text-4xl font-bold text-brown md:text-5xl">
            Welcome to Garuda Cafe
          </h2>
          <p className="mt-6 max-w-prose leading-relaxed text-ink">
            Located in the heart of Vijayanagar, Mysuru, Garuda Cafe is built
            for great food, friendly competition, and laid-back hangouts. We
            serve a 100% pure-vegetarian menu packed with crowd-pleasing
            flavors—from sizzling Indo-Chinese dishes and hearty Continental
            bites to refreshing scoops of ice cream.
          </p>
          <p className="mt-4 max-w-prose leading-relaxed text-ink">
            Whether you’re stopping by for a meal with family, challenging
            friends to a frame of snooker, or spending an evening over board
            games, Garuda Cafe gives you plenty of reasons to stay awhile.
          </p>
        </div>
      </div>
    </section>
  );
}
