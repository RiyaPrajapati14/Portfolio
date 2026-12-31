export const profile = {
  github: 'https://github.com/RiyaPrajapati14',
  linkedin: 'https://www.linkedin.com/in/riya-prajapati-4babab379/',
  email: 'riyamojidra0101@gmail.com',
}

export const projects = [
  {
    name: 'EverAura Creations',
    repo: 'EverAura-Creations',
    category: 'Full-stack web',
    tools: ['React', 'Express', 'MongoDB'],
    summary: 'A storefront for browsing handmade gifts and commissioning custom digital work.',
    detail: 'The React storefront separates handmade products and digital services into interactive galleries. Customers can share reference files for custom requests through an Express upload endpoint.',
    art: 'gifts',
  },
  {
    name: 'PropValue',
    repo: 'PropValue',
    category: 'Machine learning',
    tools: ['Python', 'XGBoost', 'JavaScript'],
    summary: 'An interactive home price simulator for Indian cities, built with synthetic housing data.',
    detail: 'Change the neighborhood, floor, or amenities and the estimate updates in the browser. The app runs an exported XGBoost model locally and keeps comparable sales in a separate view so visitors can distinguish simulated prices from their own records.',
    art: 'home',
  },
  {
    name: 'FinFlow',
    repo: 'Personal-Expense-Tracker',
    category: 'Full-stack web',
    tools: ['Node.js', 'Express', 'MongoDB'],
    summary: 'A personal finance dashboard for tracking transactions and comparing monthly spending by category.',
    detail: 'Search and filter transactions, then explore how each category contributes to the total with Chart.js. The Express backend can also save transactions to a local JSON file when MongoDB is unavailable.',
    art: 'finance',
  },
  {
    name: 'Aura ATS',
    repo: 'ATSProject',
    category: 'AI application',
    tools: ['FastAPI', 'Streamlit', 'SQLite'],
    summary: 'A résumé review tool that compares a PDF or Word document with a job description.',
    detail: 'The app extracts text from the résumé and uses an AI model to identify missing skills and suggest edits. A Streamlit interface connects to a FastAPI service, with previous reviews saved in SQLite.',
    art: 'aura',
  },
  {
    name: 'LongDriveGo',
    repo: 'Long_Drive_GO',
    category: 'Full-stack web',
    tools: ['Django', 'PostgreSQL', 'Tailwind CSS'],
    summary: 'A car rental platform that connects reservations to vehicle pickups and returns.',
    detail: 'The Django project separates customer bookings, staff handovers, and fleet administration. It models rental hubs, vehicle specifications, pricing and inspection records across the rental process.',
    art: 'drive',
  },
  {
    name: 'GainzFit',
    repo: 'GainzFit',
    category: 'Full-stack web',
    tools: ['Python', 'Django', 'SQLite'],
    summary: 'A gym website where members can request tours, compare plans and find a trainer.',
    detail: 'Members can sign in to follow their requests in a personal dashboard. Staff use Django admin to manage programs, trainer profiles, and incoming enquiries.',
    art: 'gym',
  },
  {
    name: 'Titanic Survival Model',
    repo: 'TitanicModelTraining',
    category: 'Machine learning',
    tools: ['Python', 'pandas', 'scikit-learn'],
    summary: 'A classification study exploring survival in the Titanic passenger dataset.',
    detail: 'The training script fills missing values, encodes categories, and splits passenger records into training and test sets. A confusion matrix shows which outcomes the logistic regression model misclassifies.',
    art: 'ship',
  },
] as const

export type Project = (typeof projects)[number]