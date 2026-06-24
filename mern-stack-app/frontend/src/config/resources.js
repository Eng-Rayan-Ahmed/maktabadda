// Central registry describing every "drawer" of the catalog.
// Each entry drives the generic ResourcePage: list columns, the edit-card
// fields, which related drawers to populate, and validation hints that
// mirror the Joi schemas on the backend.

export const resources = {
  locations: {
    key: "locations",
    endpoint: "locations",
    label: "Locations",
    singular: "Location",
    icon: "MapPin",
    accent: "forest",
    description: "Towns, campuses or buildings that house your libraries.",
    searchFields: ["name", "description"],
    populate: [],
    columns: [
      { key: "name", label: "Name" },
      { key: "description", label: "Description", muted: true },
    ],
    fields: [
      { name: "name", label: "Location name", type: "text", required: true, placeholder: "e.g. Hargeisa Campus" },
      { name: "description", label: "Description", type: "textarea", placeholder: "Optional notes about this location" },
    ],
  },

  libraries: {
    key: "libraries",
    endpoint: "libraries",
    label: "Libraries",
    singular: "Library",
    icon: "Library",
    accent: "forest",
    description: "Individual library halls, each tied to one location.",
    searchFields: ["name"],
    populate: "location",
    columns: [
      { key: "name", label: "Name" },
      { key: "location", label: "Location", ref: "location", refLabel: "name" },
      { key: "description", label: "Description", muted: true },
    ],
    fields: [
      { name: "name", label: "Library name", type: "text", required: true, placeholder: "e.g. Central Reading Hall" },
      { name: "location", label: "Location", type: "select", required: true, refResource: "locations", refLabel: "name" },
      { name: "description", label: "Description", type: "textarea" },
    ],
  },

  cabinets: {
    key: "cabinets",
    endpoint: "cabinets",
    label: "Cabinets",
    singular: "Cabinet",
    icon: "Archive",
    accent: "forest",
    description: "Cabinets standing inside a library, holding several shelves.",
    searchFields: ["name"],
    populate: "library",
    columns: [
      { key: "name", label: "Name" },
      { key: "library", label: "Library", ref: "library", refLabel: "name" },
      { key: "numberOfShelves", label: "Shelves", align: "right" },
    ],
    fields: [
      { name: "name", label: "Cabinet name", type: "text", required: true, placeholder: "e.g. A1" },
      { name: "library", label: "Library", type: "select", required: true, refResource: "libraries", refLabel: "name" },
      { name: "numberOfShelves", label: "Number of shelves", type: "number", min: 0, placeholder: "0" },
    ],
  },

  shelves: {
    key: "shelves",
    endpoint: "shelves",
    label: "Shelves",
    singular: "Shelf",
    icon: "Rows3",
    accent: "forest",
    description: "Numbered shelves inside a cabinet.",
    searchFields: ["label"],
    populate: [{ path: "cabinet", populate: { path: "library" } }],
    columns: [
      { key: "shelfNumber", label: "Shelf #", mono: true },
      { key: "cabinet", label: "Cabinet", ref: "cabinet", refLabel: "name" },
      { key: "label", label: "Label", muted: true },
    ],
    fields: [
      { name: "cabinet", label: "Cabinet", type: "select", required: true, refResource: "cabinets", refLabel: "name" },
      { name: "shelfNumber", label: "Shelf number", type: "number", required: true, min: 1, placeholder: "1" },
      { name: "label", label: "Label", type: "text", placeholder: "Optional label, e.g. Fiqh — Vol I-V" },
    ],
  },

  categories: {
    key: "categories",
    endpoint: "categories",
    label: "Categories",
    singular: "Category",
    icon: "Tags",
    accent: "maroon",
    description: "Subject classifications used to organise books.",
    searchFields: ["name", "description"],
    populate: [],
    columns: [
      { key: "name", label: "Name" },
      { key: "description", label: "Description", muted: true },
    ],
    fields: [
      { name: "name", label: "Category name", type: "text", required: true, placeholder: "e.g. Tafsir" },
      { name: "description", label: "Description", type: "textarea" },
    ],
  },

  books: {
    key: "books",
    endpoint: "books",
    label: "Books",
    singular: "Book",
    icon: "BookOpen",
    accent: "maroon",
    description: "The titles in your catalog, classified by category.",
    searchFields: ["title", "author"],
    populate: "category",
    columns: [
      { key: "title", label: "Title" },
      { key: "author", label: "Author", muted: true },
      { key: "category", label: "Category", ref: "category", refLabel: "name" },
      { key: "type", label: "Type", badge: true },
      { key: "totalVolumes", label: "Volumes", align: "right" },
    ],
    fields: [
      { name: "title", label: "Title", type: "text", required: true, placeholder: "e.g. Sahih al-Bukhari" },
      { name: "author", label: "Author", type: "text", required: true, placeholder: "e.g. Imam al-Bukhari" },
      { name: "category", label: "Category", type: "select", required: true, refResource: "categories", refLabel: "name" },
      { name: "type", label: "Type", type: "select", required: true, options: ["Matn", "Mujallad"] },
      { name: "totalVolumes", label: "Total volumes", type: "number", min: 1, placeholder: "1" },
    ],
  },

  volumes: {
    key: "volumes",
    endpoint: "volumes",
    label: "Volumes",
    singular: "Volume",
    icon: "BookCopy",
    accent: "maroon",
    description: "Individual volumes that belong to a book.",
    searchFields: ["title"],
    populate: "book",
    columns: [
      { key: "book", label: "Book", ref: "book", refLabel: "title" },
      { key: "volumeNumber", label: "Vol #", mono: true },
      { key: "title", label: "Title", muted: true },
    ],
    fields: [
      { name: "book", label: "Book", type: "select", required: true, refResource: "books", refLabel: "title" },
      { name: "volumeNumber", label: "Volume number", type: "number", required: true, min: 1, placeholder: "1" },
      { name: "title", label: "Volume title", type: "text", placeholder: "Optional title for this volume" },
    ],
  },

  "book-placements": {
    key: "book-placements",
    endpoint: "book-placements",
    label: "Placements",
    singular: "Placement",
    icon: "MapPinned",
    accent: "brass",
    description: "Where a specific volume physically sits — location → library → cabinet → shelf.",
    searchFields: ["notes"],
    populate: ["book", "volume", "location", "library", "cabinet", "shelf"],
    columns: [
      { key: "book", label: "Book", ref: "book", refLabel: "title" },
      { key: "volume", label: "Vol #", ref: "volume", refLabel: "volumeNumber" },
      { key: "library", label: "Library", ref: "library", refLabel: "name" },
      { key: "cabinet", label: "Cabinet", ref: "cabinet", refLabel: "name" },
      { key: "shelf", label: "Shelf", ref: "shelf", refLabel: "shelfNumber" },
    ],
    fields: [
      { name: "book", label: "Book", type: "select", required: true, refResource: "books", refLabel: "title" },
      { name: "volume", label: "Volume", type: "select", required: true, refResource: "volumes", refLabel: "volumeNumber", dependsOn: "book", dependsOnField: "book" },
      { name: "location", label: "Location", type: "select", required: true, refResource: "locations", refLabel: "name" },
      { name: "library", label: "Library", type: "select", required: true, refResource: "libraries", refLabel: "name", dependsOn: "location", dependsOnField: "location" },
      { name: "cabinet", label: "Cabinet", type: "select", required: true, refResource: "cabinets", refLabel: "name", dependsOn: "library", dependsOnField: "library" },
      { name: "shelf", label: "Shelf", type: "select", required: true, refResource: "shelves", refLabel: "shelfNumber", dependsOn: "cabinet", dependsOnField: "cabinet" },
      { name: "notes", label: "Notes", type: "textarea", placeholder: "Optional notes" },
    ],
  },

  users: {
    key: "users",
    endpoint: "users",
    label: "Users",
    singular: "User",
    icon: "Users",
    accent: "ink",
    description: "Librarians and administrators with access to the catalog.",
    searchFields: ["name", "email"],
    populate: [],
    columns: [
      { key: "name", label: "Name" },
      { key: "email", label: "Email", mono: true },
      { key: "role", label: "Role", badge: true },
    ],
    fields: [
      { name: "name", label: "Full name", type: "text", required: true, placeholder: "e.g. Khadija Ahmed" },
      { name: "email", label: "Email", type: "email", required: true, placeholder: "name@maktabadda.so" },
      { name: "password", label: "Password", type: "password", required: true, placeholder: "Min. 6 characters", hideOnUpdateOptional: true },
      { name: "role", label: "Role", type: "select", required: true, options: ["Entry", "Admin"] },
    ],
  },
};

export const resourceOrder = [
  "locations",
  "libraries",
  "cabinets",
  "shelves",
  "categories",
  "books",
  "volumes",
  "book-placements",
  "users",
];
