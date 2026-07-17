const prBody = process.env.PR_BODY || "";

const noAiSelected =
  prBody.includes("- [x] I did not use AI-generated assistance") ||
  prBody.includes("- [X] I did not use AI-generated assistance");

const aiUsedSelected =
  prBody.includes("- [x] I used AI-generated assistance") ||
  prBody.includes("- [X] I used AI-generated assistance");

if (!noAiSelected && !aiUsedSelected) {
  console.error(
    "AI disclosure check failed: Select one AI disclosure option in the pull request description."
  );
  process.exit(1);
}

if (noAiSelected && aiUsedSelected) {
  console.error(
    "AI disclosure check failed: Select only one AI disclosure option."
  );
  process.exit(1);
}

console.log("AI disclosure requirement completed.");
