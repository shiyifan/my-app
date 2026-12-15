import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { slowdown } from './utils';

export default function PrintPage() {
  const [waterMark, setWaterMark] = useState('');

  useEffect(() => {
    function beforePrint() {
      flushSync(() => {
        setWaterMark(' __{WATERMARK}__');
      });
    }
    function afterPrint() {
      setWaterMark('');
    }

    window.addEventListener('beforeprint', beforePrint);
    window.addEventListener('afterprint', afterPrint);

    return () => {
      window.removeEventListener('beforeprint', beforePrint);
      window.removeEventListener('afterprint', afterPrint);
    };
  }, []);

  return (
    <>
      <h1>Hello Print{waterMark}</h1>
      <button onClick={() => window.print()}>Print</button>
    </>
  );
}
