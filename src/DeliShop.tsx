import { lazy, Suspense, use, useId, useState } from 'react';
import { ApiKeyContext } from './contexts';
import DeliShopMenu from './DeliShopMenu';

// const DeliShopMenu = lazy(() => import('./DeliShopMenu'));

export default function DeliShop() {
  const showId = useId();
  const [showMenu, setShowMenu] = useState(false);

  const apiKey = use(ApiKeyContext).apiKey;

  return (
    <>
      <input id={showId} type="checkbox" checked={showMenu} onChange={() => setShowMenu(s => !s)} />
      <label htmlFor={showId}>Show Menu</label>({apiKey})
      <Suspense fallback={<h4>Menu Loading...</h4>}>{showMenu && <DeliShopMenu />}</Suspense>
    </>
  );
}
