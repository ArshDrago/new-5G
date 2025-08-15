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
      <div className="text-gray-400 dark:text-gray-300 whitespace-pre-wrap">
        {line}
      </div>
    );
  }

  const [, timestamp, modulePart, level, message] = match;

  // Split message by square-bracketed sections so you can color bracketed parts
  const messageParts = message.split(/(\[.*?\])/g);

  return (
    <div className="whitespace-pre-wrap">
      <b className="text-gray-500 dark:text-gray-400 select-text">[{timestamp}]</b>
      <b className="text-blue-500 dark:text-blue-400 select-text"> [{modulePart}]</b>
      <b
        className={`select-text ${
          level.toLowerCase() === 'error'
            ? 'text-red-600 dark:text-red-400'
            : level.toLowerCase().includes('warn')
            ? 'text-yellow-600 dark:text-yellow-400'
            : 'text-green-600 dark:text-green-400'
        }`}
      >
        {' '}
        [{level}]
      </b>
      <b className="text-gray-300 dark:text-gray-200">{' '}</b>
      {messageParts.map((part, i) =>
        part.startsWith('[') ? (
          <b key={i} className="text-orange-500 dark:text-orange-400 select-text">
            {part}
          </b>
        ) : (
          <b key={i} className="text-gray-200 dark:text-gray-100 select-text">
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
      className="p-4 h-64 overflow-auto text-lg whitespace-pre-wrap font-mono bg-gray-900 dark:bg-gray-800 rounded-md border border-gray-700 dark:border-gray-600 text-white"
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
