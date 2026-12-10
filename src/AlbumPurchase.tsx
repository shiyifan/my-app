import { useId, type SubmitEvent } from 'react';

export default function AlbumPurchase() {
  const [nameId, cnId, usId, shipId] = [useId(), useId(), useId(), useId()];

  return (
    <form action={action} onSubmit={handleSubmit}>
      <fieldset>
        <legend>Information</legend>

        <label htmlFor={nameId}>Name:</label>
        <input type="text" name="name" id={nameId} />

        <div>
          <label>Select a country:</label>
          <input type="radio" name="country" value="cn" id={cnId} />
          <label htmlFor={cnId}>CN</label>
          <input type="radio" name="country" value="us" id={usId} />
          <label htmlFor={usId}>US</label>
        </div>

        <label htmlFor={shipId}>Shipping:</label>
        <select name="shipping" id={shipId}>
          <option value="DHL">DHL</option>
          <option value="Fedex">Fedex</option>
          <option value="US Post">US Post</option>
        </select>

        <hr />
        <input type="submit" value="Submit" />
      </fieldset>
    </form>
  );

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    // e.preventDefault();
    console.log('on submit');
  }

  function inputAction() {
    console.log('input action');
  }

  function action(formData: FormData) {
    let values = '';
    for (const [k, v] of formData) {
      values += `${k}: ${v}, `;
    }
    console.log('action: ', values);
  }
}
