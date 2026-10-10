const fs = require('fs');
let content = fs.readFileSync('src/components/ManagerShortlists.tsx', 'utf8');

const newLists = `[
            { role: 'Senior Java & Spring Cloud Lead', candidates: 3, urgency: 'High', reqId: 'REQ-1042' },
            { role: 'React / AWS Frontend Architect', candidates: 1, urgency: 'Medium', reqId: 'REQ-1045' },
            { role: 'DevOps Engineer', candidates: 4, urgency: 'High', reqId: 'REQ-1044' },
            { role: 'Product Manager', candidates: 2, urgency: 'Low', reqId: 'REQ-1046' },
            { role: 'Backend Node.js Dev', candidates: 5, urgency: 'Medium', reqId: 'REQ-1047' },
            { role: 'UX/UI Designer', candidates: 1, urgency: 'Low', reqId: 'REQ-1048' },
            { role: 'Data Scientist', candidates: 3, urgency: 'High', reqId: 'REQ-1049' },
            { role: 'Cybersecurity Analyst', candidates: 2, urgency: 'Medium', reqId: 'REQ-1050' },
            { role: 'Scrum Master', candidates: 4, urgency: 'Low', reqId: 'REQ-1051' },
            { role: 'QA Automation Engineer', candidates: 6, urgency: 'High', reqId: 'REQ-1052' }
          ]`;

content = content.replace(/\[\s*\{\s*role:\s*'Senior Java & Spring Cloud Lead'.*?\]/s, newLists);
fs.writeFileSync('src/components/ManagerShortlists.tsx', content);
