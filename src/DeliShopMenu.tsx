import { use } from 'react';
import { requestForMenu } from './requests';

export default function DeliShopMenu() {
  let menu;
  try {
    menu = use(requestForMenu());
  } catch (err) {
    console.log('use catch: ', err);
    throw err;
  }

  return <h3>{menu}</h3>;
}

// 手动增加loading的时长
// await new Promise(r => setTimeout(r, 2000));
