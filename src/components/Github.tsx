import React, { useState, useEffect } from "react";
import { Star, BookOpen, ExternalLink, Activity } from "lucide-react";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";
import LoadingSkeleton from "./LoadingSkeleton";
import { fetchGitHubData } from "../utils/githubApi";
import type { GitHubStats } from "../utils/githubApi";

export const Github: React.FC = () => {
  const [data, setData] = useState<GitHubStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const stats = await fetchGitHubData("shaiksana01");
        setData(stats);
      } catch (err) {
        setError("Could not load GitHub statistics");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Emulate contribution grid data
  const renderContribCells = () => {
    const totalCells = 52 * 7;
    const cells = [];
    
    for (let i = 0; i < totalCells; i++) {
      let level = "level-0";
      // Emulate contribution densities
      if (i % 7 === 0 || i % 13 === 0) level = "bg-accent-purple/10";
      else if (i % 11 === 0 || i % 17 === 0) level = "bg-accent-purple/30";
      else if (i % 19 === 0) level = "bg-accent-purple/60";
      else if (i % 23 === 0) level = "bg-accent-purple";
      
      cells.push(
        <div 
          key={i} 
          className={`aspect-square rounded-[1px] w-full min-w-[3px] transition-colors duration-300 ${level}`}
        />
      );
    }
    return cells;
  };

  return (
    <section id="github" className="relative z-10 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="GitHub Activity" subtitle="My public repositories and contributions overview." />

        <GlassCard glowColor="purple" className="max-w-4xl mx-auto border-accent-purple/20 bg-gradient-to-br from-bg-secondary/40 to-bg-primary/20">
          {loading ? (
            <LoadingSkeleton />
          ) : error || !data ? (
            <div className="text-center py-12 text-text-secondary">
              <p>{error || "Failed to load profile metrics."}</p>
            </div>
          ) : (
            <div className="space-y-8 text-left">
              {/* Dashboard Profile Header */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-white/5 pb-6">
                <div className="flex items-center gap-4">
                  <div className="relative p-0.5 rounded-full bg-gradient-to-tr from-accent-purple to-accent-green">
                    <img 
                      src={data.profile.avatar_url} 
                      alt={data.profile.name} 
                      className="w-16 h-16 rounded-full border-2 border-bg-secondary object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-xl text-white">{data.profile.name}</h3>
                    <p className="font-mono text-xs text-accent-purple">@{data.profile.login}</p>
                    <p className="text-xs text-text-muted mt-1 font-body">{data.profile.bio}</p>
                  </div>
                </div>
                
                <a
                  href={data.profile.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-gradient-to-r from-accent-purple to-accent-green text-white font-body font-bold text-xs rounded-xl px-4 py-2.5 hover:shadow-[0_0_15px_rgba(139,92,246,0.25)] transition-all duration-300 active:scale-95"
                >
                  <span>View GitHub Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* General Stats row */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white/[0.015] border border-white/5 rounded-xl p-3 text-center flex flex-col justify-center font-mono">
                  <span className="text-2xl font-bold text-white">{data.profile.public_repos}</span>
                  <span className="text-[10px] text-text-muted uppercase tracking-wider mt-1">Repositories</span>
                </div>
                <div className="bg-white/[0.015] border border-white/5 rounded-xl p-3 text-center flex flex-col justify-center font-mono">
                  <span className="text-2xl font-bold text-white">{data.profile.followers}</span>
                  <span className="text-[10px] text-text-muted uppercase tracking-wider mt-1">Followers</span>
                </div>
                <div className="bg-white/[0.015] border border-white/5 rounded-xl p-3 text-center flex flex-col justify-center font-mono">
                  <span className="text-2xl font-bold text-white">{data.profile.following}</span>
                  <span className="text-[10px] text-text-muted uppercase tracking-wider mt-1">Following</span>
                </div>
              </div>

              {/* Detailed split: Left (languages), Right (repos & calendar) */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
                {/* Top Languages list */}
                <div className="md:col-span-4 space-y-4">
                  <h4 className="text-xs font-bold font-heading tracking-widest text-white uppercase flex items-center gap-1.5">
                    <Activity className="w-4 h-4 text-accent-purple" />
                    Top Languages
                  </h4>
                  <div className="space-y-3 font-body">
                    {data.languages.map((lang) => (
                      <div key={lang.name} className="bg-white/[0.015] border border-white/5 px-4 py-2.5 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lang.color }} />
                          <span className="text-sm font-semibold text-text-secondary">{lang.name}</span>
                        </div>
                        <span className="text-xs font-mono text-text-muted">{lang.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Latest Repos & Mock Calendar Grid */}
                <div className="md:col-span-8 space-y-6">
                  {/* Pinned / Latest Repositories */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold font-heading tracking-widest text-white uppercase flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-accent-green" />
                      Latest Repositories
                    </h4>
                    <div className="space-y-2.5">
                      {data.repos.map((repo) => (
                        <div key={repo.id} className="bg-white/[0.01] border border-white/5 px-4 py-3 rounded-xl flex items-center justify-between hover:bg-white/[0.02] transition-colors duration-200">
                          <div className="space-y-1">
                            <a 
                              href={repo.html_url} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="text-sm font-bold text-white hover:text-accent-purple transition-colors flex items-center gap-1"
                            >
                              <span>{repo.name}</span>
                            </a>
                            <p className="text-xs text-text-muted max-w-[400px] truncate">{repo.description || "Project node code repository."}</p>
                          </div>
                          <div className="flex items-center gap-3 text-xs font-mono text-text-muted">
                            <span className="flex items-center gap-0.5">
                              <span className="w-2 h-2 rounded-full bg-accent-purple inline-block" />
                              {repo.language || "Python"}
                            </span>
                            <span className="flex items-center gap-0.5">
                              <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                              {repo.stargazers_count}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Contribution mock grid calendar */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold font-heading tracking-widest text-white uppercase">
                      Contributions Calendar
                    </h4>
                    <div className="border border-white/5 bg-white/[0.005] rounded-xl p-4 overflow-x-auto">
                      <div className="grid grid-flow-col grid-rows-7 gap-1 min-w-[500px]">
                        {renderContribCells()}
                      </div>
                      <div className="flex items-center justify-between text-[9px] text-text-muted font-mono mt-3">
                        <span>Less commits</span>
                        <div className="flex gap-1 items-center">
                          <div className="w-2.5 h-2.5 bg-white/5 rounded-[1px]" />
                          <div className="w-2.5 h-2.5 bg-accent-purple/10 rounded-[1px]" />
                          <div className="w-2.5 h-2.5 bg-accent-purple/35 rounded-[1px]" />
                          <div className="w-2.5 h-2.5 bg-accent-purple/75 rounded-[1px]" />
                          <div className="w-2.5 h-2.5 bg-accent-purple rounded-[1px]" />
                        </div>
                        <span>More commits</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          )}
        </GlassCard>
      </div>
    </section>
  );
};
export default Github;
