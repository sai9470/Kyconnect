const fs = require('fs');
let content = fs.readFileSync('src/components/EmployerJobs.tsx', 'utf8');

const newJobs = `[
            { id: 'REQ-1042', title: 'Senior Cloud Architect', submitter: 'Sarah Jenkins', type: 'Full Time', location: 'Remote', salary: '$140k - $160k' },
            { id: 'REQ-1043', title: 'React Native Developer', submitter: 'Amanda Smith', type: 'Contract (C2C)', location: 'Austin, TX', salary: '$75/hr' },
            { id: 'REQ-1044', title: 'DevOps Engineer', submitter: 'Michael Chen', type: 'Full Time', location: 'New York, NY', salary: '$130k - $150k' },
            { id: 'REQ-1045', title: 'Product Manager', submitter: 'Jessica Wong', type: 'Contract (1099)', location: 'Remote', salary: '$90/hr' },
            { id: 'REQ-1046', title: 'Backend Node.js Dev', submitter: 'David Lee', type: 'Full Time', location: 'Chicago, IL', salary: '$120k - $140k' },
            { id: 'REQ-1047', title: 'UX/UI Designer', submitter: 'Emily Davis', type: 'Contract (W2)', location: 'Remote', salary: '$65/hr' },
            { id: 'REQ-1048', title: 'Data Scientist', submitter: 'James Smith', type: 'Full Time', location: 'San Francisco, CA', salary: '$160k - $180k' },
            { id: 'REQ-1049', title: 'Cybersecurity Analyst', submitter: 'Robert Brown', type: 'Contract (C2C)', location: 'Washington, DC', salary: '$85/hr' },
            { id: 'REQ-1050', title: 'Scrum Master', submitter: 'Sofia Garcia', type: 'Full Time', location: 'Austin, TX', salary: '$110k - $130k' },
            { id: 'REQ-1051', title: 'QA Automation Engineer', submitter: 'Lucas Martinez', type: 'Contract (W2)', location: 'Remote', salary: '$55/hr' },
            { id: 'REQ-1052', title: 'Salesforce Architect', submitter: 'Mia Rodriguez', type: 'Full Time', location: 'Seattle, WA', salary: '$150k - $170k' },
          ]`;

content = content.replace(/\[\s*\{\s*id:\s*'REQ-1042'.*?\]/s, newJobs);
fs.writeFileSync('src/components/EmployerJobs.tsx', content);
