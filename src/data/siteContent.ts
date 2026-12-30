export const PAYHIP_CHECKOUT_URL = 'https://payhip.com/b/sUVjg';
export const YOUTUBE_DEMO_URL = 'https://www.youtube.com/watch?v=NNdB8N-ai5w';
export const YOUTUBE_EMBED_URL = 'https://www.youtube-nocookie.com/embed/NNdB8N-ai5w?rel=0';

export const MEDIA = {
  workspacePhoto: '/src/assets/images/mealprep_kitchen_workspace_1798618576950.jpg',
  ingredientsPhoto: '/src/assets/images/prep_ingredients_portioning_1798618577604.jpg',
  commandCenter: '/assets/prepprofit/command-center.png',
  ingredientsLeft: '/assets/prepprofit/ingredients-left.png',
  ingredientsRight: '/assets/prepprofit/ingredients-right.png',
  menuRecipes: '/assets/prepprofit/menu-recipes.png',
  recipeBuilder: '/assets/prepprofit/recipe-builder.png',
  orderRegisterLeft: '/assets/prepprofit/order-register-left.png',
  orderRegisterRight: '/assets/prepprofit/order-register-right.png',
  weeklyOpsProduction: '/assets/prepprofit/weekly-ops-production.png',
  weeklyOpsShopping: '/assets/prepprofit/weekly-ops-shopping.png',
  startHereCurrency: '/assets/prepprofit/start-here-currency.png',
};

export interface PackageComponent {
  index: string;
  label: string;
  title: string;
  description: string;
  roleNote: string;
}

export const PACKAGE_COMPONENTS: PackageComponent[] = [
  {
    index: '01',
    label: 'Core Product',
    title: 'PrepProfit Google Sheets System',
    description:
      'The working 8-tab meal-prep business operating system built in Google Sheets with Google Apps Script workflows — linking ingredients, recipes, menu pricing, customer orders, weekly production, shopping lists and your Command Center.',
    roleNote: 'Requires a Google account & Google Sheets',
  },
  {
    index: '02',
    label: 'Included Guide',
    title: 'Quick-Start Guide (11-Page PDF)',
    description:
      'A practical companion PDF that walks you through initial setup, each worksheet, automatic vs. manual tasks, key financial definitions, safely replacing [DEMO] data and troubleshooting.',
    roleNote: '10 sections · Pages 1–11',
  },
  {
    index: '03',
    label: 'Included Walkthrough',
    title: 'Product Demonstration Video',
    description:
      'A visual walkthrough showing how the worksheets connect and operate in practice inside Google Sheets so you can get oriented quickly.',
    roleNote: 'Watch directly on this page or YouTube',
  },
];

export interface RealScreenshotTab {
  id: string;
  tabLabel: string;
  sheetTitle: string;
  summary: string;
  keyHighlights: string[];
  images: {
    src: string;
    alt: string;
    caption: string;
  }[];
  note: string;
}

export const REAL_SCREENSHOT_TABS: RealScreenshotTab[] = [
  {
    id: 'command-center',
    tabLabel: 'COMMAND CENTER',
    sheetTitle: 'COMMAND CENTER — Weekly Executive Overview',
    summary:
      'Select any planning week Monday to review Portions to Prepare, Projected Sales, Direct Variable Costs, Estimated Contribution, Contribution Margin, Estimated Purchasing Spend, production and shopping previews, charts, low-stock alerts and open balances.',
    keyHighlights: [
      'Weekly planning selector (Monday start date)',
      'Portions, sales, direct variable costs, contribution & purchasing KPIs',
      'Weekly Portions by Delivery Day, Sales vs. Contribution & Best-Selling Meals charts',
      'System Pulse low-stock alerts and Receivables & Cash Collection summary',
    ],
    images: [
      {
        src: MEDIA.commandCenter,
        alt: 'Genuine PrepProfit Weekly Command Center screenshot showing KPIs, production preview, shopping list preview, charts, System Pulse alerts and open receivables with [DEMO] data in AED',
        caption:
          'Genuine COMMAND CENTER screenshot (demonstration data in AED — not a promise of business results).',
      },
    ],
    note: 'Contribution is not net profit because fixed overheads (rent, administration and marketing) are not deducted.',
  },
  {
    id: 'ingredients',
    tabLabel: 'INGREDIENTS',
    sheetTitle: 'INGREDIENTS — Raw Material Catalog & Manual Stock Ledger',
    summary:
      'Maintain every raw ingredient once with unique Ingredient ID (ING-###), supplier, purchase unit, consistent base unit (g, ml or pcs), pack size and pack cost. PrepProfit calculates Cost per Base Unit automatically and flags low-stock items against your Reorder Threshold.',
    keyHighlights: [
      'Active Ingredients count, Low-Stock Alerts & Stock On Hand Value',
      'Pack size in consistent base units (e.g. 1 kg = 1,000 g; 1 L = 1,000 ml)',
      'Formula-calculated Cost per Base Unit (Purchase Pack Cost ÷ Pack Size)',
      'Manual Stock on Hand and Reorder Threshold alerts',
    ],
    images: [
      {
        src: MEDIA.ingredientsLeft,
        alt: 'Genuine PrepProfit INGREDIENTS worksheet screenshot columns A to G showing ING-001 through ING-005 demo records, suppliers, purchase units, base units, pack sizes and pack costs',
        caption: 'Columns A–G: Ingredient IDs, suppliers, base units, pack sizes and supplier pack costs.',
      },
      {
        src: MEDIA.ingredientsRight,
        alt: 'Genuine PrepProfit INGREDIENTS worksheet screenshot columns F to K showing Cost per Base Unit, manual Stock on Hand, Reorder Threshold alerts and Stock On Hand Value',
        caption: 'Columns F–K: Calculated Cost per Base Unit, manual Stock on Hand and Reorder Thresholds.',
      },
    ],
    note: 'Customer orders do not automatically deduct physical stock. Update Stock on Hand manually after physical counts.',
  },
  {
    id: 'menu-recipes',
    tabLabel: 'MENU & RECIPES',
    sheetTitle: 'MENU & RECIPES — Meal Catalog, Unit Costing & Margins',
    summary:
      'Define each meal’s Meal ID, category, batch yield, selling price per portion and non-ingredient direct variable costs (packaging, direct labour and other direct variable costs). Ingredient costs pull automatically from RECIPE BUILDER.',
    keyHighlights: [
      'Active Menu Meals, Avg Selling Price, Avg Contribution & Avg Margin summary row',
      'Combines ingredient, packaging, direct labour & other direct variable costs',
      'Automatic Total Direct Variable Cost, Contribution / Portion and Contribution Margin %',
      'Worked [DEMO] Chicken Bowl example: AED 18.00 price − AED 9.09 direct cost = AED 8.91 (49.5%)',
    ],
    images: [
      {
        src: MEDIA.menuRecipes,
        alt: 'Genuine PrepProfit MENU & RECIPES worksheet screenshot showing MEAL-001 Chicken Bowl and MEAL-002 Protein Snack Box with direct variable costs, contribution per portion and margin percentage',
        caption: 'Genuine MENU & RECIPES screenshot showing pricing, direct variable costs and contribution outputs.',
      },
    ],
    note: 'Shown with [DEMO] sample meals. Contribution measures revenue minus direct variable costs — not net profit.',
  },
  {
    id: 'recipe-builder',
    tabLabel: 'RECIPE BUILDER',
    sheetTitle: 'RECIPE BUILDER — Multi-Ingredient Bill of Materials',
    summary:
      'Link each Meal ID to existing Ingredient IDs via dropdowns and enter batch quantities in each ingredient’s base unit. Ingredient names, base-unit costs, batch costs, recipe yield and per-portion requirements calculate automatically.',
    keyHighlights: [
      'Meal ID and Ingredient ID dropdown links prevent broken references',
      'Batch quantities entered once in base units (g, ml or pcs)',
      'Calculates Ingredient Cost / Batch and Ingredient Qty / Portion automatically',
      'Any pack price update in INGREDIENTS flows directly through to meal costs',
    ],
    images: [
      {
        src: MEDIA.recipeBuilder,
        alt: 'Genuine PrepProfit RECIPE BUILDER worksheet screenshot showing MEAL-001 and MEAL-002 ingredient lines linked via ING IDs with batch quantities, unit costs and portion quantities',
        caption: 'Genuine RECIPE BUILDER screenshot showing relational Meal ID + Ingredient ID lines.',
      },
    ],
    note: 'Do not overwrite calculated columns (Ingredient Name, Unit Cost, Batch Cost, Recipe Yield and Qty / Portion).',
  },
  {
    id: 'order-register',
    tabLabel: 'ORDER REGISTER',
    sheetTitle: 'ORDER REGISTER — Multi-Line Order & Receivables Ledger',
    summary:
      'Log customer orders across a 1,000-row multi-line ledger with unique Order Line IDs and shared Order IDs. Enter optional price overrides, record Amount Received, assign Delivery or Pickup fulfilment and manage status workflows cleanly.',
    keyHighlights: [
      '1,000-row capacity with Order Line ID (LINE-0001) and shared Order ID (ORD-1001)',
      'Order statuses: New, Confirmed, Completed and Cancelled',
      'Payment Status auto-calculates from Amount Received vs. Balance Due (Paid / Partial / Unpaid / Cancelled)',
      'Only Confirmed orders feed Weekly Operations production and shopping lists',
    ],
    images: [
      {
        src: MEDIA.orderRegisterLeft,
        alt: 'Genuine PrepProfit ORDER REGISTER worksheet screenshot columns A to J showing LINE-0001 to LINE-0004, dates, customer codes, meal links, quantities and effective selling prices',
        caption: 'Columns A–J: Order line IDs, delivery/pickup dates, customer codes, meals and effective prices.',
      },
      {
        src: MEDIA.orderRegisterRight,
        alt: 'Genuine PrepProfit ORDER REGISTER worksheet screenshot columns J to Q showing line revenue, amount received, balance due, order statuses, auto-calculated payment statuses and fulfilment methods',
        caption: 'Columns J–Q: Balances, Order Status, auto-calculated Payment Status and Fulfilment Method.',
      },
    ],
    note: 'PrepProfit records amounts received and calculates balances — it does not process card payments or collect funds.',
  },
  {
    id: 'weekly-operations',
    tabLabel: 'WEEKLY OPERATIONS',
    sheetTitle: 'WEEKLY OPERATIONS — Production Plan, Shopping List & Checklist',
    summary:
      'Pick a seven-day Planning Start Date and End Date window. Section A aggregates Confirmed orders by delivery date and meal; Section B subtracts Stock on Hand (never negative) and rounds up to whole supplier packs; Section C tracks your 8-step weekly execution checklist.',
    keyHighlights: [
      'Date-filtered Section A Production Plan with Preparation Status dropdown',
      'Section B Shopping List nets out recorded Stock on Hand and rounds up to whole packs',
      'Excludes New, Completed and Cancelled orders from upcoming kitchen prep',
      'Section C tracks progress across 8 manual weekly operational steps',
    ],
    images: [
      {
        src: MEDIA.weeklyOpsProduction,
        alt: 'Genuine PrepProfit WEEKLY OPERATIONS Section A Production Plan screenshot showing planning start date, confirmed portions for Chicken Bowl and Protein Snack Box, and Preparation Status dropdown',
        caption: 'Section A: Date-filtered Production Plan aggregating Confirmed portions by delivery date and meal.',
      },
      {
        src: MEDIA.weeklyOpsShopping,
        alt: 'Genuine PrepProfit WEEKLY OPERATIONS Sections B and C screenshot showing stock-adjusted whole-pack Shopping List and 8-step Weekly Execution Checklist',
        caption: 'Sections B & C: Stock-adjusted whole-pack Shopping List and 8-step Weekly Checklist.',
      },
    ],
    note: 'Supplier ordering, physical stock counts and ticking the 8-step checklist remain manual operator actions.',
  },
  {
    id: 'start-here',
    tabLabel: 'START HERE',
    sheetTitle: 'START HERE — Initial Setup & Business Currency Selector',
    summary:
      'Review the eight-sheet overview, demonstration-data notice and operating sequence before entering live business figures. Choose from 25 supported ISO currency codes in START HERE!D34 and check the live format preview in E34:G34.',
    keyHighlights: [
      '25 supported ISO currency codes in the currency selector',
      'Live Amount Preview and Unit Cost Preview right beside the selector',
      'Routine spreadsheet entry does not require running a script',
      'Google authorisation requested only when running an intentional custom-menu command',
    ],
    images: [
      {
        src: MEDIA.startHereCurrency,
        alt: 'Genuine PrepProfit START HERE Business Currency selector screenshot showing AED selected and live previews AED 1,234.50 and AED 0.0300',
        caption: 'Genuine START HERE!D34 selector and E34:G34 live currency preview.',
      },
    ],
    note: 'Currency selection changes currency labels and number formatting only. It does not convert values using foreign-exchange rates.',
  },
];

export interface GuideSectionEntry {
  section: string;
  title: string;
  page: string;
  summary: string;
}

/**
 * Exact 10 sections listed verbatim from PrepProfit_Quick_Start_Guide_Final_Polish_v2_bcdf2297.pdf (11 pages).
 */
export const QUICK_START_GUIDE_SECTIONS: GuideSectionEntry[] = [
  {
    section: '01',
    title: 'Welcome & Overview',
    page: 'p. 2',
    summary: 'The eight worksheets overview and how your data connects via ING, MEAL, ORD and LINE IDs.',
  },
  {
    section: '02',
    title: 'START HERE: Initial Setup',
    page: 'p. 3',
    summary: 'Operating currency selector (25 supported ISO codes), first setup path and Apps Script authorisation note.',
  },
  {
    section: '03',
    title: 'INGREDIENTS: Managing Ingredients & Costs',
    page: 'p. 4',
    summary: 'Editable inputs vs. calculated outputs, [DEMO] Chicken Breast example and manual stock responsibility.',
  },
  {
    section: '04',
    title: 'MENU & RECIPES: Building the Menu',
    page: 'p. 5',
    summary: 'How meal economics work and the worked [DEMO] Chicken Bowl contribution example.',
  },
  {
    section: '05',
    title: 'RECIPE BUILDER: Understanding Meal Costs',
    page: 'p. 6',
    summary: 'Linking Meal IDs to Ingredient IDs, entering batch quantities and preserving formula columns.',
  },
  {
    section: '06',
    title: 'ORDER REGISTER: Orders & Payments',
    page: 'p. 7',
    summary: 'Order-entry sequence plus plain-English guide to New, Confirmed, Completed, Cancelled and payment statuses.',
  },
  {
    section: '07',
    title: 'WEEKLY OPERATIONS: Production & Shopping',
    page: 'p. 8',
    summary: 'What PrepProfit calculates automatically vs. what you still manage manually each week.',
  },
  {
    section: '08',
    title: 'COMMAND CENTER: Your Business Overview',
    page: 'p. 9',
    summary: 'Weekly dashboard metrics explained in plain English and how to use each panel.',
  },
  {
    section: '09',
    title: 'Automatic vs. Manual & Key Terms',
    page: 'p. 10',
    summary: 'Clear split between automated formulas and operator responsibilities, plus an essential glossary.',
  },
  {
    section: '10',
    title: 'Important Notes & Troubleshooting',
    page: 'p. 11',
    summary: 'Safely replacing [DEMO] rows, reset warning and a quick troubleshooting table.',
  },
];

export const WORKBOOK_ARCHITECTURE = [
  {
    tabNumber: '01',
    sheetName: 'START HERE',
    role: 'Onboarding, operating rules, demonstration-data notes and business currency setup.',
    relationalKey: 'Setup & D34 Selector',
    cadence: 'Initial setup',
  },
  {
    tabNumber: '02',
    sheetName: 'COMMAND CENTER',
    role: 'Weekly overview of portions, projected sales, contribution, purchasing spend, charts and receivables.',
    relationalKey: 'Reads CALC ENGINE',
    cadence: 'Daily / Weekly Owner Review',
  },
  {
    tabNumber: '03',
    sheetName: 'INGREDIENTS',
    role: 'Ingredient catalogue, supplier pack sizes and costs, base-unit costs, manual stock counts and reorder alerts.',
    relationalKey: 'ING-001',
    cadence: 'When supplier prices or stock change',
  },
  {
    tabNumber: '04',
    sheetName: 'MENU & RECIPES',
    role: 'Meal catalogue, selling prices, direct variable costs and contribution margins.',
    relationalKey: 'MEAL-001',
    cadence: 'When launching or repricing meals',
  },
  {
    tabNumber: '05',
    sheetName: 'RECIPE BUILDER',
    role: 'Links meals to ingredients and calculates batch and per-portion quantities.',
    relationalKey: 'MEAL-001 + ING-001',
    cadence: 'When creating or adjusting recipes',
  },
  {
    tabNumber: '06',
    sheetName: 'ORDER REGISTER',
    role: 'Customer order lines (1,000-row capacity), statuses, effective prices, payments recorded and balances.',
    relationalKey: 'LINE-0001 / ORD-1001',
    cadence: 'Daily as customer orders arrive',
  },
  {
    tabNumber: '07',
    sheetName: 'WEEKLY OPERATIONS',
    role: 'Date-filtered production plan, stock-adjusted whole-pack shopping list and eight-step checklist.',
    relationalKey: 'Confirmed Orders in Range',
    cadence: 'Weekly purchasing & kitchen prep',
  },
  {
    tabNumber: '08',
    sheetName: 'CALC ENGINE',
    role: 'Background calculation sheet powering aggregations and charts. Not intended for routine manual entry.',
    relationalKey: 'Automated Lookup Layer',
    cadence: 'Hidden system tab',
  },
];

export const PROBLEM_COMPARISONS = [
  {
    index: '01',
    issue: 'Disconnected spreadsheets & pack prices',
    before: 'A supplier changes chicken pricing and you have to manually update multiple separate recipe tabs.',
    after: 'Update ING-001 once in INGREDIENTS and linked recipe costs, meal margins and shopping pack counts recalculate automatically.',
  },
  {
    index: '02',
    issue: 'Incomplete meal costings',
    before: 'Pricing off raw food alone ignores packaging, direct kitchen labour and other variable costs per portion.',
    after: 'MENU & RECIPES tracks ingredients, packaging, direct labour and other direct variable costs together.',
  },
  {
    index: '03',
    issue: 'Orders & balances scattered across messages',
    before: 'Enquiries and orders buried across chats make it unclear what is confirmed and who still owes a balance.',
    after: 'ORDER REGISTER tracks 1,000 rows by Order Line ID and Order ID, with automatic Payment Status from Amount Received vs. Balance Due.',
  },
  {
    index: '04',
    issue: 'Guessing prep counts & supplier packs',
    before: 'Unconfirmed enquiries slip into prep day totals and shopping lists fail to subtract stock already on hand.',
    after: 'WEEKLY OPERATIONS filters strictly Confirmed orders in your 7-day range, deducts manual stock (never below zero) and rounds up to whole packs.',
  },
];

export const AUDIENCE_PROFILES = [
  {
    title: 'Meal-prep entrepreneurs',
    description:
      'Moving from informal notes and chat threads into structured costing, order registration and weekly production planning.',
  },
  {
    title: 'Small meal-prep businesses',
    description:
      'Running recurring weekly menus out of a home, shared or commercial prep kitchen with tight control over unit economics.',
  },
  {
    title: 'Independent food producers',
    description:
      'Selling portioned meals or prepared packages where direct variable costs and supplier pack quantities drive weekly cash flow.',
  },
  {
    title: 'Operators managing recurring orders',
    description:
      'Tracking multi-line pickups or deliveries where separating Confirmed orders from New, Completed and Cancelled rows keeps prep predictable.',
  },
];

export const ACCURATE_BOUNDARIES = [
  'Requires a Google account and Google Sheets — not a cloud SaaS app or mobile app.',
  'Payments are recorded and tracked by balance due; customer payments are not processed.',
  'Physical ingredient stock updates are entered manually; orders do not auto-deduct inventory.',
  'Contribution is NOT net profit because fixed business overheads (rent, administration, marketing) are not deducted.',
  'Business Currency (25 supported ISO codes) changes labels and number formatting only — no FX conversion.',
  'Only Confirmed orders inside your selected planning window feed weekly production and shopping lists.',
];

export interface FaqEntry {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqEntry[] = [
  {
    question: 'What is included in the $29 PrepProfit package?',
    answer:
      'You receive the complete three-part digital package: (1) the core PrepProfit Google Sheets operating system (all 8 worksheets plus Google Apps Script workflows), (2) the accompanying 11-page Quick-Start Guide PDF, and (3) access to the product demonstration video.',
  },
  {
    question: 'Do I need Google Sheets?',
    answer:
      'Yes. A Google account and Google Sheets are required to open, copy and operate PrepProfit. It is not a standalone cloud SaaS subscription or mobile application. Routine spreadsheet entry does not require running a script.',
  },
  {
    question: 'Is this a monthly subscription?',
    answer:
      'No. PrepProfit is a $29 one-time payment via Payhip with no recurring monthly fees.',
  },
  {
    question: 'Does it process customer payments?',
    answer:
      'No. You log Amount Received per order line in ORDER REGISTER, and Payment Status updates automatically from Amount Received vs. Balance Due (Paid, Partial, Unpaid or Cancelled). PrepProfit does not process card payments, transfer money or collect funds.',
  },
  {
    question: 'Does it automatically update physical inventory?',
    answer:
      'No. Customer orders do not automatically deduct physical stock. Update Stock on Hand manually in INGREDIENTS after physical kitchen counts; WEEKLY OPERATIONS uses that recorded stock figure (never below zero) when rounding up to whole supplier packs.',
  },
  {
    question: 'Does the currency selector convert exchange rates?',
    answer:
      'No. Select your currency in START HERE!D34 (25 supported ISO codes) before entering financial data. Changing that setting updates currency labels and number formats only and does not convert existing values using foreign-exchange rates.',
  },
  {
    question: 'How do I access the product after purchase?',
    answer:
      'Checkout and digital delivery are handled securely through Payhip. Once your $29 purchase is complete, follow Payhip’s confirmation and delivery instructions to access your PrepProfit Google Sheets system and Quick-Start Guide PDF.',
  },
];
