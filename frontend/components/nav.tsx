import React from 'react';

import styles from '../styles/Nav.module.css';


interface NavProps {
  navName: string;
}


export default function Nav({ navName }: NavProps) {
  return (
    <>
      <header className="bg-white shadow">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className={styles.typewriter + " text-left"}>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 max-w-44">{navName}</h1>
          </div>
        </div>
      </header>
    </>
  );
}

