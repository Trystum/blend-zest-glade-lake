export type Creature = {
  name: string;
  note: string;
};

export type Exhibit = {
  id: string;
  index: string;
  title: string;
  realm: string;
  image: string;
  alt: string;
  lede: string;
  body: string;
  life: Creature[];
};

export const exhibits: Exhibit[] = [
  {
    id: "stone-and-sand",
    index: "01",
    title: "Stone & Sand",
    realm: "Deserts",
    image: "/media/desert.jpg",
    alt: "Desert bighorn sheep on a sandstone ridge in warm evening light",
    lede: "Deserts are not empty rooms.",
    body: "The Sonoran slope outside the glass, and the Sahara on the far side of the same idea: heat, rock, and the animals that learned both. Bighorn still use the mountains behind Rancho Mirage. A fennec never will. The gallery is about that distance, and about water, when you can find it.",
    life: [
      {
        name: "Desert bighorn",
        note: "Native to these mountains. The herd reads rock the way the building hopes to.",
      },
      {
        name: "Fennec fox",
        note: "Sahara. The ears are radiators. Nothing about it belongs in the Coachella Valley, which is the point of a global room.",
      },
      {
        name: "Gila monster",
        note: "One of two venomous lizards in North America. Slow, beaded, and in no hurry to be seen.",
      },
    ],
  },
  {
    id: "open-grass",
    index: "02",
    title: "Open Grass",
    realm: "Grasslands",
    image: "/media/savanna.jpg",
    alt: "A lioness in profile on a rise above golden grass",
    lede: "From far away, grass is one color.",
    body: "Up close it is a hunt. The lioness on the rise is the profile on the museum’s mark for a reason: patience, and the work done low. Zebras turn a herd into weather. A secretary bird walks what other raptors only fly over.",
    life: [
      {
        name: "Lioness",
        note: "The hunt is usually hers. The mark on the logo is this profile, not a mascot.",
      },
      {
        name: "Plains zebra",
        note: "Stripes do less hiding than confusing, and only once the herd is moving.",
      },
      {
        name: "Secretary bird",
        note: "A raptor that walks, and stamps. The grassland’s answer to a bird of prey.",
      },
    ],
  },
  {
    id: "living-water",
    index: "03",
    title: "Living Water",
    realm: "Reefs & rivers",
    image: "/media/reef.jpg",
    alt: "A sea turtle above a coral reef, seen through gallery glass",
    lede: "The room stays dark so the water can be the light.",
    body: "Reef, river mouth, and open coast. A turtle that has been crossing the same current longer than this building will stand. Anemonefish in a house that stings everything else. The floor is stone. The far wall is not.",
    life: [
      {
        name: "Green sea turtle",
        note: "A long life, a long route, and a shell people mistake for scenery.",
      },
      {
        name: "Anemonefish",
        note: "The anemone is the house. It stings the neighbors and not the tenant.",
      },
      {
        name: "Manta ray",
        note: "A wing in open water. No hunt you can watch the way you watch a cat.",
      },
    ],
  },
  {
    id: "green-dark",
    index: "04",
    title: "The Green Dark",
    realm: "Forests",
    image: "/media/forest.jpg",
    alt: "Scarlet macaw in a misted rainforest canopy",
    lede: "Most of a forest is above your head.",
    body: "Canopy, mist, and the animals that treat the ground as a rumor. A macaw loud enough to be a color. An okapi that looks borrowed from two other species and belongs to neither. A jaguar — not the lion. Forest, water, and a shorter memory of open country.",
    life: [
      {
        name: "Scarlet macaw",
        note: "Color as a fact, not a decoration. Pairs stay louder than the canopy.",
      },
      {
        name: "Okapi",
        note: "A forest giraffe. The stripes are on the legs, and the rest of it refuses the comparison.",
      },
      {
        name: "Jaguar",
        note: "The other cat. It wants river and cover, not the rise the lioness uses.",
      },
    ],
  },
  {
    id: "the-lab",
    index: "05",
    title: "The Lab",
    realm: "Conservation",
    image: "/media/lab.jpg",
    alt: "A quiet conservation laboratory with oak, glass cases, and a microscope",
    lede: "A name is a kind of care.",
    body: "The conservation lab sits in the plan of the museum, not behind a staff door. This is where a visitor sees how a thing is kept: a specimen, a range, a date, a spelling. The point is not the cabinet. The point is that looking continues after the gallery.",
    life: [
      {
        name: "California condor",
        note: "A bird of this state that nearly ended. The lab’s job is the return, told without a mascot.",
      },
      {
        name: "Desert tortoise",
        note: "Lives in the ground around this valley. Long-lived, and easy to drive past.",
      },
      {
        name: "Monarch",
        note: "A migration you can draw. The lab is where a route becomes a record.",
      },
    ],
  },
];

export const facts = [
  { value: "21,967", label: "Square feet, one story" },
  { value: "6.78", label: "Acres at the corner" },
  { value: "89", label: "Spaces in the main lot" },
  { value: "2027", label: "Anticipated opening" },
] as const;

/** Public program from the approved project description. */
export const plan = {
  rooms: [
    "Lobby",
    "Coffee shop",
    "Gift shop",
    "Offices",
    "Storage",
    "Restrooms",
  ],
  grounds: [
    "Outdoor plaza with a fountain",
    "Main parking lot",
    "Overflow lot, entered from Mirage Cove Drive",
    "Bus drop-off in front of the building",
  ],
  arrival:
    "A bus drop-off sits in front of the building. The overflow lot, with its own drive off Mirage Cove Drive, is for buses, special events, and groups.",
  displays:
    "Interactive exhibits, virtual habitats, conservation labs, and live educational events. Display areas show animals, birds, reptiles, flora, and fauna in their natural environment.",
} as const;
