-- Seed Lessons Table
INSERT INTO lessons (title, description, content, difficulty_level, is_premium, order_index) VALUES
('Introduction to Cybersecurity', 'Understand the basics of cybersecurity and why it matters.', 'Cybersecurity is the practice of protecting systems, networks, and programs from digital attacks.', 'beginner', false, 1),
('Network Fundamentals', 'Learn the basics of network architecture and TCP/IP.', 'A computer network is a set of computers connected together for sharing resources.', 'beginner', false, 2),
('Common Cyber Threats', 'Explore malware, phishing, ransomware, and other threats.', 'Cyber threats are malicious acts that seek to damage or steal data.', 'beginner', false, 3),
('Password Security & Authentication', 'Master password creation and multi-factor authentication.', 'Strong passwords are the first line of defense against unauthorized access.', 'beginner', false, 4),
('Encryption & Cryptography', 'Dive deep into encryption algorithms and SSL/TLS.', 'Encryption is the process of converting information into a code to prevent unauthorized access.', 'intermediate', true, 5),
('Web Application Security', 'Learn about SQL injection, XSS, CSRF vulnerabilities.', 'Web applications face unique security challenges from common vulnerabilities.', 'intermediate', true, 6),
('Penetration Testing Basics', 'Introduction to ethical hacking and pen testing.', 'Penetration testing is a controlled security attack to find vulnerabilities.', 'intermediate', true, 7),
('Incident Response & Forensics', 'Understand incident response and digital evidence gathering.', 'An incident response plan outlines how organizations respond to cyber attacks.', 'advanced', true, 8),
('Cloud Security', 'Explore security for cloud computing and infrastructure.', 'Cloud security protects data stored in cloud environments.', 'advanced', true, 9),
('DevSecOps & Secure Development', 'Learn to integrate security into the development lifecycle.', 'DevSecOps integrates security practices into DevOps workflows.', 'advanced', true, 10);

-- Seed Assignments Table
INSERT INTO assignments (lesson_id, title, description, instructions, is_premium) 
VALUES 
((SELECT id FROM lessons WHERE order_index = 1 LIMIT 1), 'Security Basics Quiz', 'Test your understanding of cybersecurity concepts', 'Answer the quiz questions', false),
((SELECT id FROM lessons WHERE order_index = 2 LIMIT 1), 'Network Topology Design', 'Design a simple network topology', 'Create a network diagram', false),
((SELECT id FROM lessons WHERE order_index = 3 LIMIT 1), 'Threat Identification', 'Identify different cyber threats', 'Review scenarios and categorize threats', false),
((SELECT id FROM lessons WHERE order_index = 4 LIMIT 1), 'Password Policy Review', 'Create a strong password policy', 'Develop a password policy document', false),
((SELECT id FROM lessons WHERE order_index = 5 LIMIT 1), 'Encryption Algorithm Analysis', 'Compare encryption algorithms', 'Research and compare algorithms', true),
((SELECT id FROM lessons WHERE order_index = 6 LIMIT 1), 'Web Vulnerability Scanning', 'Use tools to find vulnerabilities', 'Use security scanning tools', true),
((SELECT id FROM lessons WHERE order_index = 7 LIMIT 1), 'Pen Testing Report', 'Conduct a simulated pen test', 'Prepare a detailed report', true),
((SELECT id FROM lessons WHERE order_index = 8 LIMIT 1), 'Incident Response Plan', 'Create an incident response plan', 'Develop detection and recovery procedures', true),
((SELECT id FROM lessons WHERE order_index = 9 LIMIT 1), 'Cloud Security Audit', 'Audit cloud infrastructure', 'Identify security gaps', true),
((SELECT id FROM lessons WHERE order_index = 10 LIMIT 1), 'Secure Code Review', 'Review code for vulnerabilities', 'Identify and suggest fixes', true);

-- Seed Cyber Jobs Table
INSERT INTO cyber_jobs (title, company, location, job_type, salary_range, description, job_url, requirements) VALUES
('Security Analyst', 'TechCorp Inc', 'New York, NY', 'full-time', '70,000 - 90,000', 'Monitor security events and maintain security systems.', 'https://example.com/jobs/security-analyst', '["Security+", "Network knowledge", "Incident response"]'),
('Penetration Tester', 'CyberDefense Labs', 'San Francisco, CA', 'full-time', '85,000 - 110,000', 'Perform authorized security testing and generate reports.', 'https://example.com/jobs/pen-tester', '["OSCP", "Linux/Windows", "Networking"]'),
('SOC Analyst', 'Global Security Solutions', 'Remote', 'full-time', '60,000 - 80,000', 'Monitor SOC dashboards and respond to incidents.', 'https://example.com/jobs/soc-analyst', '["SIEM tools", "Incident response", "Networking"]'),
('Security Architect', 'Enterprise Systems Ltd', 'Chicago, IL', 'full-time', '110,000 - 140,000', 'Design comprehensive security solutions for enterprises.', 'https://example.com/jobs/security-architect', '["CISSP", "Enterprise experience", "Design skills"]'),
('Incident Response Manager', 'Threat Intelligence Corp', 'Boston, MA', 'full-time', '95,000 - 125,000', 'Lead incident response and coordinate with stakeholders.', 'https://example.com/jobs/ir-manager', '["IR experience", "Leadership", "Threat analysis"]'),
('Security Engineer', 'CloudSecure Inc', 'Seattle, WA', 'full-time', '90,000 - 120,000', 'Build and maintain security infrastructure.', 'https://example.com/jobs/security-engineer', '["Scripting", "Cloud platforms", "Security tools"]'),
('Forensics Analyst', 'Digital Investigations Ltd', 'Los Angeles, CA', 'full-time', '75,000 - 95,000', 'Collect and analyze digital evidence from systems.', 'https://example.com/jobs/forensics', '["GCIH", "OS knowledge", "Forensic tools"]'),
('Security Operations Specialist', 'NetGuard Technologies', 'Remote', 'full-time', '65,000 - 85,000', 'Monitor network and system security operations.', 'https://example.com/jobs/ops-specialist', '["Monitoring tools", "Networking", "Ticketing systems"]'),
('Compliance Officer', 'RegulateSecure Inc', 'Washington, DC', 'full-time', '80,000 - 105,000', 'Ensure compliance with security regulations.', 'https://example.com/jobs/compliance', '["Compliance frameworks", "Audit knowledge", "Documentation"]'),
('Network Security Engineer', 'InfoShield Corp', 'Austin, TX', 'full-time', '85,000 - 110,000', 'Design network security solutions and monitor traffic.', 'https://example.com/jobs/network-security', '["Network design", "Firewalls", "IDS/IPS"]');

-- Seed Quiz Questions Table
INSERT INTO quiz_questions (lesson_id, question, options, correct_answer, explanation, difficulty) 
VALUES 
((SELECT id FROM lessons WHERE order_index = 1 LIMIT 1), 'What is the primary goal of cybersecurity?', '["Prevent access", "Protect data from unauthorized access", "Faster computers", "Store data in cloud"]', 1, 'Cybersecurity protects data and systems from attacks.', 'easy'),
((SELECT id FROM lessons WHERE order_index = 1 LIMIT 1), 'Which is NOT a threat?', '["Malware", "Phishing", "Firewall", "Ransomware"]', 2, 'Firewall is a protective tool, not a threat.', 'easy'),
((SELECT id FROM lessons WHERE order_index = 2 LIMIT 1), 'What does TCP/IP stand for?', '["Transfer Control", "Total Connection", "Transmission Control", "Technical Communication"]', 2, 'TCP/IP is the communication protocol suite.', 'medium'),
((SELECT id FROM lessons WHERE order_index = 3 LIMIT 1), 'What attack uses fraudulent emails?', '["DDoS", "Phishing", "Malware", "SQL Injection"]', 1, 'Phishing uses fraudulent emails for social engineering.', 'easy');
