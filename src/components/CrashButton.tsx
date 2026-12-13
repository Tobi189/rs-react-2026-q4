import { useState } from 'react';

export default function CrashButton() {
  const [shouldCrash, setShouldCrash] = useState(false);

  if (shouldCrash) {
    throw new Error('Test error from the dashboard');
  }

  return (
    <button className="test-button" type="button" onClick={() => setShouldCrash(true)}>
      Test Error Boundary
    </button>
  );
}
