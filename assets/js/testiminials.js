// =========================
// TESTIMONIALS
// =========================

const testimonials = [
  {
    name: "Sophia Bennett",
    role: "Luxury Wedding Planner",
    quote:
      "Absolutely breathtaking. Guests were mesmerized, and the atmosphere became unforgettable.",
  },
  {
    name: "James Carter",
    role: "Corporate Event Director",
    quote:
      "Professional, elegant, and truly extraordinary. A perfect addition to our executive gala.",
  },
  {
    name: "Emily Watson",
    role: "Private Celebration Host",
    quote:
      "Every guest was amazed. The reactions and memories created were priceless.",
  },
];

const testimonialsGrid = document.getElementById("testimonials-grid");

if (testimonialsGrid) {
  testimonialsGrid.innerHTML = testimonials
    .map(
      (item) => `
      <article
        class="relative
        rounded-[2rem]
        p-8
        border border-gray-200 dark:border-white/10
        bg-white/70 dark:bg-white/5
        backdrop-blur-xl
        shadow-xl
        hover:-translate-y-2
        transition duration-500">

        <!-- Gold glow -->
        <div
          class="absolute -top-8 -right-8
          w-24 h-24
          bg-yellow-400/10
          blur-3xl rounded-full">
        </div>

        <!-- Quote icon -->
        <div class="text-4xl text-yellow-500">
          “
        </div>

        <!-- Quote -->
        <p
          class="mt-4
          text-lg
          text-gray-700 dark:text-gray-300
          leading-relaxed italic">

          ${item.quote}

        </p>

        <!-- Stars -->
        <div
          class="mt-6
          text-yellow-500
          text-lg">
          ★★★★★
        </div>

        <!-- Client -->
        <div
          class="mt-6 pt-6
          border-t border-gray-200
          dark:border-white/10">

          <h3
            class="text-xl font-semibold
            text-gray-900 dark:text-white">
            ${item.name}
          </h3>

          <p
            class="mt-1
            text-sm
            text-gray-500">
            ${item.role}
          </p>

        </div>

      </article>
      `
    )
    .join("");
}

// feature clients

// =========================
// FEATURED EVENTS
// =========================

const featuredEvents = [
  {
    venue: "Grand Regency Ballroom",
    type: "Luxury Wedding Reception",
  },
  {
    venue: "The Royal Meridian",
    type: "Private VIP Celebration",
  },
  {
    venue: "Prestige Corporate Summit",
    type: "Executive Gala Evening",
  },
  {
    venue: "Golden Orchid Estate",
    type: "Exclusive Private Gathering",
  },
];

const eventsGrid = document.getElementById("featured-events-grid");

if (eventsGrid) {
  eventsGrid.innerHTML = featuredEvents
    .map(
      (event) => `
      <article
        class="group relative
        overflow-hidden
        rounded-[2rem]
        p-10 md:p-12
        border border-gray-200 dark:border-white/10
        bg-white/70 dark:bg-white/[0.03]
        backdrop-blur-xl
        shadow-xl
        hover:-translate-y-1
        transition duration-500">

        <!-- Gold glow -->
        <div
          class="absolute -right-10 -top-10
          w-40 h-40
          bg-yellow-400/10
          blur-3xl rounded-full">
        </div>

        <!-- Gold line -->
        <div
          class="w-16 h-[2px]
          bg-yellow-500">
        </div>

        <!-- Venue -->
        <h3
          class="mt-8
          text-2xl md:text-3xl
          font-semibold
          text-gray-900 dark:text-white
          leading-tight">

          ${event.venue}

        </h3>

        <!-- Type -->
        <p
          class="mt-4
          md:text-lg text-md
          text-gray-600 dark:text-gray-300">

          ${event.type}

        </p>

        <!-- Footer -->
        <div
          class="mt-10 pt-6
          border-t border-gray-200
          dark:border-white/10
          flex justify-between items-center">

          <span
            class="text-sm
            uppercase tracking-[0.2em]
            text-gray-400">
            Featured Engagement
          </span>

          <span class="text-yellow-500 text-xl">
            ✦
          </span>

        </div>

      </article>
      `
    )
    .join("");
}