import { siteConfig } from "@/config/site";
import type {
  AboutContent,
  DepartmentHighlight,
  InstitutionContent,
} from "@/types/about";
import type { ImageSlide } from "@/types/media";

const { shortName, year, organizer } = siteConfig;

// Text from the conference brochure ("About the Conference").
export const aboutContent: AboutContent = {
  eyebrow: "Who we are",
  heading: `About ${shortName} ${year}`,
  headingPrefix: "About",
  headingHighlight: `${shortName} ${year}`,
  paragraphs: [
    "The conference focuses on the stability, safety, resilience and sustainability of critical earth and rock slopes associated with tailing dams, transportation infrastructure and mining. It provides a platform to discuss challenges related to soil and rock behaviour, groundwater, rainfall, seismic loading, excavation, deformation, seepage, climate change and environmental risks.",
    "Through keynote lectures, technical sessions, paper presentations, panel discussions and industry interactions, the conference will promote collaboration between academia, industry and government organizations. Special emphasis will be given to experimental investigations, numerical modelling, field monitoring, remote sensing, artificial intelligence, risk assessment and sustainable geotechnical practices.",
    "The conference aims to bridge the gap between research and engineering practice and contribute to safer infrastructure, responsible mining and resilient geotechnical systems.",
  ],
  primaryAction: { label: "Learn More", href: "/#themes" },
  secondaryAction: { label: "Meet the Committee", href: "/committee" },
};

// Photos for the About carousel: each one slowly zooms in, then slides to the next.
// Add compressed photos (.webp, < 500 KB) to public/images/about/ and list them here.
// While empty, blank placeholder panels are shown.
export const aboutSlides: ImageSlide[] = [
  { src: "/images/about/award.webp", alt: "Award ceremony at NIT Rourkela" },
  { src: "/images/about/delegates.webp", alt: "Delegates at a workshop" },
  {
    src: "/images/about/session.webp",
    alt: "Inaugural session of a conference",
  },
];

// Text from the conference brochure ("About the Institution").
export const institutionContent: InstitutionContent = {
  eyebrow: "Our host",
  headingPrefix: "About the",
  headingHighlight: "Institution",
  name: "NIT Rourkela",
  nameCaption: "Rourkela, Odisha",
  paragraphs: [
    "National Institute of Technology Rourkela is one of the premier national level institutions for technical education in the country and is funded by the Government of India. NIT Rourkela has a rich legacy of more than sixty dedicated years of service to the nation and is the pride of Odisha.",
    "The main objective of the Institute is to produce quality engineers and scientists at graduate and post-graduate levels in various branches of engineering, science and social science. Excellence in teaching and high-quality research are the pillars on which the Institute is built.",
    "Today, NIT Rourkela is a highly prestigious institute with a reputation for excellence in research, consultancy and education at undergraduate, postgraduate and doctoral levels. It is passionately committed to making our country a world leader in technology and science and to inculcating this commitment among all its students.",
  ],
  image: {
    src: "/images/hero/nit-main-building.webp",
    alt: "Main building of NIT Rourkela",
  },
  action: { label: "Visit NIT Rourkela", href: "https://www.nitrkl.ac.in/" },
};

export const departmentHighlight: DepartmentHighlight = {
  name: organizer.department,
  description:
    "Civil Engineering is concerned with improving the quality of the basic needs of human civilization and taking care of the naturally and humanly built environments through their planning, designing, construction, operation and maintenance. The department at NIT Rourkela is earnestly working to develop solutions to major sustainability challenges of the country and is committed to producing leaders who impact society at large.",
  action: { label: "Visit Department", href: "https://www.nitrkl.ac.in/CE/" },
};
