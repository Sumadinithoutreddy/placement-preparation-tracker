// ======================================
// PROGRESS TRACKER
// ======================================

function setupTracker(
    topicClass,
    progressId,
    percentId,
    storagePrefix
) {

    const topics = document.querySelectorAll(topicClass);

    const progressBar =
        document.getElementById(progressId);

    const percent =
        document.getElementById(percentId);

    topics.forEach((topic, index) => {

        const saved =
            localStorage.getItem(
                storagePrefix + index
            );

        if (saved === "true") {
            topic.checked = true;
        }

        topic.addEventListener("change", () => {

            localStorage.setItem(
                storagePrefix + index,
                topic.checked
            );

            updateProgress();
        });

    });

    function updateProgress() {

        let completed = 0;

        topics.forEach(topic => {

            if (topic.checked) {
                completed++;
            }

        });

        const progress =
            (completed / topics.length) * 100;

        if (progressBar) {
            progressBar.value = progress;
        }

        if (percent) {
            percent.textContent =
                Math.round(progress) + "%";
        }
    }

    updateProgress();
}

setupTracker(
    ".dsa-topic",
    "dsaProgress",
    "dsaPercent",
    "dsa"
);

setupTracker(
    ".java-topic",
    "javaProgress",
    "javaPercent",
    "java"
);

setupTracker(
    ".sql-topic",
    "sqlProgress",
    "sqlPercent",
    "sql"
);

setupTracker(
    ".web-topic",
    "webProgress",
    "webPercent",
    "web"
);


// ======================================
// TOPIC LINKS
// ======================================

const topicLinks = {

    // DSA
    "Arrays": {
        learn: "https://www.geeksforgeeks.org/array-data-structure-guide/",
        solve: "https://leetcode.com/tag/array/"
    },

    "Strings": {
        learn: "https://www.geeksforgeeks.org/string-data-structure/",
        solve: "https://leetcode.com/tag/string/"
    },

    "Sorting": {
        learn: "https://www.geeksforgeeks.org/sorting-algorithms/",
        solve: "https://leetcode.com/tag/sorting/"
    },

    "Searching": {
        learn: "https://www.geeksforgeeks.org/searching-algorithms/",
        solve: "https://leetcode.com/tag/binary-search/"
    },

    "Linked List": {
        learn: "https://www.geeksforgeeks.org/data-structures/linked-list/",
        solve: "https://leetcode.com/tag/linked-list/"
    },

    "Stack": {
        learn: "https://www.geeksforgeeks.org/stack-data-structure/",
        solve: "https://leetcode.com/tag/stack/"
    },

    "Queue": {
        learn: "https://www.geeksforgeeks.org/queue-data-structure/",
        solve: "https://leetcode.com/tag/queue/"
    },

    "Recursion": {
        learn: "https://www.geeksforgeeks.org/recursion/",
        solve: "https://leetcode.com/tag/recursion/"
    },

    "Trees": {
        learn: "https://www.geeksforgeeks.org/binary-tree-data-structure/",
        solve: "https://leetcode.com/tag/tree/"
    },

    "BST": {
        learn: "https://www.geeksforgeeks.org/binary-search-tree-data-structure/",
        solve: "https://leetcode.com/tag/binary-search-tree/"
    },

    "Heap": {
        learn: "https://www.geeksforgeeks.org/heap-data-structure/",
        solve: "https://leetcode.com/tag/heap-priority-queue/"
    },

    "Hashing": {
        learn: "https://www.geeksforgeeks.org/hashing-data-structure/",
        solve: "https://leetcode.com/tag/hash-table/"
    },

    "Graphs": {
        learn: "https://www.geeksforgeeks.org/graph-data-structure-and-algorithms/",
        solve: "https://leetcode.com/tag/graph/"
    },

    "Dynamic Programming": {
        learn: "https://www.geeksforgeeks.org/dynamic-programming/",
        solve: "https://leetcode.com/tag/dynamic-programming/"
    },

    "Greedy": {
        learn: "https://www.geeksforgeeks.org/greedy-algorithms/",
        solve: "https://leetcode.com/tag/greedy/"
    },

    "Tries": {
        learn: "https://www.geeksforgeeks.org/trie-insert-and-search/",
        solve: "https://leetcode.com/tag/trie/"
    },

    // JAVA

    "Variables": {
        learn: "https://www.geeksforgeeks.org/java-variables/",
        solve: "https://www.hackerrank.com/domains/java"
    },

    "Data Types": {
        learn: "https://www.geeksforgeeks.org/data-types-in-java/",
        solve: "https://www.hackerrank.com/domains/java"
    },

    "Operators": {
        learn: "https://www.geeksforgeeks.org/operators-in-java/",
        solve: "https://www.hackerrank.com/domains/java"
    },

    "Loops": {
        learn: "https://www.geeksforgeeks.org/loops-in-java/",
        solve: "https://www.hackerrank.com/domains/java"
    },

    "Classes & Objects": {
        learn: "https://www.geeksforgeeks.org/classes-objects-java/",
        solve: "https://www.hackerrank.com/domains/java"
    },

    "Inheritance": {
        learn: "https://www.geeksforgeeks.org/inheritance-in-java/",
        solve: "https://www.hackerrank.com/domains/java"
    },

    "Polymorphism": {
        learn: "https://www.geeksforgeeks.org/polymorphism-in-java/",
        solve: "https://www.hackerrank.com/domains/java"
    },

    "Abstraction": {
        learn: "https://www.geeksforgeeks.org/abstraction-in-java-2/",
        solve: "https://www.hackerrank.com/domains/java"
    },

    "Exception Handling": {
        learn: "https://www.geeksforgeeks.org/exceptions-in-java/",
        solve: "https://www.hackerrank.com/domains/java"
    },

    "Collections": {
        learn: "https://www.geeksforgeeks.org/collections-in-java-2/",
        solve: "https://www.hackerrank.com/domains/java"
    },

    "Generics": {
        learn: "https://www.geeksforgeeks.org/generics-in-java/",
        solve: "https://www.hackerrank.com/domains/java"
    },

    "File Handling": {
        learn: "https://www.geeksforgeeks.org/file-handling-in-java/",
        solve: "https://www.hackerrank.com/domains/java"
    },

    "JDBC": {
        learn: "https://www.geeksforgeeks.org/introduction-to-jdbc/",
        solve: "https://www.hackerrank.com/domains/java"
    },

    "Servlets": {
        learn: "https://www.geeksforgeeks.org/introduction-java-servlets/",
        solve: "https://www.javatpoint.com/servlet-tutorial"
    },

    "JSP": {
        learn: "https://www.geeksforgeeks.org/introduction-to-jsp/",
        solve: "https://www.javatpoint.com/jsp-tutorial"
    },

    "Multithreading": {
        learn: "https://www.geeksforgeeks.org/multithreading-in-java/",
        solve: "https://www.hackerrank.com/domains/java"
    },

    // SQL

    "SELECT": { learn: "https://www.geeksforgeeks.org/sql-select-statement/", solve: "https://sqlbolt.com" },
    "WHERE": { learn: "https://www.geeksforgeeks.org/sql-where-clause/", solve: "https://sqlbolt.com" },
    "ORDER BY": { learn: "https://www.geeksforgeeks.org/sql-order-by-clause/", solve: "https://sqlbolt.com" },
    "LIMIT": { learn: "https://www.geeksforgeeks.org/sql-limit-clause/", solve: "https://sqlbolt.com" },
    "GROUP BY": { learn: "https://www.geeksforgeeks.org/sql-group-by/", solve: "https://sqlbolt.com" },
    "HAVING": { learn: "https://www.geeksforgeeks.org/sql-having-clause/", solve: "https://sqlbolt.com" },
    "Aggregate Functions": { learn: "https://www.geeksforgeeks.org/sql-aggregate-functions/", solve: "https://sqlbolt.com" },
    "CASE Statements": { learn: "https://www.geeksforgeeks.org/sql-case-statement/", solve: "https://sqlbolt.com" },
    "INNER JOIN": { learn: "https://www.geeksforgeeks.org/sql-inner-join/", solve: "https://sqlbolt.com" },
    "LEFT JOIN": { learn: "https://www.geeksforgeeks.org/sql-left-join/", solve: "https://sqlbolt.com" },
    "RIGHT JOIN": { learn: "https://www.geeksforgeeks.org/sql-right-join/", solve: "https://sqlbolt.com" },
    "SELF JOIN": { learn: "https://www.geeksforgeeks.org/sql-self-join/", solve: "https://sqlbolt.com" },
    "Subqueries": { learn: "https://www.geeksforgeeks.org/sql-subquery/", solve: "https://sqlbolt.com" },
    "Views": { learn: "https://www.geeksforgeeks.org/sql-views/", solve: "https://sqlbolt.com" },
    "Indexes": { learn: "https://www.geeksforgeeks.org/sql-indexes/", solve: "https://sqlbolt.com" },
    "Normalization": { learn: "https://www.geeksforgeeks.org/database-normalization-normal-forms/", solve: "https://sqlbolt.com" },

    // WEB

    "HTML Basics": { learn: "https://developer.mozilla.org/en-US/docs/Web/HTML", solve: "https://www.w3schools.com/html/exercise.asp" },
    "Forms": { learn: "https://developer.mozilla.org/en-US/docs/Learn/Forms", solve: "https://www.w3schools.com/html/exercise.asp" },
    "Tables": { learn: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table", solve: "https://www.w3schools.com/html/exercise.asp" },
    "Semantic Tags": { learn: "https://developer.mozilla.org/en-US/docs/Glossary/Semantics", solve: "https://www.w3schools.com/html/exercise.asp" },
    "Selectors": { learn: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors", solve: "https://cssbattle.dev" },
    "Flexbox": { learn: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/", solve: "https://flexboxfroggy.com" },
    "Grid": { learn: "https://css-tricks.com/snippets/css/complete-guide-grid/", solve: "https://cssgridgarden.com" },
    "Animations": { learn: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations", solve: "https://cssbattle.dev" },
    "Functions": { learn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions", solve: "https://javascript30.com" },
    "DOM Manipulation": { learn: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model", solve: "https://javascript30.com" },
    "Events": { learn: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events", solve: "https://javascript30.com" },
    "Responsive Design": { learn: "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design", solve: "https://www.frontendmentor.io" },
    "Local Storage": { learn: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage", solve: "https://javascript30.com" },
    "APIs": { learn: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API", solve: "https://github.com/public-apis/public-apis" },
    "Git & GitHub": { learn: "https://guides.github.com/introduction/git-handbook/", solve: "https://learngitbranching.js.org" }
};


// ======================================
// AUTO CREATE BUTTONS
// ======================================

document.querySelectorAll("label").forEach(label => {

    const checkbox =
        label.querySelector("input");

    if (!checkbox) return;

    let topic =
        label.textContent
            .replace(/Learn/g, "")
            .replace(/Solve/g, "")
            .replace(/\s+/g, " ")
            .trim();

    if (topicLinks[topic]) {

        const learnBtn =
            document.createElement("a");

        learnBtn.href =
            topicLinks[topic].learn;

        learnBtn.target = "_blank";

        learnBtn.className =
            "learn-btn";

        learnBtn.textContent =
            "Learn";


        const solveBtn =
            document.createElement("a");

        solveBtn.href =
            topicLinks[topic].solve;

        solveBtn.target = "_blank";

        solveBtn.className =
            "practice-btn";

        solveBtn.textContent =
            "Solve";

        label.appendChild(
            document.createTextNode(" ")
        );

        label.appendChild(learnBtn);

        label.appendChild(
            document.createTextNode(" ")
        );

        label.appendChild(solveBtn);
    }
});