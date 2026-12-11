import { memo, Suspense, use, useDeferredValue, useEffect, useState, ViewTransition } from 'react';
import { postAlbums } from './requests';
import type { Album } from './data';
import { slowdown } from './utils';

import styles from './Albums.module.scss';
import { Notes, NotesActivity } from './Notes';
import CarBanner from './CarBanner';
import DeliShop from './DeliShop';
import InnerHTML from './InnerHTML';
import FancyBorder from './FancyBorder';
import AlbumPurchase from './AlbumPurchase';

export default function AlbumLoader() {
  const [input, setInput] = useState('');

  return (
    <div>
      <h3 className={styles['title']}>Suspense and Others...</h3>
      <div className={styles['suspense-wrapper']}>
        <div className={styles['suspense-item']}>
          <input type="text" value={input} onChange={e => setInput(e.target.value)} />

          <Suspense fallback={<h3>Loading...</h3>}>
            <Albums suffix={input} />
          </Suspense>
        </div>

        <div className={styles['suspense-item']}>
          <AlbumPurchase />
        </div>

        <div className={styles['suspense-item']}>
          <ViewTransition>
            <Suspense fallback={<h3>...Loading...</h3>}>
              <Quote />
            </Suspense>
          </ViewTransition>
        </div>

        <div className={styles['suspense-item']}>
          <NotesActivity></NotesActivity>
          <Notes></Notes>
        </div>

        <div className={styles['suspense-item']}>
          <CarBanner />
        </div>

        <div className={styles['suspense-item']}>
          <DeliShop></DeliShop>
        </div>

        <div className={styles['suspense-item']}>
          <InnerHTML />
        </div>

        <div className={styles['suspense-item']}>
          <FancyBorder>
            <h1>What's happening?</h1>
          </FancyBorder>
        </div>
      </div>
    </div>
  );
}

function Albums({ suffix }: { suffix: string }) {
  const albums = use<Album[]>(postAlbums(`/albums/${suffix}`));

  if (albums.length === 0) {
    return null;
  }

  const items = albums.map(a => {
    return (
      <li key={a.id}>
        {a.title}({a.year})
      </li>
    );
  });

  return <ul>{items}</ul>;
}

const Quote = memo(function Quote() {
  const styleHref = 'https://fonts.googleapis.com/css2?family=Caveat&display=swap&t=' + Date.now();
  return (
    <>
      <link rel="stylesheet" href={styleHref} precedence="default" />
      <p className={styles['quote']}>The secret of Life</p>
    </>
  );
});
