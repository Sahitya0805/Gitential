const fs = require('fs');
const file = 'components/compare-dashboard.tsx';
let content = fs.readFileSync(file, 'utf8');

// 1. Limit to 3 candidates
content = content.replace(/10 elite profiles/g, '3 elite profiles');
content = content.replace(/usernames\.length < 10/g, 'usernames.length < 3');

// 2. Import Sparkles if not imported
if (!content.includes('Sparkles')) {
    content = content.replace(
        /import { ([^}]+) } from "lucide-react";/,
        'import { $1, Sparkles } from "lucide-react";'
    );
}

// 3. Add AI Review Section at the end of MultiCompareView
const aiReviewSection = `
            {/* AI Review Comparison */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-8"
            >
              <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent" />
                AI Review
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {(profiles || []).map((p, i) => (
                  <div key={p?.user?.login || i} className="p-6 rounded-[2rem] bg-card/30 border border-border/50 backdrop-blur-sm relative overflow-hidden group hover:border-primary/30 transition-colors">
                    <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                    <div className="flex items-center gap-3 mb-6 border-b border-border/50 pb-4">
                      <img src={p?.user?.avatar_url} alt={p?.user?.login} className="w-10 h-10 rounded-xl border border-white/10" crossOrigin="anonymous" />
                      <h4 className="font-black italic text-lg" style={{ color: COLORS[i % COLORS.length] }}>{p?.user?.login}</h4>
                    </div>
                    <div className="space-y-5">
                      {p?.insights?.slice(0, 3).map((insight: any, j: number) => (
                        <div key={j} className="bg-secondary/20 p-4 rounded-xl border border-white/5">
                          <div className="text-[10px] uppercase tracking-widest font-black mb-1 opacity-80" style={{ color: COLORS[i % COLORS.length] }}>
                            {insight.category}
                          </div>
                          <p className="text-sm font-bold text-foreground leading-tight">{insight.title}</p>
                          <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{insight.description}</p>
                        </div>
                      ))}
                      {(!p?.insights || p.insights.length === 0) && (
                        <p className="text-sm text-muted-foreground italic text-center py-4">No AI insights available.</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
`;

content = content.replace(
    /          <\/>\n        \)}\n      <\/div>\n    <\/div>\n  \);\n}/,
    aiReviewSection.trim()
);

fs.writeFileSync(file, content);
console.log("Applied limit to 3 and added AI Review section.");
