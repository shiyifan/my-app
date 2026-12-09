import { useId, useState } from 'react';

export default function InnerHTML() {
  const id = useId();
  const [innerHtml, setInnerHtml] = useState<ReactInnerHTML | undefined>(undefined);

  return (
    <>
      <input id={id} type="checkbox" onChange={handleShowing} />
      <label htmlFor={id}>显示嵌入式html</label>
      <p style={{ marginBlock: '.2em' }} dangerouslySetInnerHTML={innerHtml}></p>
    </>
  );

  function handleShowing() {
    if (innerHtml != null) {
      setInnerHtml(undefined);
    } else {
      setInnerHtml({
        __html: '<img src="" onerror="console.log(\'Hacked!:\', arguments)">',
      });
    }
  }
}

interface ReactInnerHTML {
  __html: string | TrustedHTML;
}
