export type Product = {
  id: string
  name: string
  description: string
  price: number
  score: number
  image: string
  detail: string
  tag: string
  category: 'Atmosphere' | 'Weather' | 'Desk' | 'Gifting' | 'Companions'
}

export const products: Product[] = [
  { id: 'silence', name: 'Bottled Silence', description: 'Silence, now available in a bottle.', price: 999, score: 98, image: 'images/01_Bottled_Silence.jpg', detail: 'A hand-finished vessel for the quiet you already had. Comes empty, as nature intended. Please do not open near loud people.', tag: 'THE QUIET COLLECTION', category: 'Atmosphere' },
  { id: 'umbrella', name: 'Invisible Umbrella', description: 'Protection from absolutely nothing.', price: 1499, score: 100, image: 'images/02_Invisible_Umbrella.jpg', detail: 'An exercise in optimistic engineering. The handle is real. The canopy is a matter of perspective. Rain has not been consulted.', tag: 'WEATHER ADJACENT', category: 'Weather' },
  { id: 'air', name: 'Premium Air', description: 'The same air. A better experience.', price: 2499, score: 91, image: 'images/03_Premium_Air.jpg', detail: 'A carefully selected sample of the atmosphere you were already breathing, now presented in an unnecessarily elegant bottle.', tag: 'ATMOSPHERIC LUXURY', category: 'Atmosphere' },
  { id: 'notebook', name: 'Unfinished Notebook', description: 'Your ideas are incomplete. So is our product.', price: 799, score: 84, image: 'images/04_Unfinished_Notebook.jpg', detail: 'Every page is an invitation to finish something. No pages are provided with anything written on them. We believe in you. Sort of.', tag: 'POTENTIAL, UNBOUND', category: 'Desk' },
  { id: 'nothing', name: 'Nothing Box', description: 'The perfect gift for someone who has everything.', price: 1199, score: 97, image: 'images/05_Nothing_Box.jpg', detail: 'A premium box containing exactly what the label promises. The unboxing experience is brief, but emotionally complex.', tag: 'GIFTING NOTHING', category: 'Gifting' },
  { id: 'rock', name: 'Emotional Support Rock', description: "It won't judge you. It won't help either.", price: 599, score: 76, image: 'images/06_Emotional_Support_Rock.jpg', detail: 'A quiet companion with a long history of not making things about itself. No charging cable. No advice. One rock.', tag: 'GROUNDED SUPPORT', category: 'Companions' },
  { id: 'watering-can', name: 'The Last Drop', description: 'Watering plants. Ideally, with less purpose.', price: 1899, score: 89, image: 'images/can.jpg', detail: 'A cheerful blue watering vessel for carefully cultivated indoor droughts. The shower head points nowhere in particular.', tag: 'HORTICULTURAL THEATER', category: 'Atmosphere' },
  { id: 'spoon', name: 'Spoon of Contemplation', description: 'For thoughts too heavy to stir.', price: 699, score: 93, image: 'images/spoon.jpg', detail: 'One polished spoon, removed entirely from the breakfast cycle. Recommended for staring at, not stirring with.', tag: 'TABLESIDE NONSENSE', category: 'Desk' },
  { id: 'dual-drivers', name: 'The Uncommitted Pair', description: 'Two screwdrivers. No unanimous decision.', price: 1299, score: 95, image: 'images/scew driver.jpg', detail: 'A matching pair of pink-handled tools with individual opinions on fastening. Loose screws are included in spirit.', tag: 'COMPANION HARDWARE', category: 'Desk' },
  { id: 'sakura', name: 'Useless Sakura', description: 'Those who know, know — Naruto fans will understand.', price: 899, score: 92, image: 'images/sakura.jpg', detail: 'A cheerful illustrated moment to admire when your desk needs a little spring. It does not water plants or improve productivity.', tag: 'PETAL-COLOURED PAUSE', category: 'Companions' },
]

export const price = (amount: number) => `₹${new Intl.NumberFormat('en-IN').format(amount)}`
