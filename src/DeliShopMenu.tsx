import { use } from 'react';

export default function DeliShopMenu({ menuPromise }: { menuPromise: Promise<string> }) {
  const menu = use(menuPromise);

  return <h3>{menu}</h3>;
}
