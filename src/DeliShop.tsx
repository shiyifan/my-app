import { Activity, lazy, Suspense, use, useId, useState, useTransition } from 'react';
import { ApiKeyContext } from './contexts';
import DeliShopMenu from './DeliShopMenu';
import { refetchMenu, requestForMenu } from './requests';

// const DeliShopMenu = lazy(() => import('./DeliShopMenu'));

export default function DeliShop() {
  const showId = useId();
  const [showMenu, setShowMenu] = useState(false);

  const [menuPromise, setMenuPromise] = useState(() => {
    console.log('menu promise first');
    return requestForMenu();
  });
  const [isPending, startT] = useTransition();

  return (
    <>
      <input id={showId} type="checkbox" checked={showMenu} onChange={() => setShowMenu(s => !s)} />
      <label htmlFor={showId}>Show Menu</label>
      <button
        disabled={isPending}
        onClick={() => {
          startT(() => setMenuPromise(refetchMenu()));
        }}
      >
        Refresh{isPending && '...'}
      </button>
      <Suspense fallback={<h4>Menu Loading...</h4>}>{showMenu && <DeliShopMenu menuPromise={menuPromise} />}</Suspense>
    </>
  );
}
