// ==========================================
// LUXURY FAQ DATA & LOGIC
// ==========================================

const faqs = [
  {
    question: "How far in advance should I reserve my event?",
    answer:
      "Premium dates often fill several weeks or months in advance, particularly during wedding seasons and holiday periods.",
  },
  {
    question: "Do you travel for private or destination events?",
    answer:
      "Yes. Performances can be arranged locally or internationally depending on event requirements and availability.",
  },
  {
    question: "Can the performance be tailored to our event?",
    answer:
      "Absolutely. Every experience is customized to suit your audience, venue, and desired atmosphere.",
  },
  {
    question: "What types of events do you specialize in?",
    answer:
      "Luxury weddings, corporate gatherings, private celebrations, and exclusive VIP experiences.",
  },
];

const faqContainer = document.getElementById("faq-container");

if (faqContainer) {
  // Render FAQs
  faqContainer.innerHTML = faqs
    .map(
      (faq) => `
      <article
        class="faq-item
        group
        relative
        overflow-hidden
        rounded-[1.5rem]
        border border-stone-200/80 dark:border-stone-800/60
        bg-gradient-to-b from-white to-stone-50/50 
        dark:from-stone-900/40 dark:to-stone-950/20
        backdrop-blur-xl
        transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]
        hover:border-amber-500/30 dark:hover:border-amber-400/20
        hover:shadow-[0_20px_50px_-20px_rgba(212,175,55,0.08)]">

        <!-- Subtle ambient radial gold glow on hover -->
        <div
          class="absolute -inset-px
          opacity-0 group-hover:opacity-100
          bg-radial-gradient from-amber-500/5 to-transparent
          pointer-events-none transition-opacity duration-700">
        </div>

        <!-- Button -->
        <button
          class="faq-btn
          relative z-10
          w-full
          px-8 py-8 md:px-10 md:py-9
          flex items-center justify-between
          text-left gap-6"
          aria-expanded="false">

          <div class="space-y-3">
            <!-- Minimalistic Luxury Gold Dash -->
            <div
              class="w-8 h-[1px]
              bg-gradient-to-r from-amber-500 to-amber-200
              transition-all duration-500 group-hover:w-14">
            </div>

            <h3
              class="text-lg md:text-xl
              font-light tracking-wide
              font-serif
              text-stone-900 dark:text-stone-100
              transition-colors duration-300">
              ${faq.question}
            </h3>
          </div>

          <!-- Elegant Minimalist Diamond/Plus Icon Container -->
          <div class="relative flex items-center justify-center w-10 h-10 rounded-full border border-stone-200 dark:border-stone-800 group-hover:border-amber-500/30 transition-colors duration-500 shrink-0">
            <svg 
              class="faq-icon w-4 h-4 text-stone-400 dark:text-stone-500 group-hover:text-amber-500 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]" 
              fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </div>

        </button>

        <!-- Dynamic Answer Wrapper for Smooth CSS Animation -->
        <div
          class="faq-answer-wrapper
          max-h-0
          overflow-hidden
          transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]">
          
          <div class="px-8 pb-8 md:px-10 md:pb-9 text-stone-500 dark:text-stone-400 text-[16px] md:text-base font-light tracking-wide leading-relaxed max-w-3xl border-t border-stone-100 dark:border-stone-900/60 pt-6">
            ${faq.answer}
          </div>

        </div>

      </article>
      `
    )
    .join("");

  // Luxury Single-Open Accordion Logic with Height Calculations
  const items = faqContainer.querySelectorAll(".faq-item");

  items.forEach((item) => {
    const btn = item.querySelector(".faq-btn");
    const wrapper = item.querySelector(".faq-answer-wrapper");
    const icon = item.querySelector(".faq-icon");

    btn.addEventListener("click", () => {
      const isOpen = btn.getAttribute("aria-expanded") === "true";

      // Close all other instances for an exclusive boutique experience
      items.forEach((otherItem) => {
        if (otherItem !== item) {
          const otherBtn = otherItem.querySelector(".faq-btn");
          const otherWrapper = otherItem.querySelector(".faq-answer-wrapper");
          const otherIcon = otherItem.querySelector(".faq-icon");

          otherBtn.setAttribute("aria-expanded", "false");
          otherWrapper.style.maxHeight = null;
          otherIcon.style.transform = "rotate(0deg)";
        }
      });

      // Toggle state of current item
      if (!isOpen) {
        btn.setAttribute("aria-expanded", "true");
        wrapper.style.maxHeight = wrapper.scrollHeight + "px";
        icon.style.transform = "rotate(135deg)"; // Rotates the plus cleanly into an elegant closing cross
      } else {
        btn.setAttribute("aria-expanded", "false");
        wrapper.style.maxHeight = null;
        icon.style.transform = "rotate(0deg)";
      }
    });
  });
}