const context = require.context("../content/journal", false, /\.md$/);

export const journalSources = context.keys().sort().map(context);
