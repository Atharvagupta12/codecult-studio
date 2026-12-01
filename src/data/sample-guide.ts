/**
 * What each sample is good for, and what is actually built into it.
 * Used by the chat guide to recommend designs.
 * `features` mirror each sample's "What's included" tour (src/app/samples/<slug>/…) — update both together.
 */
export const SAMPLE_GUIDE: Record<string, { pitch: string; goodFor: string[]; features: string[] }> = {
  "brew-lane": {
    pitch: "One page with your menu, reviews, gallery and WhatsApp orders",
    goodFor: ["cafés & coffee shops", "bakeries & dessert shops", "ice-cream parlours", "small restaurants or cloud kitchens on a budget"],
    features: ["Live open / closed status", "Order on WhatsApp with the message pre-typed", "Full menu with prices", "Google reviews section", "Photo gallery", "Tap to call", "Google Maps + directions", "Sticky order button on phones"],
  },
  "kulhad-co": {
    pitch: "4 pages with a smart menu, events, reviews and WhatsApp orders",
    goodFor: ["chai cafés", "street-food & snack joints", "juice bars & quick-service food", "college hangouts", "fun, desi-branded food businesses"],
    features: ["4 pages (Home, Menu, Adda, Visit)", "Today's special banner", "Interactive flavour picker", "Auto-playing reviews carousel", "Weekly events section", "Smart menu with search + filters", "Gallery with full-screen viewer", "Live open / closed status", "Google Maps + directions", "Order on WhatsApp"],
  },
  "ember-bistro": {
    pitch: "6 pages with an online order cart, table booking and events",
    goodFor: ["fine-dine & family restaurants", "lounges & bars", "restaurants that want online orders + table bookings", "caterers & event venues"],
    features: ["6 pages with page transitions", "Online order cart that sends the order to WhatsApp", "Table booking flow", "Cinematic scroll gallery", "Menu with hover dish previews", "Dietary filters (veg / non-veg)", "Event listings with seat booking", "Private dining enquiry form", "Live open / closed status", "Guest reviews", "Custom cursor, intro curtain & smooth motion", "SEO setup"],
  },
  "pulse-fitness": {
    pitch: "One page with plans, trainers, today's batches and free-trial booking",
    goodFor: ["neighbourhood gyms", "yoga, zumba & dance studios", "women-only gyms", "wellness & physiotherapy centres", "coaching classes (closest layout)"],
    features: ["Free-trial booking on WhatsApp", "Live open / closed status", "Today's batches shown automatically", "Plan picker with live prices", "Trainer profiles", "Google reviews", "Photo gallery", "FAQ section", "Tap to call", "Google Maps + directions", "Sticky trial button on phones"],
  },
  ironpeak: {
    pitch: "4 pages with a class timetable, transformations and a BMI calculator",
    goodFor: ["strength & bodybuilding gyms", "CrossFit / functional training", "boxing & MMA clubs", "gyms with a class timetable", "sports academies"],
    features: ["4 pages (Home, Programs, Results, Plans)", "Free-trial booking on WhatsApp", "Today's classes updated live", "Weekly timetable with filters + reserve", "Drag-to-compare before / after transformations", "Coach profiles", "BMI calculator that suggests a program", "Plans + comparison table", "Page transitions + scroll animations"],
  },
  "forge-athletics": {
    pitch: "6 pages with a goal quiz, program pages and trial booking",
    goodFor: ["premium performance & training studios", "personal-training teams", "sports academies", "physiotherapy & rehab clinics", "nutrition / fitness coaches"],
    features: ["6 pages with page transitions", "Multi-step free-trial booking", "Goal quiz that recommends a program + plan", "Program pages with weekly plans", "Coach profiles with full bios", "Case studies with animated progress charts", "Membership plans", "Live open / closed status", "Custom cursor, page curtain & premium motion", "SEO setup"],
  },
  "riya-sharma": {
    pitch: "One-page portfolio with a filterable gallery and WhatsApp contact form",
    goodFor: ["graphic, brand & UI designers", "illustrators & artists", "architects & interior designers", "freelancers", "students building a first portfolio"],
    features: ["One-page portfolio", "Project gallery with case studies", "Project filters", "Playful drag-able stickers", "Services with starting prices", "Client testimonials", "Contact form that sends to WhatsApp", "Copy email in one tap", "Sticky contact button on phones"],
  },
  "kabir-rao": {
    pitch: "4 pages with project case studies, resume download and call booking",
    goodFor: ["software developers & engineers", "students & job seekers in tech", "tech freelancers & consultants", "data / AI professionals"],
    features: ["4 pages + full case-study pages", "Interactive terminal", "⌘K quick search", "Featured projects with live UI previews", "GitHub-style activity graph", "One-click resume download", "Filter projects by tech stack + search", "Animated career timeline", "Skill meters", "Contact form that sends to WhatsApp", "Book a 15-min call"],
  },
  "aarav-mehta": {
    pitch: "6 cinematic pages with full-screen galleries, stories and date-check booking",
    goodFor: ["wedding & portrait photographers", "videographers & film makers", "event planners & decorators", "any business that sells with big visuals"],
    features: ["6 pages + wedding story pages", "Full-screen story slideshow", "Drag-to-explore gallery", "Full-screen photo viewer", "Gallery filters", "Magazine-style story chapters", "Cinematic film player", "Live price estimator", "Live date-check booking flow", "Viewfinder cursor + shutter page transitions", "SEO setup"],
  },
  "glow-studio": {
    pitch: "One page with services and live prices, offers, stylists and booking",
    goodFor: ["hair & beauty salons", "makeup, nail & lash studios", "spas & skin clinics", "barbershops", "mehendi artists"],
    features: ["Build-your-visit: prices + time add up live", "Live open status + next free slot", "Offers banner", "Before / after slider", "Stylist profiles", "Google reviews", "Photo gallery", "Tap to call", "Google Maps + directions", "Sticky book button on phones"],
  },
  "kalaa-jewels": {
    pitch: "4 pages with a catalogue, wishlist to WhatsApp and store appointments",
    goodFor: ["jewellery stores", "boutiques, saree & ethnic-wear stores", "handicraft & luxury retail", "showrooms that sell through a catalogue + enquiry"],
    features: ["4 pages", "Wishlist across pages that sends to WhatsApp", "Live gold-rate ticker", "Moving gold-light effect", "Quick view with zoom + price breakdown", "Heritage timeline", "Filter by collection, metal and occasion", "Today's gold & silver rates", "Jewellery price calculator", "Book a private store appointment", "Google Maps + directions"],
  },
  "mehr-bridal": {
    pitch: "6 royal pages with a look quiz, packages, price builder and date check",
    goodFor: ["bridal makeup artists", "bridal studios with an academy / courses", "mehendi & wedding stylists", "premium salons"],
    features: ["6 pages with silk transitions", "Scroll story section", "Find-your-look quiz", "Filter looks by style", "Full-screen look viewer", "Bridal packages", "Live bridal price builder", "Academy courses with seats left", "Live date-check booking", "Falling petals, custom cursor & premium motion", "SEO setup"],
  },
};
