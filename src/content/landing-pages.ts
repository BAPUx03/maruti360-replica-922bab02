import type { Faq } from "@/components/site/ResidencePage";
import bedroom from "@/assets/Maruti_360_bedroom_2.webp";
import towers from "@/assets/Maruti_360_1.webp";
import view from "@/assets/Maruti_360_view.webp";

export type LandingSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LandingPageContent = {
  path: string;
  crumb: string;
  parent?: { label: string; to: string };
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  sections: LandingSection[];
  faqs: Faq[];
  relatedLinks: { label: string; to: string }[];
};

const floorPlanLinks = [
  { label: "All Floor Plans", to: "/floor-plan" },
  { label: "4 BHK Floor Plan", to: "/floor-plan/4-bhk" },
  { label: "5 BHK Floor Plan", to: "/floor-plan/5-bhk" },
  { label: "RERA Details", to: "/rera-legal" },
];

const locationLinks = [
  { label: "Maruti 360 Location", to: "/location" },
  { label: "Project Specifications", to: "/specifications" },
  { label: "Book a Site Visit", to: "/site-visit" },
  { label: "Contact Us", to: "/contact-us" },
];

export const LANDING_PAGES = {
  "4-bhk-duplex": {
    path: "/floor-plan/4-bhk-duplex",
    crumb: "4 BHK Duplex",
    parent: { label: "Floor Plans", to: "/floor-plan" },
    title: "4 BHK Duplex Floor Plans in Ahmedabad | Maruti 360",
    description:
      "Considering a 4 BHK duplex in Ahmedabad? See what to verify in the approved layout and ask Maruti 360 about current configuration and availability.",
    eyebrow: "4 BHK Duplex | Floor Plan Guide",
    h1: "Questions to Ask About a 4 BHK Duplex",
    intro:
      "Maruti 360 lists 4 BHK residences in Ahmedabad. Confirm with the sales team whether a duplex format appears in the latest approved project documents and current inventory before relying on any plan or availability claim.",
    image: bedroom,
    imageAlt: "Bedroom interior at Maruti 360",
    sections: [
      {
        heading: "Start with the approved plan",
        paragraphs: [
          "A duplex usually connects two levels within one residence, but the exact arrangement is project-specific. Request the latest authority-approved plan and the current sales plan, then check that the unit configuration, floor references and areas match the documents supplied to you.",
          "Do not infer that a particular format is offered from a search result or a sample illustration. Ask whether this configuration is part of Maruti 360's approved plans and whether it is currently available.",
        ],
      },
      {
        heading: "Compare how the two levels work",
        paragraphs: [
          "If a duplex plan is available, consider whether its layout suits your household rather than assuming that a second level is automatically better. Ask to see how movement between floors, everyday storage, privacy and accessibility are handled.",
        ],
        bullets: [
          "Where the internal staircase sits and how much usable area it occupies",
          "How bedrooms, shared living areas and kitchen functions are arranged",
          "Whether the plan labels each level and states the relevant areas clearly",
          "What changes, if any, are permitted under the approved documents",
        ],
      },
      {
        heading: "What to request before deciding",
        paragraphs: [
          "Ask for the current price and availability in writing, the applicable payment schedule, the carpet-area calculation and the relevant RERA and sanctioned-plan records. Compare the same unit details across every document and seek independent advice if anything is unclear.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Maruti 360 currently offer a 4 BHK duplex?",
        a: "The current project material lists 4 BHK residences. Ask the sales team to confirm whether an approved duplex format is part of the latest plans and available inventory.",
      },
      {
        q: "Where can I verify a duplex layout?",
        a: "Request the latest approved plan and compare it with the unit-specific sales documents. Verify relevant project records through the official Gujarat RERA portal.",
      },
      {
        q: "How do I request current pricing?",
        a: "Contact the Maruti 360 team for the current price list, availability and payment schedule; these details can change and should be confirmed in writing.",
      },
    ],
    relatedLinks: floorPlanLinks,
  },
  "4-bhk-penthouse": {
    path: "/floor-plan/4-bhk-penthouse",
    crumb: "4 BHK Penthouse",
    parent: { label: "Floor Plans", to: "/floor-plan" },
    title: "4 BHK Penthouse Floor Plans in Ahmedabad | Maruti 360",
    description:
      "Review practical checks for a 4 BHK penthouse plan in Ahmedabad and confirm any Maruti 360 configuration against approved documents and live availability.",
    eyebrow: "4 BHK Penthouse | Floor Plan Guide",
    h1: "How to Evaluate a 4 BHK Penthouse Plan",
    intro:
      "Maruti 360 lists 4 BHK residences. A penthouse format should only be considered available when it is confirmed in current approved project documents and inventory; use this guide to assess the plan and ask the right questions.",
    image: view,
    imageAlt: "A view across Ahmedabad from a Maruti 360 residence",
    sections: [
      {
        heading: "Confirm the format and the documents",
        paragraphs: [
          "The word penthouse can describe different layouts and locations in different projects. Request the unit-specific approved plan, identify the floor and configuration, and check that all descriptions match the latest official documents.",
          "Ask the project team directly whether a 4 BHK penthouse is part of Maruti 360's current approved offering. Do not treat a rendering, generic floor plan or search-page heading as confirmation.",
        ],
      },
      {
        heading: "Assess the home beyond the view",
        paragraphs: [
          "A useful comparison covers the everyday layout as well as outlook. Review privacy, room dimensions, circulation, services, maintenance responsibilities and any outdoor area shown on the approved plan. Ask how these areas are measured and which are included in the unit documents.",
        ],
        bullets: [
          "Check the stated carpet area and the plan's room dimensions",
          "Understand access, privacy and any shared or exclusive-use areas",
          "Confirm maintenance and safety arrangements for outdoor spaces",
          "Review the payment terms and applicable project approvals",
        ],
      },
      {
        heading: "Compare with a standard 4 BHK",
        paragraphs: [
          "Compare the penthouse plan with the standard 4 BHK layout using the same area definitions and written price details. This helps separate the value of the layout from assumptions about views, privacy or availability.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a 4 BHK penthouse confirmed at Maruti 360?",
        a: "Ask for confirmation against the latest approved project documents and current inventory. The general 4 BHK configuration alone does not establish that a penthouse unit is available.",
      },
      {
        q: "What documents should I review?",
        a: "Request the unit-specific approved plan, area statement, current price and payment schedule, and relevant RERA disclosures before making a decision.",
      },
      {
        q: "How can I compare it with the regular 4 BHK?",
        a: "Compare the approved layouts, stated carpet areas, unit-specific written pricing and applicable terms rather than relying on labels or illustrations.",
      },
    ],
    relatedLinks: floorPlanLinks,
  },
  "5-bhk-duplex": {
    path: "/floor-plan/5-bhk-duplex",
    crumb: "5 BHK Duplex",
    parent: { label: "Floor Plans", to: "/floor-plan" },
    title: "5 BHK Duplex Floor Plans in Ahmedabad | Maruti 360",
    description:
      "Considering a 5 BHK duplex in Ahmedabad? Learn what to compare in the approved plan and confirm Maruti 360 availability directly.",
    eyebrow: "5 BHK Duplex | Floor Plan Guide",
    h1: "Questions to Ask About a 5 BHK Duplex",
    intro:
      "Maruti 360 lists 5 BHK residences. Before planning around a duplex layout, confirm that this format appears in the latest approved plans and current inventory, then review the unit documents in detail.",
    image: bedroom,
    imageAlt: "Bedroom interior at Maruti 360",
    sections: [
      {
        heading: "Verify the unit configuration first",
        paragraphs: [
          "A 5 BHK label does not establish that a unit is a duplex. Ask for the unit-specific floor plan, its level references and written confirmation of the configuration. Check these against the latest approved project documents and current availability.",
          "If a duplex format is offered, confirm how the two levels are connected and whether the areas and facilities shown are included in the sale documents.",
        ],
      },
      {
        heading: "Check whether the layout fits your household",
        paragraphs: [
          "Use the plan to assess how the additional rooms will function for your household over time. Consider daily privacy, guest use, accessibility between levels, storage and the position of shared living spaces. These practical questions are more useful than relying on a room count alone.",
        ],
        bullets: [
          "Room dimensions and the stated carpet area",
          "Staircase placement, circulation and accessibility needs",
          "Privacy between bedrooms and shared areas",
          "Written terms for parking, services and maintenance",
        ],
      },
      {
        heading: "Compare the full cost and terms",
        paragraphs: [
          "Request a current unit-specific price, payment schedule and availability statement. Review the agreement and applicable project disclosures with an independent adviser, and verify registration details on the official Gujarat RERA portal.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does the 5 BHK at Maruti 360 have a duplex option?",
        a: "The project material lists 5 BHK residences, but a duplex format must be confirmed against the current approved plans and availability.",
      },
      {
        q: "What should I compare in two 5 BHK duplex plans?",
        a: "Compare their approved layouts, carpet-area statements, staircase and room placement, written prices, payment terms and unit-specific availability.",
      },
      {
        q: "Where can I verify the project registration?",
        a: "Use the official Gujarat RERA portal and compare the project record with the documents supplied by the sales team.",
      },
    ],
    relatedLinks: floorPlanLinks,
  },
  "5-bhk-penthouse": {
    path: "/floor-plan/5-bhk-penthouse",
    crumb: "5 BHK Penthouse",
    parent: { label: "Floor Plans", to: "/floor-plan" },
    title: "5 BHK Penthouse Floor Plans in Ahmedabad | Maruti 360",
    description:
      "See how to assess a 5 BHK penthouse plan in Ahmedabad and confirm any Maruti 360 offering through current approved documents and inventory.",
    eyebrow: "5 BHK Penthouse | Floor Plan Guide",
    h1: "How to Evaluate a 5 BHK Penthouse Plan",
    intro:
      "Maruti 360 lists 5 BHK residences. Confirm directly whether a penthouse format is in the approved offering and current inventory before comparing plans, area statements or pricing.",
    image: view,
    imageAlt: "A view across Ahmedabad from a Maruti 360 residence",
    sections: [
      {
        heading: "Confirm what the penthouse label means",
        paragraphs: [
          "The penthouse description can vary between projects. Request the latest unit-specific approved plan and confirm its floor, configuration, area and any private or shared spaces in writing. Check that the sales material agrees with the official documents.",
          "Do not assume that a penthouse is currently offered at Maruti 360 based only on the 5 BHK configuration or a visual rendering.",
        ],
      },
      {
        heading: "Compare privacy, area and upkeep",
        paragraphs: [
          "Review how the layout supports everyday use, how outdoor areas are defined and maintained, and what access or safety arrangements apply. Compare the stated carpet area and all included facilities with a standard 5 BHK using consistent definitions.",
        ],
        bullets: [
          "Unit-specific approved layout and room dimensions",
          "Carpet-area statement and treatment of outdoor areas",
          "Access, privacy, safety and maintenance responsibilities",
          "Current written price, payment schedule and availability",
        ],
      },
      {
        heading: "Verify before making a commitment",
        paragraphs: [
          "Request the project registration and relevant disclosures, and verify them independently on the official Gujarat RERA portal. Review the agreement and current price details before paying any booking amount.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a 5 BHK penthouse available at Maruti 360?",
        a: "Confirm this directly using the latest approved project documents and current inventory; a 5 BHK listing alone does not confirm a penthouse format.",
      },
      {
        q: "How should I compare a penthouse and a standard 5 BHK?",
        a: "Compare approved plans, carpet-area statements, included spaces, maintenance terms and written unit-specific prices.",
      },
      {
        q: "Can I rely on a brochure rendering?",
        a: "Use renderings for illustration only. Verify the unit details and proposed features against the current approved plan and sale documents.",
      },
    ],
    relatedLinks: floorPlanLinks,
  },
  iskcon: {
    path: "/4-bhk-flats-near-iskcon-ahmedabad",
    crumb: "4 BHK Flats Near ISKCON",
    title: "4 BHK Flats Near ISKCON Ahmedabad | Buyer Checklist",
    description:
      "Comparing 4 BHK flats near ISKCON, Ahmedabad? Verify the exact address and route. Maruti 360 is off S.G. Highway near Karnavati Club.",
    eyebrow: "Ahmedabad | 4 BHK Buyer Guide",
    h1: "Comparing 4 BHK Flats Near ISKCON, Ahmedabad",
    intro:
      "If proximity to ISKCON is important, compare each project's exact address and current route rather than relying on a search label. Maruti 360 is off S.G. Highway near Karnavati Club; check the journey to your destinations on a current map.",
    image: view,
    imageAlt: "Ahmedabad city view from a Maruti 360 residence",
    sections: [
      {
        heading: "Check the actual location, not just the search phrase",
        paragraphs: [
          "Neighbourhood descriptions can be broad and travel times change with route and traffic. Confirm the project's official address, inspect the route to ISKCON at the times you expect to travel, and visit the area before deciding.",
          "Maruti 360's stated location is off S.G. Highway near Karnavati Club. Do not treat this page as a claim that the project is adjacent to ISKCON or a statement of a measured travel distance.",
        ],
      },
      {
        heading: "Compare 4 BHK plans consistently",
        paragraphs: [
          "Ask each project for its current approved 4 BHK plan and a written area statement. Review room dimensions, circulation, storage, natural light and service areas. Compare the same area definition across projects and verify any plan changes in writing.",
        ],
      },
      {
        heading: "Verify the purchase information",
        paragraphs: [
          "Before booking, request current pricing, availability, payment terms and the relevant project disclosures. Verify the registration and declared details on the official Gujarat RERA portal, and ask an independent adviser to review documents you do not understand.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Maruti 360 next to ISKCON?",
        a: "Maruti 360 is described as off S.G. Highway near Karnavati Club. Check a current map for the route and travel time to ISKCON; no distance is stated here.",
      },
      {
        q: "What 4 BHK information should I request?",
        a: "Request the latest approved plan, area statement, current price and availability, payment schedule and relevant project disclosures.",
      },
      {
        q: "Where is the project registration recorded?",
        a: "Verify the project record on the official Gujarat RERA portal and compare it with the information supplied by the sales team.",
      },
    ],
    relatedLinks: locationLinks,
  },
  sgHighway: {
    path: "/5-bhk-flats-sg-highway-ahmedabad",
    crumb: "5 BHK Flats on S.G. Highway",
    title: "5 BHK Flats on S.G. Highway, Ahmedabad | Maruti 360",
    description:
      "Compare 5 BHK flats on S.G. Highway, Ahmedabad. Review Maruti 360's approved plans, current availability and project documents before deciding.",
    eyebrow: "S.G. Highway | 5 BHK Buyer Guide",
    h1: "Choosing a 5 BHK Flat on S.G. Highway",
    intro:
      "Maruti 360 offers 5 BHK residences off S.G. Highway in Ahmedabad. Compare the official location, approved layout, current availability and written terms before choosing a home.",
    image: towers,
    imageAlt: "Maruti 360 residential towers in Ahmedabad",
    sections: [
      {
        heading: "Compare daily access and the exact address",
        paragraphs: [
          "S.G. Highway covers a broad area, so compare the project's full address with the places you visit most. Check routes at realistic travel times, make an in-person visit and ask about access arrangements rather than assuming that a highway address guarantees a particular commute.",
          "Maruti 360 is located off S.G. Highway near Karnavati Club. Confirm the precise approach and current route before planning a visit.",
        ],
      },
      {
        heading: "Review the 5 BHK layout",
        paragraphs: [
          "Request the latest approved plan and compare room dimensions, circulation, storage and service areas with your household's needs. Confirm the stated carpet area and whether any configuration or unit-specific details differ from the general marketing material.",
        ],
      },
      {
        heading: "Request current project details",
        paragraphs: [
          "Prices, availability and timelines can change. Ask for the current price list, payment schedule and declared project timeline in writing, then verify registration and disclosures through the official Gujarat RERA portal.",
        ],
      },
    ],
    faqs: [
      {
        q: "Where is Maruti 360 located?",
        a: "The project is off S.G. Highway in Ahmedabad, near Karnavati Club. Confirm the current visit route before travelling.",
      },
      {
        q: "How can I check 5 BHK availability?",
        a: "Request current unit-level availability and the latest approved plan directly from the project team, and verify details against official documents.",
      },
      {
        q: "Are prices shown on this page?",
        a: "No fixed price is stated. Request the current price list and payment schedule because these details may change.",
      },
    ],
    relatedLinks: [{ label: "5 BHK Floor Plan", to: "/floor-plan/5-bhk" }, ...locationLinks],
  },
  karnavati: {
    path: "/flats-near-karnavati-club-ahmedabad",
    crumb: "Flats Near Karnavati Club",
    title: "Flats Near Karnavati Club, Ahmedabad | Maruti 360",
    description:
      "Looking for flats near Karnavati Club, Ahmedabad? Explore Maruti 360's stated location off S.G. Highway and verify the address and current project details.",
    eyebrow: "Ahmedabad | Location Guide",
    h1: "Considering a Home Near Karnavati Club",
    intro:
      "Maruti 360 is located off S.G. Highway near Karnavati Club in Ahmedabad. Confirm the exact address, route and current project information directly before arranging a visit or comparing homes.",
    image: towers,
    imageAlt: "Maruti 360 residential towers in Ahmedabad",
    sections: [
      {
        heading: "Verify the address and your routes",
        paragraphs: [
          "A nearby landmark can help orient a search, but it does not replace checking the exact project address. Review the approach on a current map, test routes to your regular destinations and visit the neighbourhood at a time that reflects your routine.",
          "No specific distance or travel time from Maruti 360 to Karnavati Club is stated here. Confirm directions before travelling.",
        ],
      },
      {
        heading: "Assess the home as well as the location",
        paragraphs: [
          "Request the approved floor plans, current specifications and written availability. Compare the 4 BHK and 5 BHK configurations based on room use, area statements and the needs of your household, not only the neighbourhood name.",
        ],
      },
      {
        heading: "Check records before booking",
        paragraphs: [
          "Ask for the current price list, payment schedule and relevant project documents. Verify the RERA registration and declared details on the official Gujarat RERA portal before making a decision.",
        ],
      },
    ],
    faqs: [
      {
        q: "Where is Maruti 360?",
        a: "Maruti 360 is off S.G. Highway in Ahmedabad, near Karnavati Club. Request the exact address and visit route from the project team.",
      },
      {
        q: "Which configurations does the project list?",
        a: "The project material lists 4 BHK and 5 BHK residences. Confirm current unit availability and details directly.",
      },
      {
        q: "How can I verify project records?",
        a: "Check the official Gujarat RERA portal and compare the record with the latest project documents supplied to you.",
      },
    ],
    relatedLinks: locationLinks,
  },
  highRise: {
    path: "/high-rise-apartments-ahmedabad",
    crumb: "High-Rise Apartments",
    title: "High-Rise Apartments in Ahmedabad | Maruti 360",
    description:
      "Compare high-rise apartments in Ahmedabad with a practical checklist for plans, access, services, approvals and current project information.",
    eyebrow: "Ahmedabad | High-Rise Buyer Guide",
    h1: "How to Compare High-Rise Apartments in Ahmedabad",
    intro:
      "When evaluating a high-rise home, compare the approved layout and project documents alongside the location. Maruti 360 offers 4 BHK and 5 BHK residences off S.G. Highway in Ahmedabad.",
    image: towers,
    imageAlt: "Maruti 360 high-rise residential towers",
    sections: [
      {
        heading: "Review the building and unit documents",
        paragraphs: [
          "Ask for the latest sanctioned plans, project registration details and unit-specific floor plan. Check that the configuration, area and project phase match the documents you are considering, and verify declared details through the official Gujarat RERA portal.",
        ],
      },
      {
        heading: "Understand everyday access and services",
        paragraphs: [
          "Ask how lifts, emergency access, utilities, parking and building maintenance are arranged, and which details are confirmed in the project's documents. Visit the location and consider how the approach works for your routine.",
        ],
        bullets: [
          "Current approved building and unit plans",
          "Written information about access, services and maintenance",
          "Clear area statements and unit-specific price terms",
          "Project disclosures and a verifiable registration record",
        ],
      },
      {
        heading: "Compare the home against your needs",
        paragraphs: [
          "A building's height alone does not determine whether an apartment is right for you. Compare the layout, room use, location, current availability and written terms, and request confirmation for any feature that matters to your household.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which configurations does Maruti 360 list?",
        a: "The project material lists 4 BHK and 5 BHK residences. Confirm the latest plans and current availability with the project team.",
      },
      {
        q: "What should I verify before booking a high-rise apartment?",
        a: "Review approved plans, unit areas, project registration, written payment terms, and the project's documented arrangements for access and services.",
      },
      {
        q: "How do I compare locations fairly?",
        a: "Use the exact address and check current routes to your regular destinations. Visit the area and verify directions with the project team.",
      },
    ],
    relatedLinks: [
      { label: "Project Specifications", to: "/specifications" },
      ...floorPlanLinks,
      ...locationLinks,
    ],
  },
  ambli: {
    path: "/luxury-apartments-ambli-road-ahmedabad",
    crumb: "Luxury Apartments on Ambli Road",
    title: "Luxury Apartments on Ambli Road, Ahmedabad | Buyer Guide",
    description:
      "Comparing luxury apartments on Ambli Road? Verify each official project address. Maruti 360 is off S.G. Highway near Karnavati Club, not an Ambli Road address.",
    eyebrow: "Ahmedabad | Location Comparison",
    h1: "Comparing Luxury Apartments on Ambli Road",
    intro:
      "If Ambli Road is your preferred location, check each project's official address and route. Maruti 360 is off S.G. Highway near Karnavati Club; it is not described here as an Ambli Road project.",
    image: view,
    imageAlt: "Ahmedabad city view from a Maruti 360 residence",
    sections: [
      {
        heading: "Confirm which neighbourhood fits your routine",
        paragraphs: [
          "Compare the exact address of each project with the places you visit regularly. Check current routes and travel times on a map, and visit the area before deciding. Broad location labels and proximity terms can refer to different parts of Ahmedabad.",
          "Maruti 360's stated location is off S.G. Highway near Karnavati Club. Use that address when comparing it with projects on Ambli Road.",
        ],
      },
      {
        heading: "Compare project details on equal terms",
        paragraphs: [
          "For each property, request current approved plans, clear area statements, availability and written price terms. Compare the same configuration and area definition, and review the current project disclosures instead of relying on general claims.",
        ],
      },
      {
        heading: "Verify documents before proceeding",
        paragraphs: [
          "Check the registration details through the official Gujarat RERA portal and ask for the current payment schedule and relevant approved documents. Seek independent professional advice for legal or financial questions.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Maruti 360 on Ambli Road?",
        a: "No. Maruti 360 is described as off S.G. Highway near Karnavati Club. Verify its exact address and route before visiting.",
      },
      {
        q: "How can I compare apartments across neighbourhoods?",
        a: "Compare exact addresses, current travel routes, approved plans, area statements, availability and written price terms.",
      },
      {
        q: "Where can I check project registration?",
        a: "Verify project details on the official Gujarat RERA portal and compare them with the current project documents.",
      },
    ],
    relatedLinks: locationLinks,
  },
  penthouse: {
    path: "/penthouse-in-ahmedabad",
    crumb: "Penthouse Guide",
    title: "Penthouse in Ahmedabad | Questions to Ask Before Buying",
    description:
      "Searching for a penthouse in Ahmedabad? Learn what to verify in the approved plan, area statement and project documents before you decide.",
    eyebrow: "Ahmedabad | Penthouse Buyer Guide",
    h1: "What to Check Before Buying a Penthouse in Ahmedabad",
    intro:
      "Penthouse labels can describe different layouts. Verify the exact unit, approved plan, areas and terms in writing. Maruti 360 lists 4 BHK and 5 BHK residences; confirm whether any penthouse format is in its current approved offering.",
    image: view,
    imageAlt: "A view across Ahmedabad from a Maruti 360 residence",
    sections: [
      {
        heading: "Confirm the specific unit and plan",
        paragraphs: [
          "Request the unit-specific approved plan and identify the floor, configuration and stated area. Ask whether any terraces or other spaces are exclusive or shared and verify those details against the sale documents.",
          "A project or listing that mentions 4 BHK or 5 BHK does not by itself establish that a penthouse is available. Confirm the format and current inventory directly.",
        ],
      },
      {
        heading: "Review practical and ongoing considerations",
        paragraphs: [
          "Look beyond the view: check privacy, access, weather exposure, maintenance responsibilities, safety provisions and the way outdoor areas are treated in the approved documents. Ask which features are included and which are only illustrative.",
        ],
      },
      {
        heading: "Check the financial and legal details",
        paragraphs: [
          "Compare the current written price, area statement and payment schedule with other units using consistent definitions. Verify project information on the official Gujarat RERA portal and have the agreement reviewed before committing funds.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Maruti 360 offer a penthouse?",
        a: "Confirm whether a penthouse format is part of the current approved plans and inventory. The project's 4 BHK and 5 BHK configurations alone do not confirm this.",
      },
      {
        q: "Which areas should I verify?",
        a: "Review the unit-specific carpet-area statement and check how any terrace, balcony or other outdoor area is described in the approved plan and sale documents.",
      },
      {
        q: "What should I ask before booking?",
        a: "Request the approved plan, current availability and price, payment schedule and relevant project disclosures, and verify registration details independently.",
      },
    ],
    relatedLinks: [
      ...floorPlanLinks,
      { label: "Maruti 360 Location", to: "/location" },
      { label: "Contact Us", to: "/contact-us" },
    ],
  },
  sampleHouse: {
    path: "/sample-house",
    crumb: "Sample Apartment Visit",
    title: "Maruti 360 Sample Apartment Visit | Ahmedabad",
    description:
      "Ask about a guided Maruti 360 sample apartment visit in Ahmedabad. Confirm current access, appointment availability and the latest approved plans.",
    eyebrow: "Visit Maruti 360",
    h1: "Plan a Maruti 360 Sample Apartment Visit",
    intro:
      "Contact the project team to confirm whether a sample apartment is currently open, what configurations can be viewed and how to arrange an appointment before travelling.",
    image: bedroom,
    imageAlt: "Interior of a Maruti 360 residence",
    sections: [
      {
        heading: "Confirm what is available to view",
        paragraphs: [
          "Sample-apartment access, display details and appointment slots can change. Ask the team which unit or materials are available on your preferred date and whether the display reflects the latest approved plan.",
          "A furnished sample is illustrative. Compare it with the approved unit plan and written specifications, and ask which finishes, furniture or fixtures are not part of the sale.",
        ],
      },
      {
        heading: "Prepare for a useful visit",
        paragraphs: [
          "Before arriving, confirm the visit address, entry instructions and appointment time. Bring questions about the 4 BHK or 5 BHK plan, area statement, current availability, price and payment terms.",
        ],
        bullets: [
          "Request the current approved plan for the configuration you are considering",
          "Ask for a clear written area statement and availability",
          "Confirm which sample features are included in the unit",
          "Request relevant project and RERA documents for review",
        ],
      },
      {
        heading: "Verify the details after your visit",
        paragraphs: [
          "Use the visit to understand the space, then rely on current approved documents and written terms when comparing options. Verify project registration through the official Gujarat RERA portal before making a decision.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is the sample apartment open every day?",
        a: "Access and appointment availability may change. Contact the project team to confirm a suitable time before travelling.",
      },
      {
        q: "Does the sample apartment show the exact unit being sold?",
        a: "Not necessarily. Ask which details are illustrative and compare the display with the latest approved plan and written specifications.",
      },
      {
        q: "How do I arrange a visit?",
        a: "Use the site-visit or contact page to request an appointment and confirm the current visit address and instructions.",
      },
    ],
    relatedLinks: [
      { label: "Book a Site Visit", to: "/site-visit" },
      { label: "4 BHK Floor Plan", to: "/floor-plan/4-bhk" },
      { label: "5 BHK Floor Plan", to: "/floor-plan/5-bhk" },
      { label: "Contact Us", to: "/contact-us" },
    ],
  },
} satisfies Record<string, LandingPageContent>;
