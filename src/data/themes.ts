import {
  BrainCircuit,
  FlaskConical,
  Pickaxe,
  Radar,
  Route,
} from "lucide-react";

import type { ConferenceTheme } from "@/types/themes";

// Themes as given in the conference brochure.
export const themesIntro =
  "Academicians, researchers and practising professionals are invited to submit extended abstracts on the following themes and related topics. The conference will cover, but is not limited to, these broad themes.";

export const conferenceThemes: ConferenceTheme[] = [
  {
    title: "Stability of Road Embankments and Tailing Dams",
    icon: Route,
    topics: [
      "Slope stability, settlement and deformation of embankments and tailing dams",
      "Geotechnical characterization and behaviour of soils and tailings",
      "Seepage, pore-water pressure and groundwater effects",
      "Static, seismic and rainfall-induced instability",
    ],
  },
  {
    title: "Overburden Dumps, Mine Waste and Open-Pit Slopes",
    icon: Pickaxe,
    topics: [
      "Stability of overburden dumps, waste dumps and mine slopes",
      "Bench, inter-ramp and overall slope stability",
      "Rock mass characterization and structural geological controls",
      "Groundwater, blasting, rockfall and landslide effects",
      "Dump and mine-slope optimization, stabilization and closure",
    ],
  },
  {
    title: "Experimental Investigations and Numerical Modelling",
    icon: FlaskConical,
    topics: [
      "Laboratory characterization of soil, rock, tailings and mine waste",
      "Triaxial, direct shear, consolidation, cyclic and unsaturated soil testing",
      "Particle crushing, degradation and large-scale/physical modelling",
      "FEM, FDM, DEM and limit equilibrium methods",
    ],
  },
  {
    title:
      "Climate Resilience, Monitoring, Risk Management and Emerging Geotechnical Practices",
    icon: Radar,
    topics: [
      "Climate change, extreme rainfall, flooding, groundwater fluctuations and seismic hazards",
      "Geotechnical monitoring, remote sensing and early-warning systems",
      "Risk assessment, reliability, disaster management and safety standards, regulatory frameworks, emergency response and forensic geotechnics",
      "Innovative technologies, field case studies and emerging practices in resilient geotechnical engineering",
    ],
  },
  {
    title: "AI, Digital Geotechnics and Sustainable Solutions",
    icon: BrainCircuit,
    topics: [
      "Artificial intelligence and machine learning for slope stability and risk prediction",
      "Sustainable slope stabilization and ground improvement",
      "Geosynthetics, innovative reinforcement and nature-based solutions",
      "Mine-waste reuse, low-carbon construction and sustainable mine closure",
    ],
  },
];
