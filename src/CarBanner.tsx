import { Activity, useState } from 'react';
import { slowdown } from './utils';

export default function CarBanner() {
  const [current, setCurrent] = useState<'benz' | 'audi'>('benz');

  const cars = [];
  for (let i = 0; i < 10; i++) {
    cars.push(<CarItems key={i} />);
  }

  return (
    <div>
      <button onClick={() => setCurrent('benz')}>Benz</button>
      <button onClick={() => setCurrent('audi')}>Audi</button>
      <hr />

      {current === 'benz' && <h4>Benz, from Germen</h4>}

      <Activity mode={current === 'audi' ? 'visible' : 'hidden'}>
        <ul>{cars}</ul>
      </Activity>
    </div>
  );
}

function CarItems() {
  slowdown(200);
  return <li>Audi A5</li>;
}
