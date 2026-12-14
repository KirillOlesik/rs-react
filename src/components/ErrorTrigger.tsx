import { useState } from 'react';

export function ErrorTrigger() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Test error from ErrorTrigger button');
  }

  return (
    <button type="button" className="debug-trigger" onClick={() => setShouldThrow(true)}>
      Test: trigger error
    </button>
  );
}
