import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Card } from '../components/Card';
import { Chip } from '../components/Chip';
import { Button } from '../components/Button';
import { ArrowLeft, TrendingUp, AlertTriangle } from 'lucide-react';

interface QuestionStats {
  id: number;
  category?: string;
  year?: string;
  type?: string;
  unknownCount: number;
  correctRate: number;
}

export function AdminDashboard() {
  const navigate = useNavigate();
  const [filterYear, setFilterYear] = useState<string>('');
  const [filterCategory, setFilterCategory] = useState<string>('');
  const [filterType, setFilterType] = useState<string>('');
  const [questionStats, setQuestionStats] = useState<QuestionStats[]>([]);

  const yearOptions = ['第75回', '第76回', '第77回'];
  const categoryOptions = ['解剖', '生理', '内科', '外科', '薬理', '病理', '感染症・微生物', '生化学'];
  const typeOptions = ['必須', 'A', 'B', 'C', 'D'];

  useEffect(() => {
    const stored = localStorage.getItem('unknownQuestions');
    const unknownData = stored ? JSON.parse(stored) : {};

    const stats: QuestionStats[] = [];
    for (let i = 1; i <= 79; i++) {
      const unknownCount = unknownData[i] || 0;
      stats.push({
        id: i,
        category: getCategoryForQuestion(i),
        year: getYearForQuestion(i),
        type: getTypeForQuestion(i),
        unknownCount,
        correctRate: calculateCorrectRate(i, unknownCount)
      });
    }

    setQuestionStats(stats.sort((a, b) => b.unknownCount - a.unknownCount));
  }, []);

  const getCategoryForQuestion = (id: number): string => {
    const categories = ['解剖', '生理', '生化学', '薬理', '病理', '中毒', '免疫', 'ウイルス', '細菌', '寄生虫', '公衆衛生', '臨床'];
    return categories[id % categories.length];
  };

  const getYearForQuestion = (id: number): string => {
    if (id <= 25) return '第75回';
    if (id <= 50) return '第76回';
    return '第77回';
  };

  const getTypeForQuestion = (id: number): string => {
    const types = ['必須', 'A', 'B', 'C', 'D'];
    return types[id % types.length];
  };

  const calculateCorrectRate = (id: number, unknownCount: number): number => {
    return Math.max(0, 100 - unknownCount * 5);
  };

  const getDifficultyStars = (unknownCount: number): number => {
    if (unknownCount >= 10) return 5;
    if (unknownCount >= 7) return 4;
    if (unknownCount >= 5) return 3;
    if (unknownCount >= 3) return 2;
    if (unknownCount >= 1) return 1;
    return 0;
  };

  const filteredStats = questionStats.filter(stat => {
    if (filterYear && stat.year !== filterYear) return false;
    if (filterCategory && stat.category !== filterCategory) return false;
    if (filterType && stat.type !== filterType) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-6 pb-24">
        {/* ヘッダー */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            ホームに戻る
          </button>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">管理者ダッシュボード</h1>
          <p className="text-gray-600">問題の統計情報と難易度分析</p>
        </div>

        {/* フィルター */}
        <Card className="mb-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">フィルター</h2>

          <div className="space-y-4">
            <div>
              <h3 className="text-xs font-semibold text-gray-600 mb-2">年度</h3>
              <div className="flex flex-wrap gap-2">
                <Chip
                  label="すべて"
                  selected={filterYear === ''}
                  onClick={() => setFilterYear('')}
                />
                {yearOptions.map((year) => (
                  <Chip
                    key={year}
                    label={year}
                    selected={filterYear === year}
                    onClick={() => setFilterYear(year)}
                  />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-gray-600 mb-2">分野</h3>
              <div className="flex flex-wrap gap-2">
                <Chip
                  label="すべて"
                  selected={filterCategory === ''}
                  onClick={() => setFilterCategory('')}
                />
                {categoryOptions.map((category) => (
                  <Chip
                    key={category}
                    label={category}
                    selected={filterCategory === category}
                    onClick={() => setFilterCategory(category)}
                  />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-gray-600 mb-2">タイプ</h3>
              <div className="flex flex-wrap gap-2">
                <Chip
                  label="すべて"
                  selected={filterType === ''}
                  onClick={() => setFilterType('')}
                />
                {typeOptions.map((type) => (
                  <Chip
                    key={type}
                    label={type}
                    selected={filterType === type}
                    onClick={() => setFilterType(type)}
                  />
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* 難問ランキング */}
        <Card className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-red-500" />
            <h2 className="text-lg font-bold text-gray-900">難問ランキング TOP10</h2>
          </div>
          <div className="space-y-3">
            {filteredStats.slice(0, 10).map((stat, index) => (
              <div
                key={stat.id}
                className={`p-4 rounded-xl border-2 transition-all ${
                  index < 3
                    ? 'bg-gradient-to-r from-red-50 to-orange-50 border-red-200'
                    : 'bg-white border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        index === 0
                          ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white'
                          : index === 1
                          ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-white'
                          : index === 2
                          ? 'bg-gradient-to-br from-orange-400 to-orange-600 text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      {index + 1}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-gray-900">QID: {stat.id}</span>
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                          {stat.category}
                        </span>
                        <span className="text-xs text-gray-500">{stat.year}</span>
                      </div>
                      <div className="flex items-center gap-4 mt-1">
                        <div className="flex items-center gap-1 text-xs text-gray-600">
                          <AlertTriangle className="w-3 h-3 text-red-500" />
                          わからない: <span className="font-bold text-red-600">{stat.unknownCount}回</span>
                        </div>
                        <div className="text-xs text-gray-600">
                          正答率: <span className="font-bold text-green-600">{stat.correctRate}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-2 h-6 rounded-sm ${
                          i < getDifficultyStars(stat.unknownCount)
                            ? 'bg-gradient-to-t from-red-500 to-orange-400'
                            : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* 問題一覧テーブル */}
        <Card>
          <h2 className="text-lg font-bold text-gray-900 mb-4">問題一覧</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-2 font-semibold text-gray-700">ID</th>
                  <th className="text-left py-3 px-2 font-semibold text-gray-700">年度</th>
                  <th className="text-left py-3 px-2 font-semibold text-gray-700">分野</th>
                  <th className="text-left py-3 px-2 font-semibold text-gray-700">タイプ</th>
                  <th className="text-right py-3 px-2 font-semibold text-gray-700">わからない</th>
                  <th className="text-right py-3 px-2 font-semibold text-gray-700">正答率</th>
                  <th className="text-center py-3 px-2 font-semibold text-gray-700">難易度</th>
                </tr>
              </thead>
              <tbody>
                {filteredStats.map((stat) => (
                  <tr key={stat.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-2 font-mono font-bold text-gray-900">{stat.id}</td>
                    <td className="py-3 px-2 text-gray-600">{stat.year}</td>
                    <td className="py-3 px-2">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                        {stat.category}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-gray-600">{stat.type}</td>
                    <td className="py-3 px-2 text-right">
                      <span className="font-bold text-red-600">{stat.unknownCount}</span>
                    </td>
                    <td className="py-3 px-2 text-right">
                      <span className="font-bold text-green-600">{stat.correctRate}%</span>
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex justify-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className={`w-1.5 h-4 rounded-sm ${
                              i < getDifficultyStars(stat.unknownCount)
                                ? 'bg-red-500'
                                : 'bg-gray-200'
                            }`}
                          />
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
