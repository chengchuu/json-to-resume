export default {
  title: "Junior Cat Sitter",
  pageAndFileName: "Mao Ning - Junior Cat Sitter",
  personInfo: {
    name: {
      value: "Mao Ning",
    },
    gender: {
      value: "Female",
    },
    school: {
      value: "Jiangnan University of Feline Studies",
    },
    major: {
      value: "Feline Biotechnology",
    },
    degree: {
      value: "Bachelor's Degree",
    },
  },
  companies: {
    "rabbit-tech": {
      name: "Shanghai Rabbit Tech",
      tags: {
        animals: {
          name: "Animals",
        },
        care: {
          name: "Care",
        },
      },
      department: "Paw Publishing Division - Cat Care Team",
      position: "Junior Cat Sitter",
      description: "Visit cats on each owner's schedule to refresh food and water, clean litter boxes and air out rooms. Watch for changes in behavior during play and update owners on appetite and activity before leaving.",
      products: {
        "black-cat": {
          name: "Black Cat Detective",
        },
        doraemon: {
          name: "Doraemon",
        },
        "tom-and-jerry": {
          name: "Tom and Jerry",
        },
      },
    },
    "meow-education": {
      name: "Shenzhen Meow Education",
      tags: {
        food: {
          name: "Food",
        },
        travel: {
          name: "Travel",
        },
      },
      department: "Travel Guides Division - Editorial Team",
      position: "Junior Copywriter",
      description: "Visited restaurants, hotels and attractions to photograph them and write travel guides. Coordinated tastings, trial stays and product promotions with local businesses.",
      products: {
        photography: {
          name: "Travel Photography",
        },
        "prague-cafe": {
          name: "Prague Cat Café",
        },
      },
    },
  },
  projects: {
    "spring-cat-care": {
      name: "Lunar New Year Cat Visits in Waigaoqiao",
      tags: {
        feeding: {
          name: "Feeding",
        },
        litter: {
          name: "Litter Care",
        },
        play: {
          name: "Play",
        },
      },
      description: "Cared for cats while their owners traveled over Lunar New Year. Washed bowls, refreshed food and water, cleaned litter boxes and took out the trash. Let each cat set the pace for play and checked the windows before leaving.",
    },
    "holiday-dog-walking": {
      name: "National Day Dog Walking in Jing’an",
      tags: {
        feeding: {
          name: "Feeding",
        },
        walking: {
          name: "Walking",
        },
      },
      description: "Walked dogs along routes chosen by their owners. Refilled bowls, offered freeze-dried treats, tidied up and aired out each home. Sent owners photos or short videos after each walk.",
    },
    xinjiang: {
      name: "A Distant Dream: Heidi and Grandpa",
      tags: {
        lakes: {
          name: "Lakes",
        },
        flowers: {
          name: "Flowers",
        },
      },
      description: "Inspired by the mountain life in Heidi, I wrote a travel journal about the lakes, grasslands and towns of Xinjiang.",
      highlights: {
        sayram: {
          text: "At dawn, swans crossed Sayram Lake. Fields of flowers stretched from the shore to the snowy peaks.",
        },
        duku: {
          text: "The Duku Highway took us from grassland into snowy mountains. I advised readers to check road openings before setting out.",
        },
        nalati: {
          text: "Smoke rose from yurts on the Nalati Grassland as herders played the dombra and sang across the open plains.",
        },
        tekes: {
          text: "In Tekes, I photographed murals along streets radiating from the town center.",
        },
      },
    },
  },
  openSourceContributions: {
    typescript: {
      tags: { compiler: { name: "Compiler" } },
      contributions: {
        "const-type-parameters": { description: "Added const type parameters to preserve literal types during inference." },
        "satisfies": { description: "Implemented the satisfies operator to check type compatibility while retaining the inferred type of an expression." },
        "variadic-tuples": { description: "Added variadic tuple types to simplify type declarations for tuple concatenation." },
      },
    },
    react: {
      contributions: {
        "strict-mode": { description: "Reproduced and reported a double invocation of useEffect on initial mount in development under Strict Mode." },
        "hook-dependencies": { description: "Collected developer feedback on false positives in the exhaustive-deps rule for React Hooks." },
        "missing-fallback": { description: "Clarified the error message shown when a component suspends without a fallback." },
      },
    },
  },
  individualProjects: {
    "visit-log": {
      name: "Cat Sitting Visit Log and Handover Checklist",
      linkContent: "Live Demo",
    },
    "feeding-planner": {
      name: "Daily Feeding Schedule and Food Intake Log for Multiple Cats",
      linkContent: "View Template",
    },
    "dog-walk-map": {
      name: "Map of Neighborhood Dog Walking Routes and Pet-Friendly Parks",
      linkContent: "Open Map",
    },
  },
  writingAndSpeaking: {
    "typescript-visit-log": {
      name: "Article: Modeling Pending and Completed Cat Feeding Logs in TypeScript",
      linkContent: "Read article",
    },
    "react-care-checklist": {
      name: "Talk: Building a Shared Pet Care Checklist with React",
      linkContent: "View slides",
    },
    patent: {
      name: "Patent: Noble Cat Food • Guifen Grain-Free Cat Food with Lysozyme",
    },
  },
  skills: {
    "cat-feeding": {
      name: "Feeding",
    },
    "dog-walking": {
      name: "Walking",
    },
    photography: {
      name: "Photos",
    },
    play: {
      name: "Playtime",
    },
    writing: {
      name: "Writing",
    },
    travel: {
      name: "Travel",
    },
    litter: {
      name: "Litter",
    },
    cleaning: {
      name: "Cleaning",
    },
  },
  others: {
    exhibition: {
      name: "Exhibition: USHOWART Cats, a charity art show promoting responsible pet care",
      linkContent: "Tianshan, Changning",
    },
    "adoption-day": {
      name: "Volunteering: Photographed cats at a community adoption event and wrote profiles about their personalities and routines.",
    },
    "photo-journal": {
      name: "Photography: Cats on Windowsills",
      linkContent: "View Album",
    },
    workshop: {
      name: "Community event: I led a workshop for first-time cat owners on how to prepare for a new cat at home.",
      linkContent: "View Checklist",
    },
    summary: {
      name: "Summary: I plan visits around each cat's routine and preferences. When something seems unusual, I note what happened and when, then contact the owner promptly.",
    },
  },
};
