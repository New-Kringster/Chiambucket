'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { ComponentProps } from 'react';
import { slowNet } from '../lib/net';

/*
  A link to another page of the site. next/link fetches every linked page, with
  its styles, as soon as the link is on screen, which cost each visit more than
  the page they came for. This one waits until the pointer, a finger or the
  keyboard is on the link, and on a poor connection does not fetch ahead at all.
*/
export default function PageLink(props: ComponentProps<typeof Link>) {
  const router = useRouter();
  const ahead = () => { if (!slowNet()) router.prefetch(String(props.href)); };
  return <Link {...props} prefetch={false} onPointerEnter={ahead} onFocus={ahead} />;
}
