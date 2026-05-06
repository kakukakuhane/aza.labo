import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Chip } from '../components/Chip';
import { BottomSheet } from '../components/BottomSheet';
import { Target, Filter, Settings } from 'lucide-react';

export function StartScreen() {
  const navigate = useNavigate();
  const [selectedExam, setSelectedExam] = useState('第77回');
  const [selectedRange, setSelectedRange] = useState('全問');
  const [selectedCategory, setSelectedCategory] = useState('全分野');
  const [questionCount, setQuestionCount] = useState(10);
  const [questionMode, setQuestionMode] = useState<'順番通り' | 'ランダム' | '苦手優先'>('順番通り');
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  const [filterYears, setFilterYears] = useState<string[]>([]);
  const [filterCategories, setFilterCategories] = useState<string[]>([]);
  const [filterTypes, setFilterTypes] = useState<string[]>([]);

  const exams = ['第77回', '第76回', '第75回'];
  const ranges = ['必須問題', '学説A', '学説B', '実地C', '実地D', '全問'];
  const categories = ['全分野', '内科', '外科', '感染症・微生物', '解剖・生理・生化学', '薬理', '病理'];
  const counts = [10, 20, 30, 50, 79];

  const filterYearOptions = ['第75回', '第76回', '第77回'];
  const filterCategoryOptions = ['解剖', '生理', '内科', '外科', '薬理', '病理', '感染症・微生物', '生化学'];
  const filterTypeOptions = ['必須', 'A', 'B', 'C', 'D'];

  const handleStart = () => {
   const handleStart = () => {
  navigate('/quiz', {
    state: {
      exam: selectedExam,
      range: selectedRange,
      category: selectedCategory,
      count: questionCount,
      mode: questionMode
    }
  });
};
  };

  const toggleFilterYear = (year: string) => {
    setFilterYears(prev =>
      prev.includes(year) ? prev.filter(y => y !== year) : [...prev, year]
    );
  };

  const toggleFilterCategory = (category: string) => {
    setFilterCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const toggleFilterType = (type: string) => {
    setFilterTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const handleExtract = () => {
    setIsFilterModalOpen(false);
    navigate('/quiz', {
      state: {
        filterYears,
        filterCategories,
        filterTypes,
        count: questionCount,
        mode: questionMode
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="max-w-md mx-auto px-4 py-8 pb-32">
        {/* ヘッダー */}
        <div className="text-center mb-8 relative">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">模試</h1>
          <p className="text-gray-600">獣医国家試験対策</p>
          <button
            onClick={() => navigate('/admin')}
            className="absolute top-0 right-0 text-xs text-gray-400 hover:text-gray-600 transition-colors flex items-center gap-1"
          >
            <Settings className="w-3 h-3" />
            管理者
          </button>
        </div>

        {/* 回次選択 */}
        <Card className="mb-5">
          <h2 className="text-sm font-semibold text-gray-600 mb-3">回次を選択</h2>
          <select
            value={selectedExam}
            onChange={(e) => setSelectedExam(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {exams.map((exam) => (
              <option key={exam} value={exam}>{exam}</option>
            ))}
          </select>
        </Card>

        {/* 出題範囲 */}
        <Card className="mb-5">
          <h2 className="text-sm font-semibold text-gray-600 mb-3">出題範囲</h2>
          <div className="grid grid-cols-3 gap-2">
            {ranges.map((range) => (
              <button
                key={range}
                onClick={() => setSelectedRange(range)}
                className={`py-3 rounded-xl text-sm font-medium transition-all active:scale-95 ${
                  selectedRange === range
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                    : 'bg-gray-50 text-gray-700 border border-gray-200'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </Card>

        {/* 分野フィルター */}
        <Card className="mb-5">
          <h2 className="text-sm font-semibold text-gray-600 mb-3">分野</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Chip
                key={category}
                label={category}
                selected={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              />
            ))}
          </div>
        </Card>

        {/* 出題数 */}
        <Card className="mb-5">
          <h2 className="text-sm font-semibold text-gray-600 mb-3">出題数</h2>
          <div className="grid grid-cols-5 gap-2">
            {counts.map((count) => (
              <button
                key={count}
                onClick={() => setQuestionCount(count)}
                className={`py-3 rounded-xl text-sm font-medium transition-all active:scale-95 ${
                  questionCount === count
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                    : 'bg-gray-50 text-gray-700 border border-gray-200'
                }`}
              >
                {count}問
              </button>
            ))}
          </div>
        </Card>

        {/* 出題モード */}
        <Card className="mb-5">
          <h2 className="text-sm font-semibold text-gray-600 mb-3">出題モード</h2>
          <div className="space-y-2">
            {(['順番通り', 'ランダム', '苦手優先'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setQuestionMode(mode)}
                className={`w-full flex items-center justify-between p-4 rounded-xl text-sm font-medium transition-all active:scale-98 ${
                  questionMode === mode
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                    : 'bg-gray-50 text-gray-700 border border-gray-200'
                }`}
              >
                <span>{mode}</span>
                {mode === '苦手優先' && <Target className="w-4 h-4" />}
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* 固定CTAボタン */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg">
        <div className="max-w-md mx-auto space-y-2">
          <Button
            variant="primary"
            size="lg"
            onClick={handleStart}
            className="w-full"
          >
            スタート（{questionCount}問）
          </Button>
          <Button
            variant="secondary"
            size="md"
            onClick={() => setIsFilterModalOpen(true)}
            className="w-full flex items-center justify-center gap-2"
          >
            <Filter className="w-5 h-5" />
            問題を抽出
          </Button>
        </div>
      </div>

      {/* 問題抽出モーダル */}
      <BottomSheet
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        title="出題条件を選択"
      >
        <div className="space-y-6 pb-6">
          {/* 年度選択 */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">年度</h3>
            <div className="flex flex-wrap gap-2">
              {filterYearOptions.map((year) => (
                <Chip
                  key={year}
                  label={year}
                  selected={filterYears.includes(year)}
                  onClick={() => toggleFilterYear(year)}
                />
              ))}
            </div>
          </div>

          {/* 分野選択 */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">分野</h3>
            <div className="flex flex-wrap gap-2">
              {filterCategoryOptions.map((category) => (
                <Chip
                  key={category}
                  label={category}
                  selected={filterCategories.includes(category)}
                  onClick={() => toggleFilterCategory(category)}
                />
              ))}
            </div>
          </div>

          {/* 問題タイプ選択 */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">問題タイプ</h3>
            <div className="flex flex-wrap gap-2">
              {filterTypeOptions.map((type) => (
                <Chip
                  key={type}
                  label={type}
                  selected={filterTypes.includes(type)}
                  onClick={() => toggleFilterType(type)}
                />
              ))}
            </div>
          </div>

          {/* 抽出ボタン */}
          <Button
            variant="primary"
            size="lg"
            onClick={handleExtract}
            className="w-full sticky bottom-0"
            disabled={filterYears.length === 0 && filterCategories.length === 0 && filterTypes.length === 0}
          >
            この条件で抽出する
          </Button>
        </div>
      </BottomSheet>
    </div>
  );
}