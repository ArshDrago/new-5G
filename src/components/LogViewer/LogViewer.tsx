import React from 'react';

interface LogViewerProps {
  log: string;      // Full log content as a single string
  showLog: boolean;
}

interface LogLineProps {
  line: string;
}

const LogLine: React.FC<LogLineProps> = ({ line }) => {
  // Correct regex to match [timestamp] [module] [level] message
  // \[(.*?)\] matches anything inside square brackets (non-greedy)
  // then a space, repeated 3 times, then capture rest of line as message
  const match = line.match(/^\[(.*?)\]\s\[(.*?)\]\s\[(.*?)\]\s(.*)$/);

  if (!match) {
    // If line doesn't match format, render as plain text with a subtle style
    return (
      <div className="text-gray-400 whitespace-pre-wrap">
        {line}
      </div>
    );
  }

  const [, timestamp, modulePart, level, message] = match;

  // Split message by square-bracketed sections so you can color bracketed parts
  const messageParts = message.split(/(\[.*?\])/g);

  return (
    <div className="whitespace-pre-wrap">
      <b className="text-gray-500 select-text">[{timestamp}]</b>
      <b className="text-blue-500 select-text"> [{modulePart}]</b>
      <b
        className={`select-text ${
          level.toLowerCase() === 'error'
            ? 'text-red-600'
            : level.toLowerCase().includes('warn')
            ? 'text-yellow-600'
            : 'text-green-600'
        }`}
      >
        {' '}
        [{level}]
      </b>
      <b>{' '}</b>
      {messageParts.map((part, i) =>
        part.startsWith('[') ? (
          <b key={i} className="text-orange-500 select-text">
            {part}
          </b>
        ) : (
          <b key={i} className="select-text">
            {part}
          </b>
        )
      )}
    </div>
  );
};

export const LogViewer: React.FC<LogViewerProps> = ({ log, showLog }) => {
  const logRef = React.useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when log changes
  React.useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [log]);

  if (!showLog) return null;

  return (
    <div
      ref={logRef}
      className="p-4 h-64 overflow-auto text-lg whitespace-pre-wrap font-mono bg-gray-50 dark:bg-gray-900 rounded-md border border-gray-200 dark:border-gray-700"
    >
      {log
        .split(/\r?\n/)
        .filter(line => line.trim() !== '') // remove empty lines
        .map((line, index) => (
          <LogLine key={index} line={line} />
        ))}
    </div>
  );
};
