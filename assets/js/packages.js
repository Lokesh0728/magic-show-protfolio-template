// =========================
// PACKAGES
// =========================

const packages = [
  {
    name: "Essential Elegance",
    price: "$499",
    duration: "60 Minutes",
    featured: false,
    features: [
      "Luxury close-up magic",
      "Interactive audience engagement",
      "Perfect for intimate gatherings",
      "Personal consultation",
    ],
  },

  {
    name: "Signature Experience",
    price: "$899",
    duration: "90 Minutes",
    featured: true,
    features: [
      "Premium tailored performance",
      "Close-up + stage experience",
      "Luxury audience interaction",
      "Priority booking support",
      "Custom event planning",
    ],
  },

  {
    name: "Elite Prestige",
    price: "$1499",
    duration: "Full Experience",
    featured: false,
    features: [
      "Fully bespoke performance",
      "VIP luxury experience",
      "Exclusive premium effects",
      "Private consultation",
      "Priority premium dates",
    ],
  },
];

const packagesGrid = document.getElementById("packages-grid");

if (packagesGrid) {
  packagesGrid.innerHTML = packages
    .map(
      (pkg) => `
      <article
        class="
        relative
        rounded-[2rem]
        p-8 md:p-10 
        border
        ${
          pkg.featured
            ? "border-yellow-500 bg-yellow-50/50 dark:bg-yellow-500/5 scale-105"
            : "border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5"
        }
        backdrop-blur-xl
        shadow-xl">

        ${
          pkg.featured
            ? `
          <span
            class="absolute top-5 right-5
            px-3 py-1
            rounded-full
            bg-yellow-500
            text-black
            text-xs font-semibold uppercase">
            Most Popular
          </span>
        `
            : ""
        }

        <p
          class="text-yellow-500
          font-semibold
          uppercase
          tracking-widest">
          ${pkg.name}
        </p>

        <h3
          class="mt-4
          text-3xl md:text-5xl font-bold
          text-gray-900 dark:text-white">
          ${pkg.price}
        </h3>

        <p
          class="mt-2
          text-gray-500 dark:text-gray-400">
          ${pkg.duration}
        </p>

        <ul class="mt-8 space-y-4">
          ${pkg.features
            .map(
              (item) => `
            <li class="flex gap-3 text-gray-700 dark:text-gray-300">
              <span class="text-yellow-500">✦</span>
              ${item}
            </li>
          `
            )
            .join("")}
        </ul>

        <a
          href="/pages/book-now.html"
          class="
          mt-10 inline-block w-full text-center
          py-4 rounded-full
          ${
            pkg.featured
              ? "bg-yellow-500 text-black"
              : "border border-gray-300 dark:border-white/20 text-gray-900 dark:text-white"
          }
          font-semibold
          hover:opacity-90
          transition">

          Choose Package
        </a>

      </article>
      `
    )
    .join("");
}