import { useNavigate, useLocation } from 'react-router';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Trophy, RotateCcw, Home, AlertCircle } from 'lucide-react';

export function ResultScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { total = 10, correct = 0, incorrectQuestionIds = [] } = location.state || {};

  const percentage = Math.round((correct / total) * 100);
  
  const getMessage = () => {
    if (percentage >= 90) return { text: '素晴らしい！', color: 'text-green-600' };
    if (percentage >= 70) return { text: 'よくできました！', color: 'text-blue-600' };
    if (percentage >= 50) return { text: 'もう少し！', color: 'text-orange-600' };
    return { text: '復習しましょう', color: 'text-red-600' };
  };

  const message = getMessage();

  const handleRetryIncorrect = () => {
    navigate('/quiz', {
      state: {
        ...location.state,
        filterQuestionIds: incorrectQuestionIds,
        count: incorrectQuestionIds.length
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* トロフィーアイコン */}
        <div className="flex justify-center mb-6">
          <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${
            percentage >= 70 ? 'from-yellow-400 to-orange-500' : 'from-gray-300 to-gray-400'
          } flex items-center justify-center shadow-lg`}>
            <Trophy className="w-12 h-12 text-white" />
          </div>
        </div>

        {/* 結果カード */}
        <Card className="mb-6 text-center">
          <h1 className={`text-4xl font-bold mb-2 ${message.color}`}>
            {percentage}%
          </h1>
          <p className="text-2xl font-bold text-gray-900 mb-4">
            {message.text}
          </p>
          <div className="flex justify-center gap-8 py-4 border-t border-gray-200 mt-4">
            <div>
              <p className="text-3xl font-bold text-green-600">{correct}</p>
              <p className="text-sm text-gray-600">正解</p>
            </div>
            <div className="w-px bg-gray-200" />
            <div>
              <p className="text-3xl font-bold text-red-600">{total - correct}</p>
              <p className="text-sm text-gray-600">不正解</p>
            </div>
            <div className="w-px bg-gray-200" />
            <div>
              <p className="text-3xl font-bold text-gray-700">{total}</p>
              <p className="text-sm text-gray-600">合計</p>
            </div>
          </div>
        </Card>

        {/* 詳細統計 */}
        <Card className="mb-6">
          <h2 className="text-sm font-semibold text-gray-600 mb-3">正答率</h2>
          <div className="relative w-full h-8 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-1000 ease-out ${
                percentage >= 70 
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
                  : percentage >= 50
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500'
                  : 'bg-gradient-to-r from-red-500 to-orange-500'
              }`}
              style={{ width: `${percentage}%` }}
            />
            <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-gray-700">
              {correct} / {total} 問正解
            </span>
          </div>
        </Card>

        {/* アクションボタン */}
        <div className="space-y-3">
          {incorrectQuestionIds.length > 0 && (
            <Button
              variant="primary"
              size="lg"
              onClick={handleRetryIncorrect}
              className="w-full flex items-center justify-center gap-2"
            >
              <AlertCircle className="w-5 h-5" />
              間違えた問題だけやる（{incorrectQuestionIds.length}問）
            </Button>
          )}

          <Button
            variant={incorrectQuestionIds.length > 0 ? 'secondary' : 'primary'}
            size="lg"
            onClick={() => navigate('/quiz', { state: location.state })}
            className="w-full flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            もう一度挑戦
          </Button>

          <Button
            variant="secondary"
            size="lg"
            onClick={() => navigate('/')}
            className="w-full flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            ホームに戻る
          </Button>
        </div>

        {/* 励ましメッセージ */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            {percentage >= 70 
              ? '🎉 合格ラインです！この調子で頑張りましょう！' 
              : '📚 間違えた問題を復習して、再チャレンジしてみましょう！'}
          </p>
        </div>
      </div>
    </div>
  );
}
