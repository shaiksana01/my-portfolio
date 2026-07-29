export interface GitHubProfile {
  name: string;
  login: string;
  avatar_url: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  updated_at: string;
}

export interface GitHubStats {
  profile: GitHubProfile;
  repos: GitHubRepo[];
  languages: { name: string; percentage: number; color: string }[];
  totalStars: number;
}

// Fallback high-fidelity mock dataset matching Shaik Sana's profile
export const fallbackGitHubData: GitHubStats = {
  profile: {
    name: "Shaik Sana",
    login: "shaiksana01",
    avatar_url: "https://images.unsplash.com/photo-1618401471353-b98aedd07871?q=80&w=150&auto=format&fit=crop",
    bio: "Backend Developer Intern | Full Stack Developer | CSE (AI & ML) Student",
    public_repos: 1,
    followers: 12,
    following: 15,
    html_url: "https://github.com/shaiksana01",
  },
  repos: [
    {
      id: 1,
      name: "Crime-Investigation-System",
      description: "A Python-based cybercrime investigation platform designed to streamline evidence collection and workflows.",
      html_url: "https://github.com/shaiksana01/Crime-Investigation-System",
      stargazers_count: 2,
      forks_count: 1,
      language: "Python",
      updated_at: "2026-07-15T12:00:00Z",
    }
  ],
  languages: [
    { name: "Python", percentage: 82, color: "#3572A5" },
    { name: "CSS", percentage: 11, color: "#563d7c" },
    { name: "HTML", percentage: 7, color: "#e34c26" }
  ],
  totalStars: 2
};

const languageColorMap: Record<string, string> = {
  Python: "#3572A5",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  CSS: "#563d7c",
  PHP: "#4F5D95",
  Shell: "#89e051",
  SQL: "#e38c00"
};

export const fetchGitHubData = async (username: string): Promise<GitHubStats> => {
  try {
    const profileResponse = await fetch(`https://api.github.com/users/${username}`);
    if (!profileResponse.ok) throw new Error("GitHub profile not found");
    const profile: GitHubProfile = await profileResponse.json();

    const reposResponse = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`);
    if (!reposResponse.ok) throw new Error("GitHub repositories not found");
    const repos: GitHubRepo[] = await reposResponse.json();

    // Compute language statistics
    const languageCounts: Record<string, number> = {};
    let totalStars = 0;
    let validRepoCount = 0;

    repos.forEach((repo) => {
      totalStars += repo.stargazers_count;
      if (repo.language) {
        languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
        validRepoCount++;
      }
    });

    const languages = Object.entries(languageCounts)
      .map(([name, count]) => {
        const percentage = Math.round((count / (validRepoCount || 1)) * 100);
        const color = languageColorMap[name] || "#8b5cf6";
        return { name, percentage, color };
      })
      .sort((a, b) => b.percentage - a.percentage);

    return {
      profile,
      repos,
      languages: languages.length > 0 ? languages : fallbackGitHubData.languages,
      totalStars
    };
  } catch (error) {
    console.warn("GitHub API error - utilizing fallback mock data:", error);
    return fallbackGitHubData;
  }
};
