import React, { ReactNode } from 'react';
import Nav from "./nav";
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import Image from 'next/image';
import Head from "next/head";


interface LayoutProps {
  children: ReactNode;
  navName: string;
}


const user = {
  name: 'Almira',
  email: 'almira@argarin.dev',
  imageUrl:
    '/avatar.jpg',
}

const navigation = [
  { name: 'Home', href: '/'},
  { name: 'Random', href: '/random'},
  { name: 'Projects', href: '/projects'},
  { name: 'About Me', href: '/about'},
]


function classNames(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}


export default function Layout({ children, navName }: LayoutProps) {
  return (
    <>
      <Head>
        <title>{ navName }</title>
        <meta content={ navName } key={ navName } />
      </Head>
      <div className="flex flex-col h-screen">
        <Disclosure as="nav" className="bg-gray-800">
          {({ open }) => (
            <>
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <Link href="/">
                        <Image
                          className="h-12 w-12"
                          src="/logo.png"
                          width={250}
                          height={250}
                          alt="Almi's Blog"
                        />
                      </Link>
                    </div>
                    <Link href="/">
                      <h1 className="block bg-gradient-to-tr from-relax-green to-relax-green bg-clip-text font-sans text-1xl font-semibold leading-tight tracking-normal text-transparent antialiased">Almi&apos;s Blog</h1>
                    </Link>
                    <div className="hidden md:block">
                      <div className="ml-10 flex items-baseline space-x-4">
                        {navigation.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            className={classNames(
                              item.name === navName
                                ? 'bg-gray-900 text-white'
                                : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                              'rounded-md px-3 py-2 text-sm font-medium',
                            )}
                            aria-current={item.name === navName ? 'page' : undefined}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="hidden md:block">
                    <div className="ml-4 flex items-center md:ml-6">
                      <Image className="h-8 w-8 rounded-full" src={user.imageUrl} alt="" width={250} height={250} />
                    </div>
                  </div>
                  <div className="-mr-2 flex md:hidden">
                    {/* Mobile menu button */}
                    <DisclosureButton className="relative inline-flex items-center justify-center rounded-md bg-gray-800 p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800">
                      <span className="absolute -inset-0.5" />
                      <span className="sr-only">Open main menu</span>
                      {open ? (
                        <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
                      ) : (
                        <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                      )}
                    </DisclosureButton>
                  </div>
                </div>
              </div>

              <DisclosurePanel className="md:hidden">
                <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
                  {navigation.map((item) => (
                    <DisclosureButton
                      key={item.name}
                      as="a"
                      href={item.href}
                      className={classNames(
                        item.name === navName ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                        'block rounded-md px-3 py-2 text-base font-medium',
                      )}
                      aria-current={item.name === navName ? 'page' : undefined}
                    >
                      {item.name}
                    </DisclosureButton>
                  ))}
                </div>
                <div className="border-t border-gray-700 pb-3 pt-4">
                  <div className="flex items-center px-5">
                    <div className="flex-shrink-0">
                      <Image className="h-10 w-10 rounded-full" src={user.imageUrl} alt="" width={250} height={250} />
                    </div>
                    <div className="ml-3">
                      <div className="text-base font-medium leading-none text-white">{user.name}</div>
                      <div className="text-sm font-medium leading-none text-gray-400">{user.email}</div>
                    </div>
                  </div>
                </div>
              </DisclosurePanel>
            </>
          )}
        </Disclosure>
        
        <Nav navName={navName}/>
        {children}

        <footer className="bg-white dark:bg-gray-900">
          <div className="container px-6 py-12 mx-auto max-w-7xl">
            <div className="flex items-center justify-between">
              <Link href="/">
                <Image className="w-auto h-12" src="/logo.png" alt="" width={250} height={250} />
                <p className="text-xs leading-5 text-gray-500">&copy; 2024 almira.argarin.dev. All rights reserved.</p>
              </Link>
            </div>
          </div>
        </footer>

      </div>
    </>
  );
}



