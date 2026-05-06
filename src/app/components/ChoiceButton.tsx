interface ChoiceButtonProps {
  label: string;
  number: number;
  selected?: boolean;
  correct?: boolean;
  incorrect?: boolean;
  onClick?: () => void;
  disabled?: boolean;
}

export function ChoiceButton({ 
  label, 
  number, 
  selected = false, 
  correct = false, 
  incorrect = false, 
  onClick,
  disabled = false 
}: ChoiceButtonProps) {
  const getStyles = () => {
    if (correct) {
      return 'bg-green-50 border-green-500 text-green-900';
    }
    if (incorrect) {
      return 'bg-red-50 border-red-500 text-red-900';
    }
    if (selected) {
      return 'bg-blue-50 border-blue-500 text-blue-900';
    }
    return 'bg-white border-gray-200 text-gray-800';
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full text-left p-4 rounded-xl border-2 transition-all active:scale-98 disabled:cursor-not-allowed ${getStyles()}`}
    >
      <div className="flex items-start gap-3">
        <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
          correct ? 'bg-green-500 text-white' :
          incorrect ? 'bg-red-500 text-white' :
          selected ? 'bg-blue-500 text-white' :
          'bg-gray-200 text-gray-600'
        }`}>
          {number}
        </div>
        <div className="flex-1 pt-0.5">{label}</div>
      </div>
    </button>
  );
}
