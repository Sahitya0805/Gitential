const fs = require('fs');
const file = 'components/compare-dashboard.tsx';
let content = fs.readFileSync(file, 'utf8');

// I accidentally stripped out the closing tags of CompareStatTable during the regex replacement.
// Let's find where CompareStatTable ends and ensure it's closed correctly.

content = content.replace(
    /function MultiCompareView\(\{ results, usernames \}: \{ results: any\[\]; usernames: string\[\] \}\) \{/g,
    `          </tbody>
        </table>
      </div>
    </div>
  );
}

function MultiCompareView({ results, usernames }: { results: any[]; usernames: string[] }) {`
);

fs.writeFileSync(file, content);
console.log("Syntax error fixed.");
