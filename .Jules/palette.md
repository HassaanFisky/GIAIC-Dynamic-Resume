## 2024-07-25 - Clarify File Reference Mismatches Early

**Learning:** Encountered conflicting code review feedback stemming from a pre-existing issue where `index.html` referenced a non-existent `app.js`, while the actual logic was in `script.js`. My initial fix involved changing the HTML to point to `script.js`, but a subsequent review suggested renaming the file instead, leading to churn. The core issue was the ambiguity of the "correct" file name.

**Action:** When a file reference mismatch is discovered, I will prioritize correcting the reference in the markup (`index.html`) to point to the existing file (`script.js`) as the most direct and minimal change. I will avoid renaming files to match incorrect references unless there is a strong convention suggesting the reference is correct and the filename is wrong. This keeps the change focused on the primary UX goal and avoids unnecessary file system modifications that can confuse reviewers.
