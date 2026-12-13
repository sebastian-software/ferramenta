import { useState } from "ardo/react";
import {
  IDENTITIES,
  type Identity,
  MonoProductIcon,
  MonoToolPicker,
} from "ferramenta-family/monografie";
import { displayName } from "ferramenta-family/registry";

export function IconSpecimen() {
  const [product, setProduct] = useState<Identity>("ferromark");
  return (
    <>
      <MonoToolPicker
        products={IDENTITIES}
        label="Preview a product icon"
        value={product}
        onChange={setProduct}
      />
      <figure aria-live="polite" aria-atomic="true">
        <MonoProductIcon product={product} size={32} />
        <MonoProductIcon product={product} size={128} />
        <figcaption>{displayName(product)} · 32 / 128 px</figcaption>
      </figure>
    </>
  );
}
