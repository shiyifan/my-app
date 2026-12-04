import { use } from 'react';

export default function DeliShopMenu({ menuPromise }: { menuPromise: Promise<string> }) {
  const menu = use(menuPromise);

  return (
    <h3
      ref={domNode => {
        console.log('h3 domNode', domNode);
        return () => console.log('cleanup', domNode);
      }}
    >
      {menu}
    </h3>
  );
}
