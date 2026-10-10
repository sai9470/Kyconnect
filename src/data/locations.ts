export interface CountryLocationData {
  name: string;
  code: string;
  currency: {
    code: string;
    symbol: string;
    name: string;
  };
  payRanges: {
    hourly: { min: number; max: number; step: number; defaultMin: number; defaultMax: number };
    annual: { min: number; max: number; step: number; defaultMin: number; defaultMax: number };
    monthly: { min: number; max: number; step: number; defaultMin: number; defaultMax: number };
  };
  states: Record<string, { code?: string; cities: string[] }>;
}

export const INTERNATIONAL_LOCATIONS_DATA: Record<string, CountryLocationData> = {
  'United States': {
    name: 'United States',
    code: 'US',
    currency: { code: 'USD', symbol: '$', name: 'US Dollar' },
    payRanges: {
      hourly: { min: 20, max: 250, step: 5, defaultMin: 65, defaultMax: 95 },
      annual: { min: 40000, max: 350000, step: 5000, defaultMin: 110000, defaultMax: 155000 },
      monthly: { min: 3000, max: 30000, step: 500, defaultMin: 9000, defaultMax: 13000 }
    },
    states: {
      'Virginia': { code: 'VA', cities: ['Reston', 'Richmond', 'Arlington', 'McLean', 'Fairfax', 'Herndon', 'Tysons'] },
      'California': { code: 'CA', cities: ['San Francisco', 'San Jose', 'Los Angeles', 'San Diego', 'Palo Alto', 'Mountain View', 'Sunnyvale'] },
      'Texas': { code: 'TX', cities: ['Dallas', 'Houston', 'Austin', 'Plano', 'Irving', 'Frisco', 'Fort Worth'] },
      'New York': { code: 'NY', cities: ['New York City', 'Albany', 'Buffalo', 'Rochester', 'Syracuse', 'White Plains'] },
      'Illinois': { code: 'IL', cities: ['Chicago', 'Naperville', 'Schaumburg', 'Evanston', 'Springfield', 'Oak Brook'] },
      'Washington': { code: 'WA', cities: ['Seattle', 'Bellevue', 'Redmond', 'Tacoma', 'Kirkland'] },
      'Massachusetts': { code: 'MA', cities: ['Boston', 'Cambridge', 'Waltham', 'Worcester', 'Burlington'] },
      'New Jersey': { code: 'NJ', cities: ['Jersey City', 'Newark', 'Princeton', 'Edison', 'Hoboken'] },
      'Georgia': { code: 'GA', cities: ['Atlanta', 'Alpharetta', 'Duluth', 'Savannah', 'Marietta'] },
      'Florida': { code: 'FL', cities: ['Miami', 'Tampa', 'Orlando', 'Jacksonville', 'Fort Lauderdale'] },
      'North Carolina': { code: 'NC', cities: ['Raleigh', 'Charlotte', 'Durham', 'Cary', 'Greensboro'] }
    }
  },
  'Canada': {
    name: 'Canada',
    code: 'CA',
    currency: { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
    payRanges: {
      hourly: { min: 25, max: 200, step: 5, defaultMin: 60, defaultMax: 90 },
      annual: { min: 50000, max: 250000, step: 5000, defaultMin: 95000, defaultMax: 140000 },
      monthly: { min: 4000, max: 22000, step: 500, defaultMin: 8000, defaultMax: 12000 }
    },
    states: {
      'Ontario': { code: 'ON', cities: ['Toronto', 'Ottawa', 'Waterloo', 'Mississauga', 'Markham', 'Hamilton'] },
      'British Columbia': { code: 'BC', cities: ['Vancouver', 'Victoria', 'Burnaby', 'Richmond', 'Surrey'] },
      'Quebec': { code: 'QC', cities: ['Montreal', 'Quebec City', 'Laval', 'Gatineau'] },
      'Alberta': { code: 'AB', cities: ['Calgary', 'Edmonton', 'Red Deer', 'Lethbridge'] },
      'Manitoba': { code: 'MB', cities: ['Winnipeg', 'Brandon'] },
      'Nova Scotia': { code: 'NS', cities: ['Halifax', 'Dartmouth', 'Sydney'] }
    }
  },
  'United Kingdom': {
    name: 'United Kingdom',
    code: 'GB',
    currency: { code: 'GBP', symbol: '£', name: 'British Pound' },
    payRanges: {
      hourly: { min: 20, max: 150, step: 5, defaultMin: 45, defaultMax: 80 },
      annual: { min: 35000, max: 200000, step: 2500, defaultMin: 65000, defaultMax: 105000 },
      monthly: { min: 3000, max: 18000, step: 250, defaultMin: 5500, defaultMax: 9000 }
    },
    states: {
      'Greater London': { code: 'LON', cities: ['Central London', 'Canary Wharf', 'Westminster', 'Camden', 'Greenwich'] },
      'South East England': { code: 'SE', cities: ['Oxford', 'Reading', 'Milton Keynes', 'Brighton', 'Southampton'] },
      'North West England': { code: 'NW', cities: ['Manchester', 'Liverpool', 'Chester', 'Salford', 'Preston'] },
      'West Midlands': { code: 'WM', cities: ['Birmingham', 'Coventry', 'Wolverhampton', 'Solihull'] },
      'Scotland': { code: 'SCT', cities: ['Edinburgh', 'Glasgow', 'Aberdeen', 'Dundee'] },
      'Wales': { code: 'WLS', cities: ['Cardiff', 'Swansea', 'Newport'] },
      'Northern Ireland': { code: 'NIR', cities: ['Belfast', 'Derry', 'Lisburn'] },
      'Yorkshire': { code: 'YOR', cities: ['Leeds', 'Sheffield', 'York', 'Bradford'] }
    }
  },
  'India': {
    name: 'India',
    code: 'IN',
    currency: { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
    payRanges: {
      hourly: { min: 500, max: 8000, step: 250, defaultMin: 1500, defaultMax: 3500 },
      annual: { min: 500000, max: 8000000, step: 100000, defaultMin: 1800000, defaultMax: 3600000 },
      monthly: { min: 40000, max: 650000, step: 10000, defaultMin: 150000, defaultMax: 300000 }
    },
    states: {
      'Karnataka': { code: 'KA', cities: ['Bengaluru (Bangalore)', 'Mysuru (Mysore)', 'Mangaluru', 'Hubballi'] },
      'Telangana': { code: 'TS', cities: ['Hyderabad', 'Warangal', 'Secunderabad', 'Karimnagar'] },
      'Maharashtra': { code: 'MH', cities: ['Pune', 'Mumbai', 'Navi Mumbai', 'Nagpur', 'Thane'] },
      'Tamil Nadu': { code: 'TN', cities: ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli'] },
      'National Capital Region (Delhi/NCR)': { code: 'DL', cities: ['Gurugram (Gurgaon)', 'Noida', 'New Delhi', 'Greater Noida', 'Faridabad'] },
      'Kerala': { code: 'KL', cities: ['Kochi (Cochin)', 'Thiruvananthapuram (Trivandrum)', 'Kozhikode'] },
      'West Bengal': { code: 'WB', cities: ['Kolkata', 'Salt Lake Tech Park', 'New Town'] },
      'Gujarat': { code: 'GJ', cities: ['Ahmedabad', 'Gandhinagar (GIFT City)', 'Vadodara', 'Surat'] }
    }
  },
  'Germany': {
    name: 'Germany',
    code: 'DE',
    currency: { code: 'EUR', symbol: '€', name: 'Euro' },
    payRanges: {
      hourly: { min: 30, max: 180, step: 5, defaultMin: 65, defaultMax: 110 },
      annual: { min: 45000, max: 220000, step: 5000, defaultMin: 75000, defaultMax: 120000 },
      monthly: { min: 3800, max: 19000, step: 500, defaultMin: 6500, defaultMax: 10500 }
    },
    states: {
      'Bavaria': { code: 'BY', cities: ['Munich', 'Nuremberg', 'Augsburg', 'Erlangen'] },
      'Berlin': { code: 'BE', cities: ['Berlin Mitte', 'Charlottenburg', 'Kreuzberg', 'Potsdam'] },
      'Baden-Württemberg': { code: 'BW', cities: ['Stuttgart', 'Karlsruhe', 'Heidelberg', 'Mannheim'] },
      'North Rhine-Westphalia': { code: 'NW', cities: ['Cologne', 'Düsseldorf', 'Dortmund', 'Bonn', 'Essen'] },
      'Hesse': { code: 'HE', cities: ['Frankfurt am Main', 'Wiesbaden', 'Darmstadt', 'Kassel'] },
      'Hamburg': { code: 'HH', cities: ['Hamburg', 'Altona', 'Harburg'] }
    }
  },
  'Australia': {
    name: 'Australia',
    code: 'AU',
    currency: { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
    payRanges: {
      hourly: { min: 35, max: 220, step: 5, defaultMin: 75, defaultMax: 130 },
      annual: { min: 65000, max: 280000, step: 5000, defaultMin: 115000, defaultMax: 175000 },
      monthly: { min: 5500, max: 24000, step: 500, defaultMin: 9500, defaultMax: 15000 }
    },
    states: {
      'New South Wales': { code: 'NSW', cities: ['Sydney', 'Newcastle', 'Wollongong', 'Parramatta'] },
      'Victoria': { code: 'VIC', cities: ['Melbourne', 'Geelong', 'Ballarat', 'Bendigo'] },
      'Queensland': { code: 'QLD', cities: ['Brisbane', 'Gold Coast', 'Sunshine Coast', 'Townsville'] },
      'Western Australia': { code: 'WA', cities: ['Perth', 'Fremantle', 'Mandurah'] },
      'South Australia': { code: 'SA', cities: ['Adelaide', 'Mount Gambier'] },
      'Australian Capital Territory': { code: 'ACT', cities: ['Canberra', 'Belconnen'] }
    }
  },
  'Singapore': {
    name: 'Singapore',
    code: 'SG',
    currency: { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar' },
    payRanges: {
      hourly: { min: 30, max: 200, step: 5, defaultMin: 65, defaultMax: 115 },
      annual: { min: 60000, max: 260000, step: 5000, defaultMin: 100000, defaultMax: 160000 },
      monthly: { min: 5000, max: 22000, step: 500, defaultMin: 8500, defaultMax: 13500 }
    },
    states: {
      'Central Region': { code: 'CR', cities: ['Downtown Core / Marina Bay', 'Raffles Place', 'Orchard', 'Tanjong Pagar'] },
      'East Region': { code: 'ER', cities: ['Changi Business Park', 'Tampines', 'Paya Lebar'] },
      'West Region': { code: 'WR', cities: ['one-north (Tech Hub)', 'Jurong East', 'Buona Vista', 'Clementi'] },
      'North-East Region': { code: 'NER', cities: ['Punggol Digital District', 'Seletar Aerospace', 'Ang Mo Kio'] }
    }
  },
  'United Arab Emirates': {
    name: 'United Arab Emirates',
    code: 'AE',
    currency: { code: 'AED', symbol: 'AED', name: 'UAE Dirham' },
    payRanges: {
      hourly: { min: 75, max: 500, step: 25, defaultMin: 150, defaultMax: 300 },
      annual: { min: 120000, max: 700000, step: 10000, defaultMin: 240000, defaultMax: 420000 },
      monthly: { min: 10000, max: 60000, step: 1000, defaultMin: 20000, defaultMax: 35000 }
    },
    states: {
      'Dubai': { code: 'DXB', cities: ['Dubai Internet City (DIC)', 'DIFC', 'Business Bay', 'Downtown Dubai', 'JLT'] },
      'Abu Dhabi': { code: 'AUH', cities: ['Abu Dhabi Global Market (ADGM)', 'Al Maryah Island', 'Masdar City', 'Khalidiya'] },
      'Sharjah': { code: 'SHJ', cities: ['Sharjah City', 'Sharjah Research Technology Park'] }
    }
  }
};

export const POPULAR_INTERNATIONAL_LOCATIONS = [
  'Remote (Global)',
  'Reston, VA (US)',
  'San Francisco, CA (US)',
  'Dallas, TX (US)',
  'New York, NY (US)',
  'Toronto, ON (Canada)',
  'Vancouver, BC (Canada)',
  'London (UK)',
  'Manchester (UK)',
  'Bengaluru, KA (India)',
  'Hyderabad, TS (India)',
  'Pune, MH (India)',
  'Berlin (Germany)',
  'Munich (Germany)',
  'Sydney, NSW (Australia)',
  'Melbourne, VIC (Australia)',
  'Singapore (SG)',
  'Dubai (UAE)'
];
