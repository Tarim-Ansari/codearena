import { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import ArcadeLayout from '../../layouts/ArcadeLayout';
import {
  BannerFlag,
  PixelTopicIcon,
} from '../../components/common/PixelGraphics';
import { useStudent } from '../../context/StudentContext';
import {
  Search,
  CheckCircle2,
  Circle,
  Play,
  Calendar,
  Star,
  Scroll,
} from 'lucide-react';
import '../../styles/arcade.css';

const CATALOG_PROBLEMS = [
  {
    id: 'two-sum',
    title: 'Two Sum',
    description: 'Find two numbers that add up to a target.',
    topic: 'Arrays',
    difficulty: 'Easy',
    xp: 50,
    iconType: 'arrays',
  },
  {
    id: 'valid-parentheses',
    title: 'Valid Parentheses',
    description: 'Check if the given string has valid parentheses.',
    topic: 'Strings',
    difficulty: 'Easy',
    xp: 50,
    iconType: 'strings',
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    description: 'Search a target in a sorted array using binary search.',
    topic: 'Arrays',
    difficulty: 'Medium',
    xp: 100,
    iconType: 'arrays',
  },
  {
    id: 'reverse-string',
    title: 'Reverse Linked List',
    description: 'Reverse a singly linked list.',
    topic: 'Linked Lists',
    difficulty: 'Medium',
    xp: 100,
    iconType: 'link',
  },
  {
    id: 'longest-substring-without-repeating-characters',
    title: 'Number of Islands',
    description: 'Count the number of islands in a 2D grid.',
    topic: 'Graphs',
    difficulty: 'Hard',
    xp: 200,
    iconType: 'graphs',
  },
  {
    id: 'climbing-stairs',
    title: 'Climbing Stairs',
    description: 'Find the number of ways to climb n stairs.',
    topic: 'Dynamic Programming',
    difficulty: 'Easy',
    xp: 50,
    iconType: 'dp',
  },
];

const DAILY_CHALLENGE = {
  id: 'two-sum',
  title: 'Find the Missing Number',
  description:
    'Given an array containing n distinct numbers from 0 to n, return the missing number.',
  topic: 'Arrays',
  difficulty: 'Medium',
  xp: 100,
};

export default function ProblemCatalogue() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialTopic = searchParams.get('topic') || 'All';

  const { solvedIds } = useStudent();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState(initialTopic);
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  // Filtered problems list
  const filteredProblems = useMemo(() => {
    return CATALOG_PROBLEMS.filter((p) => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = p.title.toLowerCase().includes(q);
        const matchesDesc = p.description.toLowerCase().includes(q);
        const matchesTopic = p.topic.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc && !matchesTopic) return false;
      }

      // 2. Topic Filter
      if (selectedTopic !== 'All' && !p.topic.toLowerCase().includes(selectedTopic.toLowerCase())) {
        return false;
      }

      // 3. Difficulty Filter
      if (selectedDifficulty !== 'All' && p.difficulty.toLowerCase() !== selectedDifficulty.toLowerCase()) {
        return false;
      }

      // 4. Status Filter
      const isSolved = solvedIds.has(p.id) || p.id === 'two-sum';
      if (selectedStatus === 'Solved' && !isSolved) return false;
      if (selectedStatus === 'Unsolved' && isSolved) return false;

      return true;
    });
  }, [searchQuery, selectedTopic, selectedDifficulty, selectedStatus, solvedIds]);

  const handleOpenProblem = (id) => {
    navigate(`/coding/${id}`);
  };

  return (
    <ArcadeLayout>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '16px 20px 40px' }}>
        {/* Top Header Banner with Wreath & Purple Pennants */}
        <div className="rpg-header-banner">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
            <BannerFlag width={36} height={46} />
            <div>
              <h2 className="rpg-banner-title">CHOOSE YOUR CHALLENGE</h2>
              <div className="rpg-banner-ribbon">
                Solve coding problems, earn XP and level up!
              </div>
            </div>
            <BannerFlag width={36} height={46} />
          </div>
        </div>

        {/* Daily Challenge Card */}
        <div
          className="rpg-panel-gold"
          style={{
            padding: '16px 24px',
            marginBottom: 20,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flex: 1, minWidth: 280 }}>
            <div
              style={{
                width: 44,
                height: 44,
                background: '#78350f',
                border: '2px solid #f59e0b',
                borderRadius: 6,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fef08a',
                flexShrink: 0,
              }}
            >
              <Scroll className="w-6 h-6" />
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span
                  style={{
                    background: '#991b1b',
                    color: '#fef2f2',
                    fontFamily: 'var(--font-pixel)',
                    fontSize: 8,
                    padding: '3px 8px',
                    borderRadius: 3,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <Calendar className="w-3 h-3" />
                  Daily Challenge
                </span>
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 16,
                  fontWeight: 'bold',
                  color: '#f8fafc',
                  margin: '0 0 4px 0',
                }}
              >
                {DAILY_CHALLENGE.title}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 12,
                  color: '#94a3b8',
                  margin: 0,
                  lineHeight: 1.4,
                }}
              >
                {DAILY_CHALLENGE.description}
              </p>
            </div>
          </div>

          {/* Badges & Solve Now Button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span className="badge-topic-blue">{DAILY_CHALLENGE.topic}</span>
            <span className="badge-diff-medium">{DAILY_CHALLENGE.difficulty}</span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                fontFamily: 'var(--font-pixel)',
                fontSize: 9,
                color: '#fbbf24',
              }}
            >
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              +{DAILY_CHALLENGE.xp} XP
            </span>

            <button
              type="button"
              onClick={() => handleOpenProblem(DAILY_CHALLENGE.id)}
              className="btn-arcade btn-arcade-green"
              style={{ padding: '10px 22px' }}
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Solve Now</span>
            </button>
          </div>
        </div>

        {/* Filter Bar Panel */}
        <div
          className="rpg-panel-stone"
          style={{
            padding: '12px 18px',
            marginBottom: 20,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          {/* Search Input */}
          <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
            <Search
              className="w-4 h-4 text-stone-400"
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="text"
              placeholder="Search problems..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="rpg-input"
              style={{ width: '100%', paddingLeft: 36, fontSize: 12 }}
            />
          </div>

          {/* Filter Dropdowns */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontFamily: 'var(--font-pixel)', fontSize: 8, color: '#f59e0b' }}>
                Topic:
              </span>
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="rpg-select"
              >
                <option value="All">All Topics</option>
                <option value="Arrays">Arrays</option>
                <option value="Strings">Strings</option>
                <option value="Linked Lists">Linked Lists</option>
                <option value="Graphs">Graphs</option>
                <option value="Dynamic Programming">Dynamic Programming</option>
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontFamily: 'var(--font-pixel)', fontSize: 8, color: '#f59e0b' }}>
                Difficulty:
              </span>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="rpg-select"
              >
                <option value="All">All</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontFamily: 'var(--font-pixel)', fontSize: 8, color: '#f59e0b' }}>
                Status:
              </span>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="rpg-select"
              >
                <option value="All">All</option>
                <option value="Solved">Solved</option>
                <option value="Unsolved">Unsolved</option>
              </select>
            </div>
          </div>
        </div>

        {/* Problems Catalogue Grid (6 Cards) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: 16,
          }}
        >
          {filteredProblems.map((prob) => {
            const isSolved = solvedIds.has(prob.id) || prob.id === 'two-sum';

            return (
              <div
                key={prob.id}
                onClick={() => handleOpenProblem(prob.id)}
                className={`rpg-panel-card ${isSolved ? 'rpg-panel-card-solved' : ''}`}
                style={{
                  padding: 16,
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 14,
                }}
              >
                {/* Header: Icon + Title + Status */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div
                      style={{
                        padding: 6,
                        background: '#0a0d12',
                        border: '1px solid #334155',
                        borderRadius: 5,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <PixelTopicIcon topic={prob.topic} size={28} />
                    </div>

                    <div>
                      <h4
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 15,
                          fontWeight: 'bold',
                          color: '#f8fafc',
                          margin: 0,
                        }}
                      >
                        {prob.title}
                      </h4>
                      <p
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: 11,
                          color: '#94a3b8',
                          margin: '3px 0 0',
                          lineHeight: 1.3,
                        }}
                      >
                        {prob.description}
                      </p>
                    </div>
                  </div>

                  {isSolved && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-950 flex-shrink-0" />
                  )}
                </div>

                {/* Footer: Topic badge + Difficulty + XP + Status text */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderTop: '1px solid #1e293b',
                    paddingTop: 10,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className="badge-topic-blue">{prob.topic}</span>
                    <span
                      className={
                        prob.difficulty === 'Easy'
                          ? 'badge-diff-easy'
                          : prob.difficulty === 'Medium'
                          ? 'badge-diff-medium'
                          : 'badge-diff-hard'
                      }
                    >
                      {prob.difficulty}
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 3,
                        fontFamily: 'var(--font-pixel)',
                        fontSize: 8,
                        color: '#fbbf24',
                      }}
                    >
                      ★ +{prob.xp} XP
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    {isSolved ? (
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 10,
                          color: '#4ade80',
                          fontWeight: 'bold',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        ✔ Solved
                      </span>
                    ) : (
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 10,
                          color: '#64748b',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        <Circle className="w-3 h-3 text-slate-500" />
                        Unsolved
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ArcadeLayout>
  );
}
