const demoVideos = [
  {
    title: "Luxury Wedding Magic",
    description:
      "Elegant close-up moments created for unforgettable celebrations.",
    video: "/assets/images/videos/vid-1.mp4",
  },
  {
    title: "Corporate Event Highlights",
    description:
      "Interactive magic crafted for executive gatherings and VIP guests.",
    video: "/assets/images/videos/vid-2.mp4",
  },
  {
    title: "Private Celebration Showcase",
    description:
      "Exclusive entertainment designed for intimate luxury events.",
    video: "/assets/images/videos/vid-3.mp4",
  },
];

const demoGrid = document.getElementById("demo-video-grid");

if (demoGrid) {
  demoGrid.innerHTML = demoVideos
    .map(
      (video) => `
      <article
        class="group relative
        rounded-[2rem]
        overflow-hidden
        border border-gray-200 dark:border-white/10
        bg-white/70 dark:bg-white/5
        backdrop-blur-xl
        shadow-xl
        hover:-translate-y-2
        transition duration-500">

        <!-- Gold glow -->
        <div
          class="absolute -top-10 -right-10
          w-32 h-32
          bg-yellow-400/10
          blur-3xl rounded-full">
        </div>

        <!-- Video -->
        <div class="relative p-4">
          <div
            class="overflow-hidden
            rounded-[1.5rem]
            border border-white/10
            shadow-lg">

            <video
              class="w-full aspect-video object-cover"
              autoplay
              muted
              loop
              playsinline
              controls
            >
              <source src="${video.video}" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

          </div>
        </div>

        <!-- Content -->
        <div class="px-6 pb-6">

          <p
            class="inline-block
            px-3 py-1 rounded-full
            bg-yellow-100 dark:bg-yellow-500/10
            text-yellow-600 dark:text-yellow-400
            text-xs uppercase
            tracking-widest">
            Signature Performance
          </p>

          <h3
            class="mt-4 text-2xl font-semibold
            text-gray-900 dark:text-white">
            ${video.title}
          </h3>

          <p
            class="mt-3
            text-gray-600 dark:text-gray-300
            leading-relaxed">
            ${video.description}
          </p>

        </div>
      </article>
      `
    )
    .join("");
}