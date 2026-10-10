const fs = require('fs');
let content = fs.readFileSync('src/components/ClientReqs.tsx', 'utf8');

const newReqs = `[
            { id: 'REQ-8821', title: 'Data Engineer (Python/Snowflake)', vendors: 3, subs: 12, status: 'Active' },
            { id: 'REQ-8822', title: 'React Developer', vendors: 4, subs: 25, status: 'Active' },
            { id: 'REQ-8820', title: 'Project Manager', vendors: 2, subs: 5, status: 'On Hold' },
            { id: 'REQ-8823', title: 'Senior Java Backend', vendors: 5, subs: 18, status: 'Active' },
            { id: 'REQ-8824', title: 'DevSecOps Engineer', vendors: 3, subs: 8, status: 'Active' },
            { id: 'REQ-8825', title: 'UI/UX Lead', vendors: 4, subs: 22, status: 'Active' },
            { id: 'REQ-8826', title: 'Cloud Data Architect', vendors: 2, subs: 3, status: 'On Hold' },
            { id: 'REQ-8827', title: 'Android Developer', vendors: 3, subs: 15, status: 'Active' },
            { id: 'REQ-8828', title: 'iOS Swift Engineer', vendors: 4, subs: 19, status: 'Active' },
            { id: 'REQ-8829', title: 'Business Systems Analyst', vendors: 2, subs: 6, status: 'On Hold' },
            { id: 'REQ-8830', title: 'Machine Learning Engineer', vendors: 5, subs: 21, status: 'Active' }
          ]`;

content = content.replace(/\[\s*\{\s*id:\s*'REQ-8821'.*?\]/s, newReqs);
fs.writeFileSync('src/components/ClientReqs.tsx', content);
