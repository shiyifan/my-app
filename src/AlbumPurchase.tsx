import { useActionState, useId, type SubmitEvent } from 'react';
import chalk from 'chalk';
import { useFormStatus } from 'react-dom';
import styles from './AlbumPurchase.module.scss';

export default function AlbumPurchase() {
  const [] = useActionState(purchaseReducer, {});

  return (
    <form action={purchase} className={styles['album-purchase']} autoComplete="off">
      <AlbumPurchaseFields saveAction={save} />
    </form>
  );

  async function purchase(formData: FormData) {
    let values = '';
    for (const [k, v] of formData) {
      values += `${chalk.blue(k)}: ${v}, `;
    }
    console.log(`action: ${values}`);

    await new Promise(r => setTimeout(r, 1000));
  }

  async function save(formData: FormData) {
    console.log('save action');
  }
}

function AlbumPurchaseFields({ saveAction }: { saveAction: ActionFunc }) {
  const [nameId, cnId, usId, shipId] = [useId(), useId(), useId(), useId()];
  const { pending } = useFormStatus();

  return (
    <fieldset disabled={pending}>
      <legend>Information</legend>

      <label htmlFor={nameId}>Name:</label>
      <input type="text" name="name" id={nameId} required />

      <div>
        <label>Select a country:</label>
        <input type="radio" name="country" value="cn" id={cnId} required />
        <label htmlFor={cnId}>CN</label>
        <input type="radio" name="country" value="us" id={usId} />
        <label htmlFor={usId}>US</label>
      </div>

      <label htmlFor={shipId}>Shipping:</label>
      <select name="shipping" id={shipId}>
        <option value="">-</option>
        <option value="DHL">DHL</option>
        <option value="Fedex">Fedex</option>
        <option value="US Post">US Post</option>
      </select>

      <hr />

      <input type="submit" value="Submit" />
      <input type="submit" value="Save" formAction={saveAction} />
    </fieldset>
  );
}

async function purchaseReducer(prevState: FormData, payload) {}

type ActionFunc = (formData: FormData) => void | Promise<void>;
