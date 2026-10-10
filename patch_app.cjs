const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Add imports
const importsToAdd = `
import ClientVendors from './components/ClientVendors';
import ClientTimesheets from './components/ClientTimesheets';
import AdminTrust from './components/AdminTrust';
import AdminDisputes from './components/AdminDisputes';
`;

if (!content.includes('import ClientVendors')) {
  content = content.replace("import ClientReqs from './components/ClientReqs';", "import ClientReqs from './components/ClientReqs';" + importsToAdd);
}

// Replace GenericPlaceholders
content = content.replace(
  /<GenericPlaceholder title="Vendor Management" description="Manage tier-1 and tier-2 vendor relationships." \/>/g,
  "<ClientVendors />"
);
content = content.replace(
  /<GenericPlaceholder title="Timesheet Approvals" description="Review and approve consultant timesheets." \/>/g,
  "<ClientTimesheets />"
);
content = content.replace(
  /<GenericPlaceholder title="Trust & Verification" description="Manage ID checks and company verifications." \/>/g,
  "<AdminTrust />"
);
content = content.replace(
  /<GenericPlaceholder title="Disputes & Moderation" description="Review reported content and resolve disputes." \/>/g,
  "<AdminDisputes />"
);

fs.writeFileSync('src/App.tsx', content);
