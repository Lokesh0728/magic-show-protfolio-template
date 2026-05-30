// =========================
// PERFORMANCE GALLERY
// =========================

const performances = [
  {
    category: "Corporate Gala",
    title: "Executive Evening of Wonder",
    description:
      "Sophisticated close-up illusions for prestigious corporate gatherings.",
    image: "/assets/images/performance/corprate.jpg",
  },
  {
    category: "Luxury Weddings",
    title: "Magical Wedding Moments",
    description:
      "Creating intimate wonder during life’s most celebrated occasions.",
    image: "/assets/images/performance/wedding.jpg",
  },
  {
    category: "Private Events",
    title: "Exclusive Moments of Magic",
    description:
      "Luxury entertainment crafted for unforgettable gatherings.",
    image: "/assets/images/performance/private-event.jpg",
  },
  {
    category: "VIP Experiences",
    title: "Curated Luxury Performances",
    description:
      "Tailored performances for exclusive guests and premium events.",
    image: "/assets/images/performance/VIP.jpg",
  },
];

const performanceGrid = document.getElementById("performance-grid");

if (performanceGrid) {
  performanceGrid.innerHTML = performances
    .map(
      (item) => `
      <article
        class="group relative overflow-hidden
        rounded-[2rem]
        h-[450px]
        border border-gray-200 dark:border-white/10
        shadow-xl">

        <!-- Image -->
        <img
          src="${item.image}"
          alt="${item.title}"
          class="absolute inset-0
          w-full h-full
          object-cover
          transition duration-700
          group-hover:scale-110"
        />

        <!-- Overlay -->
        <div
          class="absolute inset-0
          bg-gradient-to-t
          from-black via-black/40 to-transparent">
        </div>

        <!-- Content -->
        <div
          class="absolute bottom-0
          p-6">

          <div
            class="rounded-3xl
            bg-white/10
            backdrop-blur-xl
            border border-white/10
            p-6">

            <p
              class="text-yellow-400
              text-sm uppercase
              tracking-widest">
              ${item.category}
            </p>

            <h3
              class="mt-3 text-2xl
              font-semibold text-white">
              ${item.title}
            </h3>

            <p
              class="mt-3
              text-gray-300
              leading-relaxed text-sm">
              ${item.description}
            </p>

          </div>

        </div>

      </article>
    `
    )
    .join("");
}