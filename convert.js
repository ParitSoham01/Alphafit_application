import fs from 'fs';
import path from 'path';

const srcDir = "c:\\Users\\USER\\Downloads\\stitch (1)\\stitch";
const destDir = "c:\\Users\\USER\\Downloads\\stitch\\stitch-app\\src\\pages";

if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });

const designs = [
    "24h_recovery_protocol",
    "workout_session_overview",
    "thoracic_rotations_ai_feedback"
];

for (const dir of designs) {
    const htmlPath = path.join(srcDir, dir, 'code.html');
    console.log(`Checking ${htmlPath}`);
    if (fs.existsSync(htmlPath)) {
        let html = fs.readFileSync(htmlPath, 'utf8');

        // Extract everything inside <body> tag to prevent injecting duplicate <head> tags
        const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
        if (bodyMatch) html = bodyMatch[1];

        // Convert class to className
        html = html.replace(/class="/g, 'className="');

        // Strip simple inline styles for now to prevent React crashes
        html = html.replace(/style='([^']+)'/g, '');
        html = html.replace(/style="([^"]+)"/g, '');

        // Convert SVG attributes
        html = html.replace(/viewbox/g, 'viewBox');
        html = html.replace(/stroke-dasharray/g, 'strokeDasharray');
        html = html.replace(/stroke-width/g, 'strokeWidth');
        html = html.replace(/font-size/g, 'fontSize');
        html = html.replace(/font-weight/g, 'fontWeight');
        html = html.replace(/font-family/g, 'fontFamily');
        html = html.replace(/stroke-linecap/g, 'strokeLinecap');

        // Close simple tags
        html = html.replace(/(<(hr|input|br|img)\b[^>]*)(?<!\/)>/ig, '$1/>');

        // Fix any stray <!-- comments -->
        html = html.replace(/<!--[\s\S]*?-->/g, '');

        const componentName = dir.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('');

        const componentCode = `import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ${componentName}() {
  const navigate = useNavigate();
  return (
    <div className="bg-background-dark font-display text-slate-100 overflow-x-hidden min-h-screen pb-20">
      <div 
        onClick={() => navigate('/')} 
        className="absolute top-4 left-4 z-50 bg-black/50 p-2 rounded-full cursor-pointer text-white flex items-center justify-center size-10"
      >
        <span className="material-symbols-outlined">arrow_back</span>
      </div>
      <div dangerouslySetInnerHTML={{ __html: \`${html.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\` }} />
    </div>
  );
}
`;
        fs.writeFileSync(path.join(destDir, `${componentName}.tsx`), componentCode);
        console.log(`Generated ${componentName}.tsx`);
    } else {
        console.log(`File not found: ${htmlPath}`);
    }
}
