import fetch from 'node-fetch';

export const resolvers = {
  Query: {
    repositories: async (_, { first }) => {
      try {
        // Get the GitHub token from environment
        const token = process.env.GITHUB_TOKEN;
        if (!token) throw new Error("GitHub token missing");

        // Fetch repositories of the authenticated user
        const response = await fetch(
          `https://api.github.com/user/repos?sort=updated&per_page=${first}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: 'application/vnd.github.v3+json',
            },
          }
        );

        const data = await response.json();

        // Map GitHub API response to our Repository type
        return data.map(repo => ({
          id: repo.id.toString(),
          name: repo.name,
          description: repo.description || "",
          language: repo.language || "N/A",
          stars: repo.stargazers_count,
          lastUpdated: repo.updated_at,
          private: repo.private,
          defaultBranch: repo.default_branch,
          url: repo.html_url
        }));
      } catch (err) {
        console.error(err);
        throw new Error("Failed to fetch repositories");
      }
    },
  },
};
