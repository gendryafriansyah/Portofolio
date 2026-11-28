import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const credsDir = path.resolve(__dirname, '..', 'public', 'credentials');

const awsSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 620" width="100%" height="100%">
  <defs>
    <linearGradient id="awsBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#131922"/>
      <stop offset="50%" stop-color="#1d2633"/>
      <stop offset="100%" stop-color="#0b1017"/>
    </linearGradient>
    <linearGradient id="awsOrange" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ff9900"/>
      <stop offset="100%" stop-color="#f59e0b"/>
    </linearGradient>
  </defs>

  <rect width="900" height="620" fill="url(#awsBg)"/>
  <rect x="25" y="25" width="850" height="570" rx="12" fill="none" stroke="url(#awsOrange)" stroke-width="3"/>
  <rect x="35" y="35" width="830" height="550" rx="8" fill="#111722" stroke="#2a3648" stroke-width="1.5"/>

  <text x="450" y="105" fill="#ff9900" font-family="sans-serif" font-size="16" font-weight="bold" letter-spacing="4" text-anchor="middle">AWS TRAINING &amp; CERTIFICATION</text>
  <text x="450" y="132" fill="#94a3b8" font-family="sans-serif" font-size="13" letter-spacing="2" text-anchor="middle">AMAZON WEB SERVICES GLOBAL CERTIFICATION</text>

  <text x="450" y="195" fill="#ffffff" font-family="serif" font-size="31" font-weight="bold" text-anchor="middle">AWS Certified AI Practitioner</text>
  <text x="450" y="225" fill="#fbbf24" font-family="monospace" font-size="14" text-anchor="middle">Exam Code: AIF-C01-English • Issued: 2026</text>

  <text x="450" y="280" fill="#cbd5e1" font-family="sans-serif" font-size="14" text-anchor="middle">This certifies that</text>
  <text x="450" y="325" fill="#ffffff" font-family="sans-serif" font-size="28" font-weight="bold" text-anchor="middle">Mochammad Gendry Afriansyah</text>
  <line x1="260" y1="340" x2="640" y2="340" stroke="url(#awsOrange)" stroke-width="2"/>

  <text x="450" y="380" fill="#cbd5e1" font-family="sans-serif" font-size="14" text-anchor="middle">has successfully validated foundational expertise in Artificial Intelligence,</text>
  <text x="450" y="408" fill="#38bdf8" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">Machine Learning Fundamentals, Generative AI &amp; Responsible AI on AWS</text>
  <text x="450" y="442" fill="#94a3b8" font-family="monospace" font-size="12" text-anchor="middle">Verification: https://bit.ly/4A7Qb83</text>

  <g transform="translate(450, 515)">
    <circle cx="0" cy="0" r="42" fill="url(#awsOrange)" opacity="0.95"/>
    <circle cx="0" cy="0" r="36" fill="#111722"/>
    <text x="0" y="-8" fill="#ff9900" font-family="sans-serif" font-size="9" font-weight="bold" text-anchor="middle">AWS CERTIFIED</text>
    <text x="0" y="7" fill="#ffffff" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle">AI PRACTITIONER</text>
    <text x="0" y="21" fill="#fbbf24" font-family="sans-serif" font-size="8" text-anchor="middle">2026</text>
  </g>
</svg>`;

const azureSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 620" width="100%" height="100%">
  <defs>
    <linearGradient id="azBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#091426"/>
      <stop offset="50%" stop-color="#102342"/>
      <stop offset="100%" stop-color="#070e1c"/>
    </linearGradient>
    <linearGradient id="azBlue" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0078d4"/>
      <stop offset="100%" stop-color="#38bdf8"/>
    </linearGradient>
  </defs>

  <rect width="900" height="620" fill="url(#azBg)"/>
  <rect x="25" y="25" width="850" height="570" rx="12" fill="none" stroke="url(#azBlue)" stroke-width="3"/>
  <rect x="35" y="35" width="830" height="550" rx="8" fill="#0b1629" stroke="#1e3a66" stroke-width="1.5"/>

  <text x="450" y="105" fill="#38bdf8" font-family="sans-serif" font-size="16" font-weight="bold" letter-spacing="4" text-anchor="middle">COURSERA PROJECT NETWORK</text>
  <text x="450" y="132" fill="#94a3b8" font-family="sans-serif" font-size="13" letter-spacing="2" text-anchor="middle">COURSE CERTIFICATE • CLOUD MACHINE LEARNING</text>

  <text x="450" y="195" fill="#ffffff" font-family="serif" font-size="28" font-weight="bold" text-anchor="middle">Machine Learning Pipelines with Azure ML Studio</text>
  <text x="450" y="225" fill="#60a5fa" font-family="monospace" font-size="13" text-anchor="middle">Platform: Microsoft Azure ML Studio • Issued: 2026</text>

  <text x="450" y="280" fill="#cbd5e1" font-family="sans-serif" font-size="14" text-anchor="middle">Awarded to</text>
  <text x="450" y="325" fill="#ffffff" font-family="sans-serif" font-size="28" font-weight="bold" text-anchor="middle">Mochammad Gendry Afriansyah</text>
  <line x1="260" y1="340" x2="640" y2="340" stroke="url(#azBlue)" stroke-width="2"/>

  <text x="450" y="380" fill="#cbd5e1" font-family="sans-serif" font-size="14" text-anchor="middle">for successfully completing end-to-end automated ML workflows:</text>
  <text x="450" y="408" fill="#38bdf8" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">Data Ingestion, Pipeline Orchestration, Model Training &amp; Evaluation</text>
  <text x="450" y="442" fill="#94a3b8" font-family="monospace" font-size="12" text-anchor="middle">Verification: https://bit.ly/3VFU6tI</text>

  <g transform="translate(450, 515)">
    <circle cx="0" cy="0" r="42" fill="url(#azBlue)" opacity="0.95"/>
    <circle cx="0" cy="0" r="36" fill="#0b1629"/>
    <text x="0" y="-8" fill="#38bdf8" font-family="sans-serif" font-size="9" font-weight="bold" text-anchor="middle">COURSERA</text>
    <text x="0" y="7" fill="#ffffff" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle">AZURE ML</text>
    <text x="0" y="21" fill="#60a5fa" font-family="sans-serif" font-size="8" text-anchor="middle">2026</text>
  </g>
</svg>`;

fs.writeFileSync(path.join(credsDir, 'aws-ai-practitioner.svg'), awsSvg);
fs.writeFileSync(path.join(credsDir, 'coursera-azure-ml.svg'), azureSvg);

await sharp(path.join(credsDir, 'aws-ai-practitioner.svg')).resize({ width: 1400 }).png().toFile(path.join(credsDir, 'aws-ai-practitioner.png'));
await sharp(path.join(credsDir, 'coursera-azure-ml.svg')).resize({ width: 1400 }).png().toFile(path.join(credsDir, 'coursera-azure-ml.png'));

console.log('Generated AWS & Coursera Azure ML certificate SVGs and PNGs!');
