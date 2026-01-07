import { SearchForm } from './SearchForm'

export function HeroBanner() {
  return (
    <div className="md:h-[calc(100vh-20px)] md:bg-[url('/home-banner.jpg')] bg-cover">
      <div className="md:h-full">
        <div className="md:w-1/2 md:h-full md:flex md:items-center">
          <div className="md:px-16 px-4 md:pt-0 pt-25">
            <h1 className="md:text-6xl text-4xl font-extrabold mb-4">
              <span>
                Bikin <span className=" text-orange-400">acaramu</span>
              </span>{' '}
              <br />
              <span>
                <i>makin</i> <span className="text-orange-400">seru!</span>
              </span>
            </h1>
            <h2 className="md:text-lg text-md">
              Jasa MC, pembicara, musisi, dancer, badut—untuk mengisi acara
              keluarga, acara kantor, seminar, dan lain-lain.
            </h2>
            <div className="mb-4"></div>
            <div>
              <SearchForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
