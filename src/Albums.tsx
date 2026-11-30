import { Suspense, use, useDeferredValue, useState } from 'react';
import { postAlbums } from './requests';
import type { Album } from './data';
import { slowdown } from './utils';

import styles from './Albums.module.scss';

export default function AlbumLoader() {
  const [input, setInput] = useState('');
  // const deferredInput = useDeferredValue(input);

  // const isPending = deferredInput !== input;

  return (
    <div>
      <h3>Suspense</h3>
      <div className={styles['suspense-wrapper']}>
        <div className={styles['suspense-item']}>
          <input type="text" value={input} onChange={e => setInput(e.target.value)} />
          {/* {isPending && '...'} */}

          <Suspense fallback={<h3>Loading...</h3>}>
            <Albums suffix={input} />
          </Suspense>
        </div>

        <div className={styles['suspense-item']}>
          <Suspense fallback={<h3>...Loading...</h3>}>
            <Reception />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

function Albums({ suffix }: { suffix: string }) {
  const albums = use<Album[]>(postAlbums(`/albums/${suffix}`));

  const items = albums.map(a => {
    return (
      <li key={a.id}>
        {a.title}({a.year})
      </li>
    );
  });

  return <ul>{items}</ul>;
}

function Reception() {
  return (
    <div>
      <div>
        <button>One</button>
        <span></span>
      </div>
      <div>
        <button>Two</button>
        <span></span>
      </div>
    </div>
  );
}
