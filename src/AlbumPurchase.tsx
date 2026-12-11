import { useActionState, useId, useState, type SubmitEvent } from 'react';
import chalk from 'chalk';
import { useFormStatus } from 'react-dom';
import styles from './AlbumPurchase.module.scss';

const formDefaults: PurchaseFormValue = { name: '', country: '', shipping: '' };

export default function AlbumPurchase() {
  const stateDefault: PurchaseActionState = {
    defaults: { ...formDefaults },
    msg: '',
    error: '',
  };
  const [purchaseState, updatePurchase] = useActionState(purchaseReducer, stateDefault);

  return (
    <form action={data => updatePurchase({ type: 'submit', data })} className={styles['album-purchase']} autoComplete="off">
      <AlbumPurchaseFields defaultValues={purchaseState.defaults} saveAction={data => updatePurchase({ type: 'save', data })} />

      {purchaseState.msg && <div>{purchaseState.msg}</div>}
      {purchaseState.error && <div style={{ color: 'red' }}>{purchaseState.error}</div>}
    </form>
  );
}

function AlbumPurchaseFields({ defaultValues, saveAction }: { defaultValues: PurchaseFormValue; saveAction: ActionFunc }) {
  const [nameId, cnId, usId, shipId] = [useId(), useId(), useId(), useId()];
  const { pending } = useFormStatus();

  return (
    <fieldset disabled={pending}>
      <legend>Information</legend>

      <label htmlFor={nameId}>Name:</label>
      <input type="text" name="name" id={nameId} defaultValue={defaultValues.name} required />

      <div>
        <label>Select a country:</label>
        <input type="radio" name="country" value="cn" id={cnId} defaultChecked={defaultValues.country === 'cn'} required />
        <label htmlFor={cnId}>CN</label>
        <input type="radio" name="country" value="us" id={usId} defaultChecked={defaultValues.country === 'us'} />
        <label htmlFor={usId}>US</label>
      </div>

      <label htmlFor={shipId}>Shipping:</label>
      <select
        key={defaultValues.shipping} /* 这里若不通过key来重置select,则无法更新select的"defaultValue" */
        name="shipping"
        id={shipId}
        defaultValue={defaultValues.shipping}
      >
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

async function purchaseReducer(prevState: PurchaseActionState, payload: PurchasePayload): PurchaseActionState {
  const { type, data } = payload;

  const name = data.get('name');
  const country = data.get('country');
  const shipping = data.get('shipping');

  if (type === 'submit') {
    console.log(
      `${chalk.blue.bold('name')}: ${name}, ${chalk.blue.bold('country')}: ${country}, ${chalk.blue.bold('shipping')}: ${shipping}`,
    );
    await new Promise(r => setTimeout(r, 1500));

    return {
      defaults: { ...formDefaults },
      error: '',
      msg: `submitted! (${name}, ${country}, ${shipping})`,
    };
  }

  // type === 'save'

  await new Promise(r => setTimeout(r, 1000));

  if (name == null || typeof name === 'object') {
    throw new Error("field 'name' must be string");
  }

  if (!((country === 'cn' || country === 'us') && (shipping === 'DHL' || shipping === 'Fedex' || shipping === 'US Post'))) {
    throw new Error("wrong 'country' or 'shipping' value");
  }

  return {
    defaults: { name, country, shipping },
    error: '',
    msg: 'saved',
  };
}

type ActionFunc = (formData: FormData) => void | Promise<void>;

interface PurchaseFormValue {
  name: string;
  country: '' | 'cn' | 'us';
  shipping: '' | 'DHL' | 'Fedex' | 'US Post';
}

interface PurchaseActionState {
  defaults: PurchaseFormValue;
  msg: string;
  error: string;
}

interface PurchasePayload {
  type: 'submit' | 'save';
  data: FormData;
}
