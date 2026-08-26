interface Question {
  qid: string;
  questionText: string;
  type: string;
  choices: null | string[];
  isRequired: boolean;
}

interface Props {
  question: Question;
  value: string;
}

export default function AnswerField({ question, value }: Props) {
  if (question.type === "mcq" && question.choices) {
    return (
      <div className="flex flex-col gap-2 pl-2">
        {question.choices.map((choice) => (
          <label
            key={choice}
            className="flex items-center gap-2 cursor-pointer"
          >
            <input
              type="radio"
              name={question.qid}
              value={choice}
              readOnly
              checked={value === choice}
              className="accent-(--color-alt)"
            />
            <span className="text-sm ds-text-primary">{choice}</span>
          </label>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      <textarea
        value={value?? ""}
        readOnly
        rows={4}
        className="w-full border ds-border-gray rounded-md px-3 py-2 outline-none ds-text-primary text-sm ds-bg resize-none"
      />
      <div className="text-right">
        <span className="text-xs ds-text-secondary">{value.length}/500</span>
      </div>
    </div>
  );
}
