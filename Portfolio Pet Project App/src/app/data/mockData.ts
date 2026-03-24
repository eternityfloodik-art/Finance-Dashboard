export const AVATAR_URL = "https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0JTIwaGVhZHNob3R8ZW58MXx8fHwxNzc0Mjg4OTg1fDA&ixlib=rb-4.1.0&q=80&w=400";

export const GOAL_IMAGES = {
  vacation: "https://images.unsplash.com/photo-1726159369203-17c9b443fb9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwdmFjYXRpb24lMjB0cmF2ZWx8ZW58MXx8fHwxNzc0MjU4MDg2fDA&ixlib=rb-4.1.0&q=80&w=400",
  laptop: "https://images.unsplash.com/photo-1629317480872-45e07211ffd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlciUyMGhvbWUlMjBvZmZpY2UlMjBkZXNrfGVufDF8fHx8MTc3NDM0NzYzMXww&ixlib=rb-4.1.0&q=80&w=400",
  car: "https://images.unsplash.com/photo-1765785900629-3ba71564c9af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYXIlMjBleHRlcmlvciUyMGx1eHVyeXxlbnwxfHx8fDE3NzQzNDc2MzF8MA&ixlib=rb-4.1.0&q=80&w=400",
};

export type Category =
  | "Housing"
  | "Food & Dining"
  | "Transport"
  | "Entertainment"
  | "Shopping"
  | "Healthcare"
  | "Utilities"
  | "Income"
  | "Freelance"
  | "Investment";

export interface Transaction {
  id: string;
  title: string;
  category: Category;
  amount: number;
  date: string;
  type: "income" | "expense";
  icon: string;
}

export const transactions: Transaction[] = [
  { id: "1", title: "Monthly Salary", category: "Income", amount: 5800, date: "2026-03-01", type: "income", icon: "💼" },
  { id: "2", title: "Freelance Design Work", category: "Freelance", amount: 1200, date: "2026-03-03", type: "income", icon: "🎨" },
  { id: "3", title: "Apartment Rent", category: "Housing", amount: -1500, date: "2026-03-02", type: "expense", icon: "🏠" },
  { id: "4", title: "Whole Foods Market", category: "Food & Dining", amount: -87.40, date: "2026-03-04", type: "expense", icon: "🛒" },
  { id: "5", title: "Netflix Subscription", category: "Entertainment", amount: -15.99, date: "2026-03-05", type: "expense", icon: "🎬" },
  { id: "6", title: "Uber Ride", category: "Transport", amount: -23.50, date: "2026-03-06", type: "expense", icon: "🚗" },
  { id: "7", title: "Starbucks Coffee", category: "Food & Dining", amount: -6.75, date: "2026-03-07", type: "expense", icon: "☕" },
  { id: "8", title: "Gym Membership", category: "Healthcare", amount: -49.99, date: "2026-03-08", type: "expense", icon: "💪" },
  { id: "9", title: "Electric Bill", category: "Utilities", amount: -112.00, date: "2026-03-09", type: "expense", icon: "⚡" },
  { id: "10", title: "Amazon Shopping", category: "Shopping", amount: -154.32, date: "2026-03-10", type: "expense", icon: "📦" },
  { id: "11", title: "Restaurant Dinner", category: "Food & Dining", amount: -65.20, date: "2026-03-11", type: "expense", icon: "🍽️" },
  { id: "12", title: "Stock Dividend", category: "Investment", amount: 180.00, date: "2026-03-12", type: "income", icon: "📈" },
  { id: "13", title: "Gas Station", category: "Transport", amount: -58.00, date: "2026-03-13", type: "expense", icon: "⛽" },
  { id: "14", title: "Pharmacy", category: "Healthcare", amount: -34.80, date: "2026-03-14", type: "expense", icon: "💊" },
  { id: "15", title: "Spotify Premium", category: "Entertainment", amount: -9.99, date: "2026-03-15", type: "expense", icon: "🎵" },
  { id: "16", title: "Internet Bill", category: "Utilities", amount: -79.99, date: "2026-03-16", type: "expense", icon: "🌐" },
  { id: "17", title: "Freelance Photo Edit", category: "Freelance", amount: 400, date: "2026-03-17", type: "income", icon: "📷" },
  { id: "18", title: "Clothing Store", category: "Shopping", amount: -210.50, date: "2026-03-18", type: "expense", icon: "👕" },
  { id: "19", title: "Metro Card", category: "Transport", amount: -33.00, date: "2026-03-19", type: "expense", icon: "🚇" },
  { id: "20", title: "Movie Tickets", category: "Entertainment", amount: -28.00, date: "2026-03-20", type: "expense", icon: "🎟️" },
];

export const spendingTrend = [
  { month: "Oct", income: 6400, expenses: 4200 },
  { month: "Nov", income: 6100, expenses: 3900 },
  { month: "Dec", income: 7800, expenses: 5100 },
  { month: "Jan", income: 6200, expenses: 4400 },
  { month: "Feb", income: 6500, expenses: 3600 },
  { month: "Mar", income: 7580, expenses: 2569 },
];

export const categorySpending = [
  { name: "Housing", value: 1500, color: "#6366f1" },
  { name: "Food & Dining", value: 159.35, color: "#f59e0b" },
  { name: "Transport", value: 114.5, color: "#10b981" },
  { name: "Entertainment", value: 53.98, color: "#ec4899" },
  { name: "Shopping", value: 364.82, color: "#3b82f6" },
  { name: "Healthcare", value: 84.79, color: "#14b8a6" },
  { name: "Utilities", value: 191.99, color: "#8b5cf6" },
];

export interface Budget {
  id: string;
  category: Category;
  spent: number;
  limit: number;
  color: string;
  icon: string;
}

export const budgets: Budget[] = [
  { id: "1", category: "Housing", spent: 1500, limit: 1800, color: "#6366f1", icon: "🏠" },
  { id: "2", category: "Food & Dining", spent: 159.35, limit: 400, color: "#f59e0b", icon: "🍽️" },
  { id: "3", category: "Transport", spent: 114.5, limit: 250, color: "#10b981", icon: "🚗" },
  { id: "4", category: "Entertainment", spent: 53.98, limit: 150, color: "#ec4899", icon: "🎬" },
  { id: "5", category: "Shopping", spent: 364.82, limit: 300, color: "#3b82f6", icon: "🛍️" },
  { id: "6", category: "Healthcare", spent: 84.79, limit: 200, color: "#14b8a6", icon: "💊" },
  { id: "7", category: "Utilities", spent: 191.99, limit: 220, color: "#8b5cf6", icon: "⚡" },
];

export interface Goal {
  id: string;
  title: string;
  description: string;
  current: number;
  target: number;
  deadline: string;
  color: string;
  image: string;
  monthlyContribution: number;
}

export const goals: Goal[] = [
  {
    id: "1",
    title: "Emergency Fund",
    description: "6-month safety net for unexpected expenses",
    current: 8200,
    target: 10000,
    deadline: "2026-06-30",
    color: "#10b981",
    image: "",
    monthlyContribution: 300,
  },
  {
    id: "2",
    title: "Dream Vacation",
    description: "Bali & Thailand trip for 2 weeks",
    current: 1450,
    target: 3500,
    deadline: "2026-12-01",
    color: "#f59e0b",
    image: GOAL_IMAGES.vacation,
    monthlyContribution: 250,
  },
  {
    id: "3",
    title: "New MacBook Pro",
    description: "Upgrade my design workstation",
    current: 780,
    target: 2500,
    deadline: "2026-09-15",
    color: "#6366f1",
    image: GOAL_IMAGES.laptop,
    monthlyContribution: 200,
  },
  {
    id: "4",
    title: "Car Down Payment",
    description: "20% down for a reliable vehicle",
    current: 5400,
    target: 15000,
    deadline: "2027-06-30",
    color: "#3b82f6",
    image: GOAL_IMAGES.car,
    monthlyContribution: 500,
  },
];
