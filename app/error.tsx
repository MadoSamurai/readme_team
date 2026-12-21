'use client';

interface Props {
  error: Error;
}

export default function Error({ error }: Props) {
  return <p>Smth went wrong. {error.message}</p>;
}