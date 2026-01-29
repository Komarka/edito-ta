import React from 'react';
import { observer } from 'mobx-react-lite';
import { TagItem, TaglineSettings } from '../../../store/TaglineStore';
import styles from './Preview.module.css';
import { clsx } from 'clsx';

interface Props {
  item: TagItem;
  settings: TaglineSettings;
}

export const Tag: React.FC<Props> = observer(({ item, settings }) => {
  const Element = item.link ? 'a' : 'div';
  const props = item.link ? { href: item.link, target: '_blank', rel: 'noopener noreferrer' } : {};

  return (
    <Element 
      {...props}
      className={clsx(
        styles.tag,
        styles[`size-${settings.size}`],
        styles[`style-${settings.style}`],
        styles[`radius-${settings.radius}`]
      )}
    >
      {item.label}
    </Element>
  );
});
