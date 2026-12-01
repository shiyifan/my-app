import { lazy, Suspense, useId, useState } from 'react';

const DeliShopMenu = lazy(() => import('./DeliShopMenu'));

export default function DeliShop() {
  const showId = useId();
  const [showMenu, setShowMenu] = useState(false);

  return (
    <>
      <input id={showId} type="checkbox" checked={showMenu} onChange={() => setShowMenu(s => !s)} />
      <label htmlFor={showId}>Show Menu</label>

      <Suspense fallback={<h4>Menu Loading...</h4>}>{showMenu && <DeliShopMenu />}</Suspense>
    </>
  );
}
