import React from 'react';
import { Calendar, GitCommit, PlusCircle, Star } from 'lucide-react';

interface Release {
  version: string;
  date: string;
  changes: {
    type: string;
    items: { title: string; description: string }[];
  }[];
}

export const ChangelogViewer: React.FC<{ content: string }> = ({ content }) => {
  // Parse the markdown content
  const releases: Release[] = [];
  let currentRelease: Release | null = null;
  let currentChangeType: string = '';

  const lines = content.split('\n');
  for (const line of lines) {
    const versionMatch = line.match(/^## \[([\d.]+)\] - ([\d-]+)/);
    if (versionMatch) {
      if (currentRelease) releases.push(currentRelease);
      currentRelease = {
        version: versionMatch[1],
        date: versionMatch[2],
        changes: []
      };
      continue;
    }

    const typeMatch = line.match(/^### (.*)/);
    if (typeMatch && currentRelease) {
      currentChangeType = typeMatch[1];
      currentRelease.changes.push({ type: currentChangeType, items: [] });
      continue;
    }

    const itemMatch = line.match(/^- \*\*(.*?)\*\*: (.*)/);
    if (itemMatch && currentRelease && currentRelease.changes.length > 0) {
      currentRelease.changes[currentRelease.changes.length - 1].items.push({
        title: itemMatch[1],
        description: itemMatch[2]
      });
      continue;
    }

    const simpleItemMatch = line.match(/^- (.*)/);
    if (simpleItemMatch && currentRelease && currentRelease.changes.length > 0) {
      currentRelease.changes[currentRelease.changes.length - 1].items.push({
        title: '',
        description: simpleItemMatch[1]
      });
    }
  }
  if (currentRelease) releases.push(currentRelease);

  return (
    <div className="relative border-l-2 border-holy-gray/30 pl-6 mr-4 space-y-8 py-4" dir="ltr">
      {releases.map((release, idx) => (
        <div key={release.version} className="relative">
          {/* Timeline Node */}
          <div className="absolute -left-[33px] top-6 w-4 h-4 rounded-full bg-holy-gold border-4 border-holy-black shadow-[0_0_10px_rgba(212,175,55,0.5)] z-10"></div>
          
          <div className="bg-holy-dark/50 border border-holy-gray/50 rounded-xl p-6 shadow-lg hover:border-holy-gold/50 transition-colors text-left">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-6 border-b border-holy-gray/30 pb-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-white font-display tracking-wider">v{release.version}</span>
                {idx === 0 && (
                  <span className="bg-holy-gold/20 text-holy-gold text-xs px-2 py-1 rounded-full font-bold uppercase tracking-wider flex items-center gap-1">
                    <Star className="w-3 h-3" /> Latest
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-sm font-mono">
                <Calendar className="w-4 h-4" />
                {release.date}
              </div>
            </div>

            <div className="space-y-6">
              {release.changes.map((changeGroup, cIdx) => (
                <div key={cIdx}>
                  <h4 className="text-holy-gold font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                    {changeGroup.type === 'Added' ? <PlusCircle className="w-4 h-4" /> : <GitCommit className="w-4 h-4" />}
                    {changeGroup.type}
                  </h4>
                  <ul className="space-y-3">
                    {changeGroup.items.map((item, iIdx) => (
                      <li key={iIdx} className="flex items-start gap-3 text-gray-300 text-sm leading-relaxed">
                        <span className="text-holy-gold/50 mt-1.5">•</span>
                        <div>
                          {item.title && <span className="font-bold text-white mr-1">{item.title}:</span>}
                          <span>{item.description}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
