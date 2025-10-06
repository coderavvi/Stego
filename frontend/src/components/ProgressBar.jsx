import React from 'react';

function ProgressBar({ progress, message }) {
  const isIndeterminate = progress === undefined;
  return (
    <div className="w-full space-y-2 mt-4">
      <p className="text-center text-lg text-blue-700 font-semibold mb-1">
        {message}
      </p>
      <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden shadow">
        {isIndeterminate ? (
          <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 animate-pulse rounded-full" />
        ) : (
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 rounded-full"
            style={{ width: `${progress}%` }}
          />
        )}
      </div>
      {!isIndeterminate && (
        <p className="text-center text-sm text-gray-500 font-medium mt-1">
          {progress}%
        </p>
      )}
    </div>
  );
}

export default ProgressBar;
