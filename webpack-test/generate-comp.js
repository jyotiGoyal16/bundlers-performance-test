const fs = require('fs');
const path = require('path');

// TARGETING YOUR EXISTING STRUCTURE
// This assumes you run 'node script.js' from the root folder (where your screenshot shows package.json)
const TARGET_DIR = './src/components/stress-test';
const ABOUT_PATH = './src/components/About.tsx';

// 1. Create the folder if it doesn't exist
if (!fs.existsSync(TARGET_DIR)) {
  fs.mkdirSync(TARGET_DIR, { recursive: true });
}

console.log('Generating 500 components and forcing them into About.tsx...');

let imports = "import React from 'react';\n";
let components = "";

for (let i = 1; i <= 150; i++) {
  const compName = `Component${i}`;
  const filePath = path.join(TARGET_DIR, `${compName}.tsx`);
  
  // Write the individual component file
  fs.writeFileSync(filePath, `export const ${compName} = () => <div style={{border: '1px solid gray', margin: '2px'}}>Comp ${i}</div>;`);

  // Build the strings for About.tsx
  imports += `import { ${compName} } from './stress-test/${compName}';\n`;
  components += `      <${compName} />\n`;
}

// 2. Overwrite your EXISTING About.tsx
const finalCode = `
${imports}

const About = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Heavy Build Test: 500 Components</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
${components}
      </div>
    </div>
  );
};

export default About;
`;

fs.writeFileSync(ABOUT_PATH, finalCode);

console.log('✅ Successfully updated your existing src/components/About.tsx');