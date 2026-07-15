import { GitHubProfile, GitHubRepo, LanguageStats } from '../types';

const GITHUB_API = 'https://api.github.com';

const githubHeaders = {
  'Accept': 'application/vnd.github.v3+json',
};

async function githubFetch<T>(url: string): Promise<T> {
  const response = await fetch(url, { headers: githubHeaders });
  if (!response.ok) {
    if (response.status === 404) throw new Error('GitHub user not found');
    if (response.status === 403) throw new Error('GitHub API rate limit exceeded. Please try again later.');
    throw new Error('Failed to fetch data from GitHub');
  }
  return response.json();
}

export const githubService = {
  async getProfile(username: string): Promise<GitHubProfile> {
    return githubFetch<GitHubProfile>(`${GITHUB_API}/users/${username}`);
  },

  async getRepositories(username: string): Promise<GitHubRepo[]> {
    return githubFetch<GitHubRepo[]>(`${GITHUB_API}/users/${username}/repos?per_page=100&sort=updated`);
  },

  async getLanguages(username: string): Promise<LanguageStats> {
    const repos = await this.getRepositories(username);
    const aggregated: LanguageStats = {};

    await Promise.allSettled(
      repos.map(async (repo) => {
        if (!repo.languages_url) return;
        try {
          const languages = await githubFetch<LanguageStats>(repo.languages_url);
          Object.entries(languages).forEach(([lang, bytes]) => {
            aggregated[lang] = (aggregated[lang] || 0) + bytes;
          });
        } catch {
          // skip failed repos
        }
      })
    );

    return aggregated;
  },
};
