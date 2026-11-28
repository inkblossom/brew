export interface Tea {
  id: string
  name: string
  scientificName: string
  origin: string
  category: string
  description: string
  flavorProfile: string[]
  blurb: string
  brewing: {
    temperature: number // °C
    teaAmount: number // grams
    waterAmount: number // mL
    steepingTime: number // seconds
    infusions?: string
  }
  colors: { liquid: string; accent: string }
}

export const TEAS: Tea[] = [
  {
    id: "green",
    name: "Green Tea",
    scientificName: "Camellia sinensis",
    origin: "China, with a long history of cultivation across East Asia.",
    category: "Green",
    description:
      "Tea made from leaves that undergo minimal oxidation, helping preserve their characteristic green color.",
    flavorProfile: ["Grassy", "Vegetal", "Fresh", "Lightly sweet"],
    blurb: "Fresh, grassy and bright.",
    brewing: { temperature: 80, teaAmount: 2, waterAmount: 200, steepingTime: 120, infusions: "2–3" },
    colors: { liquid: "#b7d36b", accent: "#7da34a" },
  },
  {
    id: "black",
    name: "Black Tea",
    scientificName: "Camellia sinensis",
    origin: "China, now also grown widely in India, Sri Lanka and Kenya.",
    category: "Black",
    description: "Fully oxidized leaves that produce a dark, robust cup.",
    flavorProfile: ["Malty", "Bold", "Brisk", "Slightly fruity"],
    blurb: "Bold, malty and warming.",
    brewing: { temperature: 95, teaAmount: 2, waterAmount: 200, steepingTime: 180, infusions: "1–2" },
    colors: { liquid: "#7a3b1d", accent: "#4a2410" },
  },
  {
    id: "matcha",
    name: "Matcha",
    scientificName: "Camellia sinensis",
    origin: "Japan, made from shade-grown leaves ground into a fine powder.",
    category: "Green",
    description:
      "Powdered green tea whisked into hot water, so the whole leaf is consumed rather than infused.",
    flavorProfile: ["Umami", "Creamy", "Vegetal", "Sweet finish"],
    blurb: "Whisked, creamy and vivid.",
    brewing: { temperature: 75, teaAmount: 2, waterAmount: 70, steepingTime: 30 },
    colors: { liquid: "#6fb33f", accent: "#3f8a2a" },
  },
  {
    id: "oolong",
    name: "Oolong",
    scientificName: "Camellia sinensis",
    origin: "Fujian province in China and the highlands of Taiwan.",
    category: "Oolong",
    description: "Partially oxidized tea that sits between green and black in character.",
    flavorProfile: ["Floral", "Toasty", "Creamy", "Honeyed"],
    blurb: "Floral, toasty and layered.",
    brewing: { temperature: 90, teaAmount: 3, waterAmount: 200, steepingTime: 180, infusions: "4–5" },
    colors: { liquid: "#d99a3d", accent: "#b46f1c" },
  },
  {
    id: "white",
    name: "White Tea",
    scientificName: "Camellia sinensis",
    origin: "Fujian province, China.",
    category: "White",
    description: "Lightly processed buds and young leaves that are simply withered and dried.",
    flavorProfile: ["Delicate", "Soft", "Honey", "Fresh hay"],
    blurb: "Delicate, soft and gently sweet.",
    brewing: { temperature: 85, teaAmount: 2, waterAmount: 200, steepingTime: 240, infusions: "2–3" },
    colors: { liquid: "#ecdca0", accent: "#cdb870" },
  },
  {
    id: "chamomile",
    name: "Chamomile",
    scientificName: "Matricaria chamomilla",
    origin: "Europe and western Asia; now grown worldwide.",
    category: "Herbal",
    description: "A caffeine-free herbal infusion made from dried daisy-like flower heads.",
    flavorProfile: ["Floral", "Apple-like", "Mellow", "Honeyed"],
    blurb: "Mellow, floral and caffeine-free.",
    brewing: { temperature: 95, teaAmount: 2, waterAmount: 200, steepingTime: 300 },
    colors: { liquid: "#f2d24b", accent: "#e8a21c" },
  },
  {
    id: "peppermint",
    name: "Peppermint",
    scientificName: "Mentha × piperita",
    origin: "Europe; a natural hybrid of watermint and spearmint.",
    category: "Herbal",
    description: "A caffeine-free herbal infusion made from dried peppermint leaves.",
    flavorProfile: ["Cooling", "Minty", "Crisp", "Sweet"],
    blurb: "Cool, crisp and refreshing.",
    brewing: { temperature: 95, teaAmount: 2, waterAmount: 200, steepingTime: 300 },
    colors: { liquid: "#8fd6a4", accent: "#3f9e66" },
  },
  {
    id: "rooibos",
    name: "Rooibos",
    scientificName: "Aspalathus linearis",
    origin: "The Cederberg region of South Africa.",
    category: "Herbal",
    description: "A caffeine-free infusion made from the needle-like leaves of a South African shrub.",
    flavorProfile: ["Nutty", "Sweet", "Woody", "Vanilla-like"],
    blurb: "Sweet, nutty and caffeine-free.",
    brewing: { temperature: 100, teaAmount: 2, waterAmount: 200, steepingTime: 300, infusions: "2" },
    colors: { liquid: "#b5502b", accent: "#8a3418" },
  },
]

export const getTea = (id: string) => TEAS.find((t) => t.id === id)

export const formatTime = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`
