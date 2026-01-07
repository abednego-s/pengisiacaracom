import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function MainHeader() {
  const [isCollapsed, setIsCollapsed] = useState(true)

  return (
    <header className="fixed md:top-0 md:left-0 flex flex-wrap  md:justify-start md:flex-nowrap z-50 w-full md:bg-transparent bg-white md:border-0 border-b border-gray-200 dark:bg-neutral-800 dark:border-neutral-700">
      <nav className="relative max-w-340 w-full mx-auto md:flex md:items-center md:justify-between md:gap-3 py-2 px-4 sm:px-6 lg:px-16">
        <div className="flex justify-between items-center gap-x-1">
          <Link
            to="/"
            className="flex-none font-semibold text-xl text-black focus:outline-hidden focus:opacity-80 dark:text-white"
            aria-label="Brand"
          >
            pengisiacara.com
          </Link>

          <Button
            type="button"
            size="icon"
            variant="outline"
            className="hs-collapse-toggle md:hidden relative size-9 flex justify-center items-center font-medium text-sm rounded-lg border border-gray-200 text-gray-800 hover:bg-gray-100 focus:outline-hidden focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none dark:text-white dark:border-neutral-700 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700"
            id="hs-header-base-collapse"
            aria-expanded="false"
            aria-controls="hs-header-base"
            aria-label="Toggle navigation"
            data-hs-collapse="#hs-header-base"
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            <Menu />
            <span className="sr-only">Toggle navigation</span>
          </Button>
        </div>

        <div
          id="hs-header-base"
          className={cn(
            `hs-collapse hidden overflow-hidden transition-all duration-300 basis-full grow md:block`,
            isCollapsed ? 'hidden' : 'block',
          )}
          aria-labelledby="hs-header-base-collapse"
        >
          <div className="overflow-hidden overflow-y-auto max-h-[75vh] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 dark:[&::-webkit-scrollbar-track]:bg-neutral-700 dark:[&::-webkit-scrollbar-thumb]:bg-neutral-500">
            <div className="py-2 md:py-0  flex flex-col md:flex-row md:items-center gap-0.5 md:gap-1">
              <div className="grow">
                <div className="flex flex-col md:flex-row  md:items-center gap-0.5 md:gap-1">
                  <Link to="/" className="px-2 hover:underline">
                    Cari
                  </Link>
                  <Link to="/" className="px-2 hover:underline">
                    Event
                  </Link>
                  <Link to="/" className="px-2 hover:underline">
                    Komunitas
                  </Link>
                  <Link to="/" className="px-2 hover:underline">
                    Bantuan
                  </Link>
                </div>
              </div>

              <div className="md:ms-auto mt-2 md:mt-0 flex flex-wrap items-center gap-x-1.5">
                <Button variant="secondary">Masuk</Button>
                <Button>Buat akun baru</Button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
