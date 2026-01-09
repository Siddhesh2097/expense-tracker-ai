# Expense Tracker - Personal Finance Manager

A modern, professional expense tracking web application built with Next.js 14, TypeScript, and Tailwind CSS. Track your expenses, analyze spending patterns, and manage your personal finances with ease.

## Features

### Core Functionality
- **Add Expenses**: Create new expense entries with date, amount, category, and description
- **View & Manage**: Browse all expenses in an organized, sortable list
- **Edit & Delete**: Modify or remove expenses as needed
- **Search & Filter**: Find expenses by keyword, date range, or category
- **Export Data**: Download expenses as CSV for external analysis

### Dashboard & Analytics
- **Summary Cards**: View total spending, monthly spending, and top spending categories
- **Category Breakdown**: Visual bar chart showing spending by category
- **Pie Chart**: Distribution of expenses across categories
- **Quick Stats**: Total expenses count, categories used, and average expense amount
- **Recent Expenses**: Quick view of your latest transactions

### Categories
- Food 🍔
- Transportation 🚗
- Entertainment 🎬
- Shopping 🛍️
- Bills 💰
- Other 📌

### Technical Features
- **Form Validation**: Client-side validation with helpful error messages
- **Data Persistence**: LocalStorage for demo purposes (data persists in browser)
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark Mode Support**: Automatic theme detection based on system preferences
- **Type Safety**: Full TypeScript implementation for better code quality
- **Modern UI**: Clean, professional interface with smooth transitions

## Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd expense-tracker-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
# Create production build
npm run build

# Start production server
npm start
```

## Usage Guide

### Adding an Expense

1. Click "Add Expense" in the navigation or on the dashboard
2. Fill in the required fields:
   - **Date**: Select the expense date (defaults to today)
   - **Amount**: Enter the expense amount in dollars (e.g., 45.99)
   - **Category**: Choose the appropriate category
   - **Description**: Add a brief description (3-200 characters)
3. Click "Add Expense" to save
4. You'll be redirected to the dashboard upon success

### Viewing Expenses

1. Navigate to "Expenses" in the main menu
2. Browse all your expenses in chronological order
3. Use the filter options to narrow down results:
   - **Search**: Find expenses by description or category
   - **Category Filter**: Show only specific categories
   - **Date Range**: Filter by start and end dates
4. View the total count and amount of filtered expenses

### Editing an Expense

1. Go to the Expenses page
2. Click the "Edit" button on any expense
3. Modify the fields in the modal dialog
4. Click "Save Changes" to update

### Deleting an Expense

1. Go to the Expenses page
2. Click the "Delete" button on any expense
3. Confirm the deletion in the modal dialog
4. The expense will be permanently removed

### Exporting Data

1. Go to the Expenses page
2. Apply any filters you want (optional)
3. Click "Export to CSV" button
4. A CSV file will be downloaded with your filtered expenses
5. Open in Excel, Google Sheets, or any spreadsheet application

## Project Structure

```
expense-tracker-ai/
├── app/                      # Next.js app directory
│   ├── add-expense/         # Add expense page
│   ├── expenses/            # Expenses list page
│   ├── page.tsx             # Dashboard (home page)
│   ├── layout.tsx           # Root layout
│   └── globals.css          # Global styles
├── components/              # Reusable React components
│   ├── Button.tsx           # Button component
│   ├── Card.tsx             # Card container
│   ├── CategoryChart.tsx    # Bar chart for categories
│   ├── EmptyState.tsx       # Empty state display
│   ├── Input.tsx            # Form input
│   ├── LoadingSpinner.tsx   # Loading indicator
│   ├── Modal.tsx            # Modal dialog
│   ├── Navigation.tsx       # Main navigation
│   ├── PieChart.tsx         # Pie chart for distribution
│   ├── Select.tsx           # Dropdown select
│   └── SummaryCard.tsx      # Dashboard summary cards
├── types/                   # TypeScript type definitions
│   └── index.ts             # Core types and interfaces
├── utils/                   # Utility functions
│   ├── dateHelpers.ts       # Date manipulation functions
│   ├── expenseCalculations.ts # Analytics calculations
│   ├── formatters.ts        # Currency and date formatters
│   └── localStorage.ts      # LocalStorage operations
├── public/                  # Static assets
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Project dependencies
```

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks (useState, useEffect)
- **Data Storage**: Browser LocalStorage
- **Icons**: Unicode Emojis
- **Build Tool**: Turbopack (Next.js default)

## Key Design Decisions

1. **LocalStorage for Data Persistence**: For this demo, we use browser LocalStorage. In production, you'd integrate with a backend API and database.

2. **Client-Side Rendering**: All pages use 'use client' directive for interactive features and localStorage access.

3. **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities (sm:, md:, lg:, xl:).

4. **Type Safety**: Comprehensive TypeScript types ensure data consistency and reduce runtime errors.

5. **Component Modularity**: Reusable components promote code reuse and maintainability.

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

## Data Storage

The application stores all expense data in your browser's LocalStorage. This means:
- Data persists across sessions
- Data is stored only on your device
- Clearing browser data will delete all expenses
- Data is not synced across devices

## Future Enhancements

Potential features for future versions:
- User authentication and cloud storage
- Budget setting and tracking
- Recurring expenses
- Multiple currency support
- Advanced analytics and reports
- Receipt photo uploads
- Mobile app versions
- Data import from bank statements
- Spending alerts and notifications

## Troubleshooting

### Port Already in Use
If port 3000 is already in use, you can specify a different port:
```bash
PORT=3001 npm run dev
```

### Build Errors
If you encounter build errors, try:
```bash
rm -rf .next node_modules
npm install
npm run dev
```

### Data Not Persisting
- Ensure you're not in private/incognito mode
- Check that LocalStorage is enabled in your browser
- Verify you're not exceeding LocalStorage quota (usually 5-10MB)

## License

This project is open source and available for personal and commercial use.

## Support

For issues, questions, or feature requests, please refer to the project documentation or contact the development team.

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
