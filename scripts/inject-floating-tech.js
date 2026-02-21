const fs = require('fs');
const file = 'components/floating-elements.tsx';
let content = fs.readFileSync(file, 'utf8');

// Add Lucide imports if not present
if (!content.includes('Terminal')) {
    content = content.replace(
        'import { motion } from "framer-motion";',
        'import { motion } from "framer-motion";\nimport { Terminal, Code2, GitBranch, Cpu, Database, Blocks, Hexagon, Component, Braces, Binary } from "lucide-react";'
    );
}

const techElements = `
            {/* CRAZY TECH ELEMENTS */}
            
            <motion.div
                animate={{ y: [0, -100, 0], x: [0, 50, 0], rotate: [0, 360], opacity: [0.1, 0.4, 0.1] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute top-[20%] left-[15%] text-primary/30"
            >
                <Terminal className="w-16 h-16" />
            </motion.div>

            <motion.div
                animate={{ y: [0, 80, 0], x: [0, -60, 0], rotate: [0, -180, 0], opacity: [0.1, 0.5, 0.1] }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute top-[40%] right-[20%] text-accent/30"
            >
                <Code2 className="w-24 h-24" />
            </motion.div>

            <motion.div
                animate={{ y: [0, -120, 0], x: [0, 80, 0], rotate: [0, 90, 0], opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-[20%] left-[30%] text-primary/20"
            >
                <GitBranch className="w-20 h-20" />
            </motion.div>

            <motion.div
                animate={{ scale: [1, 1.5, 1], rotate: [0, 180], opacity: [0.1, 0.6, 0.1] }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="absolute top-[60%] left-[10%] text-accent/40"
            >
                <Cpu className="w-12 h-12" />
            </motion.div>

            <motion.div
                animate={{ y: [0, 100, 0], x: [0, -40, 0], rotate: [0, -360], opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                className="absolute top-[10%] right-[30%] text-primary/30"
            >
                <Database className="w-14 h-14" />
            </motion.div>

            <motion.div
                animate={{ y: [0, -60, 0], x: [0, 60, 0], rotate: [0, 270, 0], opacity: [0.1, 0.4, 0.1] }}
                transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-[30%] right-[10%] text-accent/20"
            >
                <Blocks className="w-28 h-28" />
            </motion.div>

            <motion.div
                animate={{ scale: [0.8, 1.2, 0.8], rotate: [0, 360], opacity: [0.05, 0.2, 0.05] }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute top-[50%] left-[50%] text-primary/10 -translate-x-1/2 -translate-y-1/2"
            >
                <Hexagon className="w-64 h-64" />
            </motion.div>

            <motion.div
                animate={{ y: [0, 150, 0], x: [0, -100, 0], rotate: [0, -90, 0], opacity: [0.1, 0.5, 0.1] }}
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                className="absolute top-[15%] left-[80%] text-accent/30"
            >
                <Braces className="w-16 h-16" />
            </motion.div>

            <motion.div
                animate={{ y: [0, -80, 0], x: [0, 120, 0], rotate: [0, 180, 0], opacity: [0.1, 0.4, 0.1] }}
                transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-[10%] left-[60%] text-primary/20"
            >
                <Binary className="w-20 h-20" />
            </motion.div>
        </div>
    );
}`;

content = content.replace(/        <\/div>\n    \);\n}/, techElements);

fs.writeFileSync(file, content);
console.log("Floating tech elements injected into component.");
