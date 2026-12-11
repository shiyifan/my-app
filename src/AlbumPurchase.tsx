import { useId, type SubmitEvent } from 'react';
import chalk from 'chalk';
import { useFormStatus } from 'react-dom';
import styles from './AlbumPurchase.module.scss'

export default function AlbumPurchase() {
  return (
    <form action={action} onSubmit={handleSubmit} className={styles['album-purchase']} autoComplete="off">
      <AlbumPurchaseFields />
    </form>
  );

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    // e.preventDefault();
    console.log('on submit');
  }

  function inputAction() {
    console.log('input action');
  }

  async function action(formData: FormData) {
    let values = '';
    for (const [k, v] of formData) {
      values += `${chalk.blue(k)}: ${v}, `;
    }
    console.log(`action: ${values}`);

    await new Promise(r => setTimeout(r, 1000));
  }
}

function AlbumPurchaseFields() {
  const [nameId, cnId, usId, shipId] = [useId(), useId(), useId(), useId()];
  const { pending } = useFormStatus();

  return (
    <fieldset disabled={pending}>
      <legend>Information</legend>

      <label htmlFor={nameId}>Name:</label>
      <input type="text" name="name" id={nameId} required />

      <div>
        <label>Select a country:</label>
        <input type="radio" name="country" value="cn" id={cnId} />
        <label htmlFor={cnId}>CN</label>
        <input type="radio" name="country" value="us" id={usId} />
        <label htmlFor={usId}>US</label>
      </div>

      <label htmlFor={shipId}>Shipping:</label>
      <select name="shipping" id={shipId} defaultValue={['Fedex']} multiple>
        <option value="DHL">DHL</option>
        <option value="Fedex">Fedex</option>
        <option value="US Post">US Post</option>
      </select>

      <hr />
      <input type="submit" value="Submit" />
    </fieldset>
  );
}
